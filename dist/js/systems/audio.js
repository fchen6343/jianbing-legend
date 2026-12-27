import { cookTimes } from './game.js';
import { rushCall } from './rush.js';
// 《趁热来一张》 — 24 original bars in D major pentatonic, 4/4 at 108 BPM.
// Each row pairs a bass root (MIDI) with eight lightly swung eighth notes.
// F is F sharp. Lowercase marks the upper octave, dots let the strings ring.
const marketNotes = { D: 62, E: 64, F: 66, A: 69, B: 71, d: 74, e: 76, f: 78 };
const marketTune = [
    [50, 'F.AAB.F.'], [47, 'E.DFA...'], [43, 'F.AAB.dB'], [45, 'A.E.D..E'],
    [50, 'F.AAB.F.'], [47, '.EDFA.B.'], [43, 'd.BAB.AE'], [50, 'D.......'],
    [47, 'B.d.e.dB'], [42, 'A..AF.E.'], [43, '.FABd.BA'], [45, 'E.A...EF'],
    [47, 'B.d.efd.'], [42, 'A.F.E.FA'], [43, 'B.AFd.B.'], [45, 'A...E...'],
    // A quieter exchange between the bass and the stallkeeper.
    [50, '....F.AD'], [47, '....E.F.'], [43, '..ABd..B'], [45, 'A...E..D'],
    [50, 'F.AAB.F.'], [47, 'E.DFA..F'], [43, 'B.dBA.FE'], [50, 'D.......']
];
const marketStep = 30 / 108;
const marketOffset = (i) => (i + (i % 2 ? .075 : 0)) * marketStep;
const marketInstruments = {
    // Reference note and buffer length. One reusable attack per instrument.
    lute: [69, 1.12], bass: [50, .94], block: [78, .15], drum: [38, .32], shaker: [69, .098], rim: [74, .31]
};
const kitchenAccent = { egg: 66, flip: 69, crisp: 71, bag: 69, coin: 74 };
// Each move has a pitched answer and an audible physical signature in playback.
const marketMoves = {
    pour: [62, 'drum', 36], spread: [64, 'shaker', 58], egg: [66, 'block', 81], eggDrop: [69, 'drum', 47],
    sprinkle: [71, 'shaker', 74], flip: [74, 'drum', 43], brush: [69, 'shaker', 65], crisp: [71, 'block', 86],
    fold: [66, 'block', 69], bag: [69, 'shaker', 60], coin: [74, 'block', 90], slap: [62, 'drum', 51], error: [64, 'block', 62]
};
// Synthesise once, then pitch the shared samples on Web Audio's own clock.
// Slightly stretched partials and two body reflections soften the pick attack.
function makeMarketSample(ctx, kind) {
    const rate = Math.min(24000, ctx.sampleRate);
    const buffer = ctx.createBuffer(1, Math.ceil(marketInstruments[kind][1] * rate), rate);
    marketWave(kind, rate, buffer.getChannelData(0));
    return buffer;
}
function marketWave(kind, rate, data = new Float32Array(Math.ceil(marketInstruments[kind][1] * rate))) {
    const [key, seconds] = marketInstruments[kind];
    const hz = 440 * 2 ** ((key - 69) / 12), tau = 2 * Math.PI;
    const early = Math.round(.023 * rate), late = Math.round(.047 * rate);
    let seed = 263, prior = 0;
    for (let i = 0; i < data.length; i++) {
        const t = i / rate, w = tau * hz * t;
        let sample = 0;
        switch (kind) {
            case 'lute': {
                const phase = w - 1.38 * (1 - Math.exp(-69 * t)) + .08 * Math.sin(.012 * w);
                seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
                const pick = (seed / 2147483648 - 1) * .145 * Math.exp(-60 * t);
                const body = Math.sin(phase) + .16 * Math.sin(phase * 1.008) * Math.exp(-2 * t);
                const strings = .56 * Math.exp(-2.6 * t) * Math.sin(2.002 * phase) + .41 * Math.exp(-4 * t) * Math.sin(3.006 * phase) +
                    .30 * Math.exp(-7 * t) * Math.sin(4.012 * phase) + .24 * Math.exp(-11 * t) * Math.sin(5.023 * phase) +
                    .15 * Math.exp(-16 * t) * Math.sin(7.06 * phase) + .09 * Math.exp(-23 * t) * Math.sin(8.08 * phase);
                sample = .53 * Math.exp(-2.9 * t) * (body + strings) + pick;
                if (i >= early)
                    sample += data[i - early] * .12;
                if (i >= late)
                    sample += data[i - late] * .075;
                break;
            }
            case 'bass':
                sample = .76 * Math.exp(-4.8 * t) * (Math.sin(w) + .4 * Math.sin(2 * w) + .12 * Math.sin(3 * w));
                break;
            case 'block':
                sample = .78 * Math.exp(-34 * t) * (Math.sin(w) + .38 * Math.sin(1.61 * w));
                break;
            case 'rim':
                // A spatula hitting the iron lip. The short inharmonic clink dies away
                // before the two slightly detuned, quieter modes of the griddle.
                sample = .59 * Math.exp(-15 * t) * (Math.sin(w) + .23 * Math.sin(1.009 * w)) +
                    .235 * Math.exp(-43 * t) * Math.sin(2.39 * w) + .116 * Math.exp(-72 * t) * Math.sin(4.21 * w);
                break;
            case 'drum':
                sample = .91 * Math.exp(-14 * t) * Math.sin(w + tau * 2.55 * (1 - Math.exp(-44 * t)));
                break;
            case 'shaker': {
                seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
                const tap = seed / 2147483648 - 1;
                sample = .68 * (tap - prior) * Math.exp(-33 * t);
                prior = tap;
                break;
            }
        }
        const attack = kind === 'bass' ? .009 : kind === 'lute' ? .002 : .0015;
        data[i] = sample * Math.min(1, t / attack, (seconds - t) / .03);
    }
    return data;
}
const beatHookAt = marketStep * 24, beatDuration = marketStep * 32;
const marketSpeed = (kind, note) => 2 ** ((note - marketInstruments[kind][0]) / 12);
function beatSlot(i, count) {
    const spacing = count <= 12 ? 2 : 1;
    return count === 1 ? 0 : Math.round(i / (count - 1) * (24 / spacing - 1)) * spacing;
}
function beatMove(steps, i, count) {
    return steps[count === 1 ? 0 : Math.round(i / (count - 1) * (steps.length - 1))];
}
// Hold each caption through rests. The same swung grid schedules the notes.
// No per-frame score objects, even when the log contains hundreds of actions.
export function beatStep(steps, elapsedSeconds) {
    if (!steps.length || !Number.isFinite(elapsedSeconds) || elapsedSeconds < 0 || elapsedSeconds >= beatDuration)
        return null;
    if (elapsedSeconds >= beatHookAt)
        return 'hook';
    const count = Math.min(24, steps.length);
    let i = count - 1;
    while (i > 0 && marketOffset(beatSlot(i, count)) > elapsedSeconds)
        i--;
    return beatMove(steps, i, count);
}
function arrangeBeat(steps, play) {
    // Three bars of the player's work. For long shifts, thin the log evenly
    // in order, keeping both the first action and the final handoff.
    const count = Math.min(24, steps.length);
    let i = 0;
    for (let slot = 0; slot < 24; slot++) {
        const at = marketOffset(slot);
        const cue = i < count && slot === beatSlot(i, count) ? beatMove(steps, i++, count) : null;
        if (slot % 4 === 0) {
            play('bass', [50, 45, 47, 42, 43, 45][slot / 4], at, .035);
            play('drum', 38, at, .035);
        }
        if (slot % 4 === 2)
            play('block', 74, at, .016);
        if (slot % 2 === 1)
            play('shaker', 67, at, .012);
        const phrase = marketTune[slot < 8 ? 0 : slot < 16 ? 1 : 4][1], note = marketNotes[phrase[slot % 8]];
        if (note && (!cue || slot >= 16))
            play('lute', note, at, slot >= 16 ? .039 : .031);
        if (cue)
            replayMove(cue, at, !!note && slot >= 16, play);
    }
    // The last bar leaves the middle register clear for the spoken refrain.
    const finish = beatHookAt;
    for (const slot of [0, 4])
        play('bass', 50, finish + slot * marketStep, .038);
    play('drum', 38, finish, .045);
    play('lute', 69, finish, .026);
    play('lute', 74, finish + 4 * marketStep, .038);
}
function replayMove(cue, at, underHook, play) {
    const [note, voice, pitch] = marketMoves[cue];
    play('lute', note, at, underHook ? .016 : .044);
    play(voice, pitch, at, voice === 'shaker' ? .034 : .047);
    // Close pairs read as shell cracks and crumbles. Paper and brushing drag
    // a softer tail, and the coin rings in a higher register.
    if (cue === 'egg' || cue === 'crisp')
        play(voice, pitch - 4, at + .058, .026);
    if (cue === 'bag' || cue === 'brush' || cue === 'sprinkle')
        play('shaker', 62, at + .084, .021);
    if (cue === 'coin')
        play('lute', 81, at + .073, .027);
}
function playMarketCall(at, play) {
    const pitches = [66, 69, 69, 71, 66], positions = [0, 2, 3, 4, 6];
    for (let i = 0; i < pitches.length; i++)
        play('lute', pitches[i], at + .012 + positions[i] * marketStep / 2, .043);
}
// An isolated, deterministic render. It never opens an audio device or a
// speech service. Use the same instrument waveforms, pitches and score as live.
export async function beatWav(steps) {
    if (!steps.length)
        throw new RangeError('No actions to play');
    const rate = 24000, mix = new Float32Array(Math.round(beatDuration * rate));
    const samples = new Map();
    const play = (kind, note, offset, volume) => {
        let data = samples.get(kind);
        if (!data) {
            data = marketWave(kind, rate);
            samples.set(kind, data);
        }
        const speed = marketSpeed(kind, note);
        for (let i = Math.round(offset * rate), p = 0; i < mix.length && p < data.length - 1; i++, p += speed) {
            const k = Math.floor(p);
            mix[i] += (data[k] + (data[k + 1] - data[k]) * (p - k)) * volume;
        }
    };
    arrangeBeat(steps, play);
    playMarketCall(beatHookAt, play);
    const wav = new DataView(new ArrayBuffer(44 + mix.length * 2));
    const label = (at, s) => { for (let i = 0; i < s.length; i++)
        wav.setUint8(at + i, s.charCodeAt(i)); };
    const word = (at, n) => wav.setUint16(at, n, true), size = (at, n) => wav.setUint32(at, n, true);
    label(0, 'RIFF');
    size(4, wav.byteLength - 8);
    label(8, 'WAVEfmt ');
    size(16, 16);
    word(20, 1);
    word(22, 1);
    size(24, rate);
    size(28, rate * 2);
    word(32, 2);
    word(34, 16);
    label(36, 'data');
    size(40, mix.length * 2);
    // Preserve headroom and bound the gain even on sparse takes.
    let peak = 0;
    for (const x of mix)
        peak = Math.max(peak, Math.abs(x));
    const scale = 32767 * Math.min(8, .84 / Math.max(peak, .001));
    for (let i = 0; i < mix.length; i++)
        wav.setInt16(44 + 2 * i, Math.round(mix[i] * scale), true);
    return new Blob([wav.buffer], { type: 'audio/wav' });
}
export class Sound {
    constructor() {
        this.ctx = null;
        this.silent = false;
        this.beat = 0;
        this.clock = 0;
        this.musicEnabled = true;
        this.callsEnabled = true;
        this.voices = new Map();
        this.samples = new Map();
        this.replayUntil = 0;
        this.callUntil = 0;
        this.lastAccent = -1;
        this.lastCue = new Map();
        this.lastReward = new Map();
        this.motor = null;
        this.motorGain = null;
        this.noise = null;
        this.sizzle = null;
        this.heatGain = null;
        this.heatFilter = null;
        this.requestedVoices = false;
        this.calling = false;
    }
    get muted() { return this.silent; }
    set muted(value) { this.silent = value; if (value)
        this.hush(); }
    get musicOn() { return this.musicEnabled; }
    set musicOn(value) { this.musicEnabled = value; if (!value)
        this.stopMusic(); }
    get callsOn() { return this.callsEnabled; }
    set callsOn(value) {
        this.callsEnabled = value;
        if (!value) {
            if (this.calling)
                this.stopReview();
            this.cancelLayer('call');
            this.callUntil = 0;
        }
    }
    // Create or resume inside the user gesture. Replay can wait for audio to
    // become available while ordinary cooking input continues synchronously.
    async start() {
        if (this.muted)
            return;
        try {
            if (!this.requestedVoices && typeof speechSynthesis !== 'undefined') {
                this.requestedVoices = true;
                speechSynthesis.getVoices();
            }
        }
        catch { /* Some devices disable speech independently of Web Audio. */ }
        try {
            const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
            if ((!this.ctx || this.ctx.state === 'closed') && Context)
                this.ctx = new Context();
            const ctx = this.ctx;
            if (ctx && ctx.state !== 'running' && ctx.state !== 'closed')
                await ctx.resume();
        }
        catch { /* Cooking remains playable without audio support. */ }
    }
    // Service pauses, visibility changes and portal breaks must silence even
    // sources already scheduled ahead of the current animation frame.
    hush() {
        this.replayUntil = 0;
        this.stopReview();
        this.stopMusic();
        this.cancelLayer();
        this.activity(false);
        this.motorActivity(false);
        this.lastCue.clear();
        this.lastReward.clear();
        this.lastAccent = -1;
    }
    stopMusic() {
        if (this.ctx && this.origin !== undefined && this.beat > 0 && this.origin + marketOffset(this.beat - 1) > this.ctx.currentTime)
            this.beat--;
        this.origin = undefined;
        this.clock = 0;
        this.cancelLayer('music');
    }
    cancelLayer(layer) {
        for (const [voice, entry] of this.voices) {
            if (layer && entry.layer !== layer)
                continue;
            try {
                voice.stop();
            }
            catch { /* Already ended. */ }
            entry.release();
        }
    }
    schedule(src, nodes, at, end, layer = 'cue', done) {
        const release = () => {
            if (!this.voices.delete(src))
                return;
            src.onended = null;
            src.disconnect();
            for (const node of nodes)
                node.disconnect();
            return true;
        };
        this.voices.set(src, { layer, release });
        src.onended = () => { if (release())
            done?.(); };
        src.start(at);
        src.stop(end);
    }
    // A button-triggered miniature uses its own layer. Playback works with
    // background music off and one hush() cancels the music, speech and markers.
    replay(steps, lang) {
        const ctx = this.ctx;
        if (!steps.length || this.muted || !ctx || ctx.state !== 'running')
            return 0;
        this.hush();
        const start = ctx.currentTime, end = start + beatDuration;
        this.replayUntil = end;
        const finish = start + beatHookAt;
        arrangeBeat(steps, (kind, note, offset, volume) => this.instrument(kind, note, start + offset, volume, 'replay'));
        this.replayMarker(finish, () => {
            if (this.replayUntil === end && ctx.currentTime < end - 1)
                this.callout(rushCall(1, /^zh/i.test(lang)), lang);
        });
        this.replayMarker(end, () => {
            if (this.replayUntil === end) {
                this.replayUntil = 0;
                this.stopReview();
            }
        });
        return beatDuration;
    }
    // A silent Web Audio marker follows the render clock even on the results
    // screen, which has no gameplay tick. It cannot outlive its scheduled layer.
    replayMarker(at, done) {
        const ctx = this.ctx, marker = ctx.createOscillator(), gain = ctx.createGain();
        gain.gain.value = 0;
        marker.connect(gain).connect(ctx.destination);
        this.schedule(marker, [gain], at - .01, at, 'replay', done);
    }
    speakReview(text, lang) {
        if (this.muted || !text.trim())
            return;
        this.stopReview();
        this.say(text, lang, false);
    }
    callout(text, lang, instrumental = true) {
        if (this.muted || !this.callsOn || !text.trim() || this.currentLine || this.callUntil > (this.ctx?.currentTime ?? 0))
            return;
        if (!this.say(text, lang, true, instrumental) && instrumental)
            this.callTune();
    }
    say(text, lang, call, instrumental = false) {
        if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined')
            return false;
        try {
            const language = lang.toLowerCase().split(/[-_]/)[0];
            const local = speechSynthesis.getVoices().filter(v => v.localService && v.lang.toLowerCase().split(/[-_]/)[0] === language);
            const voice = local.find(v => v.lang.toLowerCase() === (language === 'zh' ? 'zh-cn' : 'en-us')) || local[0];
            if (!voice)
                return false;
            const line = new SpeechSynthesisUtterance(text);
            line.voice = voice;
            line.lang = voice.lang;
            line.volume = call ? .59 : .65;
            if (call) {
                line.rate = language === 'zh' ? 1.07 : 1.03;
                line.pitch = 1.13;
            }
            const finish = (failed) => {
                if (this.currentLine !== line)
                    return;
                this.currentLine = undefined;
                this.calling = false;
                if (failed && call && instrumental)
                    this.callTune();
            };
            line.onend = () => finish(false);
            line.onerror = () => finish(true);
            this.currentLine = line;
            this.calling = call;
            speechSynthesis.speak(line);
            return true;
        }
        catch {
            this.currentLine = undefined;
            this.calling = false;
            return false;
        }
    }
    stopReview() {
        if (this.currentLine) {
            this.currentLine = undefined;
            this.calling = false;
            try {
                speechSynthesis.cancel();
            }
            catch { }
        }
        this.cancelLayer('call');
        this.callUntil = 0;
    }
    callTune() {
        const ctx = this.ctx;
        if (!ctx || this.muted || !this.callsOn || ctx.state !== 'running')
            return;
        // An instrumental version of the same call for offline devices with no local voice.
        this.callUntil = ctx.currentTime + 2.192;
        playMarketCall(ctx.currentTime, (kind, note, at, volume) => this.instrument(kind, note, at, volume, 'call'));
    }
    instrument(kind, note, at, volume, layer = 'music') {
        const ctx = this.ctx;
        let sample = this.samples.get(kind);
        if (!sample) {
            sample = makeMarketSample(ctx, kind);
            this.samples.set(kind, sample);
        }
        const src = ctx.createBufferSource(), gain = ctx.createGain();
        src.buffer = sample;
        const speed = marketSpeed(kind, note);
        src.playbackRate.value = speed;
        const duck = layer === 'music' && (this.currentLine || at < this.callUntil);
        gain.gain.setValueAtTime(volume * (duck ? .42 : 1), at);
        src.connect(gain).connect(ctx.destination);
        this.schedule(src, [gain], at, at + marketInstruments[kind][1] / speed + .01, layer);
    }
    playStep(step, at, streak, rush) {
        const bar = Math.floor(step / 8) % marketTune.length, slot = step % 8;
        const [root, phrase] = marketTune[bar], note = marketNotes[phrase[slot]];
        const quiet = bar >= 16 && bar < 20 && !rush, cadence = bar % 8 === 7;
        const groove = !quiet && (streak >= 3 || rush), lift = !quiet && (streak >= 5 || rush);
        if (note) {
            const strength = (slot % 2 ? .029 : .036) * (quiet ? .8 : 1);
            this.instrument('lute', note, at, strength);
            if ((bar === 12 || bar === 22) && slot === 2 && at > this.ctx.currentTime + .05)
                this.instrument('lute', note - 3, at - .05, .016);
            if (bar % 4 === 0 && slot === 4 && note === 71 && at > this.ctx.currentTime + .045)
                this.instrument('lute', 69, at - .045, .015);
        }
        if (slot === 0 || slot === 4 && !cadence) {
            const bass = slot === 0 ? root : root + (bar % 2 === 0 ? 7 : 12);
            this.instrument('bass', bass, at, .027);
            if (!quiet && (slot === 0 || lift))
                this.instrument('drum', 38, at, .024);
        }
        if (cadence && slot >= 4)
            return;
        if (!quiet && (slot === 2 || slot === 6))
            this.instrument('block', slot === 2 ? 78 : 74, at, .020);
        if (!groove && !quiet && slot === 7 && bar % 2 === 0)
            this.instrument('lute', root + 19, at, .012);
        if (!quiet && bar % 4 === 1 && slot === 5)
            this.instrument('block', 74, at, .009);
        if (groove && (slot === 3 || slot === 7)) {
            this.instrument('lute', root + 12, at, .012);
            this.instrument('lute', root + 19, at + .018, .009);
        }
        if (lift && slot % 2 === 1 && !(slot === 7 && bar % 2 === 0))
            this.instrument('shaker', slot === 5 ? 68 : 66, at, slot === 5 ? .016 : .010);
        if (streak >= 10 && !quiet && !note && slot === 5)
            this.instrument('lute', root + 24, at, .016);
        if (rush && (slot === 3 || slot === 7)) {
            this.instrument('drum', 45, at, .017);
            if (bar % 2 === 1 && slot === 7)
                this.instrument('block', 81, at + marketStep * .45, .014);
        }
    }
    music(streak, rush) {
        const ctx = this.ctx;
        if (!ctx || this.muted || !this.musicOn || ctx.state !== 'running' || ctx.currentTime < this.replayUntil)
            return;
        const now = ctx.currentTime;
        if (this.origin === undefined)
            this.origin = now + .035 - marketOffset(this.beat);
        // Real time, not frame count, drives tempo. Skip missed notes after a long
        // frame rather than playing a burst. Look ahead less than one eighth note.
        this.beat = Math.max(this.beat, Math.floor((now - this.origin) / marketStep));
        while (this.origin + marketOffset(this.beat) < now - .025)
            this.beat++;
        while (this.origin + marketOffset(this.beat) < now + .17) {
            this.playStep(this.beat, Math.max(now + .002, this.origin + marketOffset(this.beat)), streak, rush);
            this.beat++;
        }
        this.clock = this.origin + marketOffset(this.beat) - now;
    }
    answer(cue) {
        const note = kitchenAccent[cue], now = this.ctx.currentTime;
        if (!note || this.origin === undefined || now - this.lastAccent < .115 || this.currentLine || now < this.callUntil)
            return;
        this.lastAccent = now;
        // Only the quiet musical answer joins the next sixteenth. Real impacts
        // below always fire at the gesture, never after waiting for a beat.
        const grid = marketStep / 2;
        const at = this.origin + Math.ceil((now + .025 - this.origin) / grid) * grid;
        this.instrument('lute', note, at, .017);
    }
    tone(f = 440, d = .1, volume = .035, delay = 0) {
        const ctx = this.ctx;
        if (!ctx || this.muted || ctx.state !== 'running')
            return;
        const o = ctx.createOscillator(), g = ctx.createGain(), at = ctx.currentTime + delay;
        o.type = 'triangle';
        o.frequency.setValueAtTime(f, at);
        g.gain.setValueAtTime(.0001, at);
        g.gain.linearRampToValueAtTime(Math.min(.12, volume), at + .006);
        g.gain.exponentialRampToValueAtTime(.0001, at + d);
        o.connect(g).connect(ctx.destination);
        this.schedule(o, [g], at, at + d + .01);
    }
    noiseBuffer() {
        const ctx = this.ctx;
        if (!this.noise) {
            this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
            const data = this.noise.getChannelData(0);
            // The noise generator never consumes gameplay randomness.
            let seed = 431, previous = 0;
            for (let i = 0; i < data.length; i++) {
                seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
                previous = previous * .12 + (seed / 2147483648 - 1) * .88;
                data[i] = previous;
            }
        }
        return this.noise;
    }
    burst(duration, frequency, volume, delay = 0, band = false) {
        const ctx = this.ctx;
        if (!ctx || this.muted)
            return;
        const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain(), at = ctx.currentTime + delay;
        src.buffer = this.noiseBuffer();
        filter.type = band ? 'bandpass' : 'highpass';
        filter.frequency.value = frequency;
        filter.Q.value = .7;
        gain.gain.setValueAtTime(.0001, at);
        gain.gain.linearRampToValueAtTime(volume, at + .008);
        gain.gain.exponentialRampToValueAtTime(.0001, at + duration);
        src.connect(filter).connect(gain).connect(ctx.destination);
        this.schedule(src, [filter, gain], at, at + duration + .015);
    }
    // Each finished surface earns one more tap, starting immediately even with
    // music disabled. Keep these marks off the player's recorded action track.
    reward(kind, streak = 0) {
        const ctx = this.ctx;
        if (!ctx || this.muted || ctx.state !== 'running' || ctx.currentTime < this.replayUntil)
            return;
        const now = ctx.currentTime;
        if (now - (this.lastReward.get(kind) ?? -1) < .15)
            return;
        this.lastReward.set(kind, now);
        const level = (this.currentLine || now < this.callUntil) ? .60 : 1;
        const strike = (note, slot, gain) => this.instrument('rim', note, now + slot * marketStep / 4, gain * level, 'cue');
        if (kind === 'batter') {
            strike(74, 0, .057);
        }
        else if (kind === 'egg') {
            strike(78, 0, .043);
            strike(81, 1, .051);
        }
        else if (kind === 'sauce') {
            strike(81, 0, .042);
            strike(83, 1, .032);
            strike(86, 3, .049);
        }
        else {
            // Double the coin jingle one octave below it. Extend the answer at
            // streak milestones, keeping the last accent within half a beat.
            strike(69, 0, .041);
            strike(74, 1, .044);
            if (streak >= 3)
                strike(78, 2, .035);
            if (streak >= 5)
                strike(81, 3, .031);
            if (streak >= 10)
                strike(86, 4, .044);
        }
    }
    catchPan() {
        if (this.muted || !this.ctx || this.ctx.state !== 'running')
            return;
        // Short metal contact, followed by the softer landing on the iron.
        this.burst(.04, 3760, .049, 0, true);
        this.burst(.065, 1350, .047, .022, true);
        this.burst(.14, 460, .070, .06);
    }
    play(cue) {
        if (this.muted || !this.ctx || this.ctx.state !== 'running')
            return;
        const now = this.ctx.currentTime;
        if (now - (this.lastCue.get(cue) ?? -1) < .038)
            return;
        this.lastCue.set(cue, now);
        switch (cue) {
            case 'egg':
                this.burst(.036, 2350, .076);
                this.tone(540, .048, .021);
                break;
            case 'eggDrop':
                this.burst(.065, 1250, .026);
                this.burst(.15, 510, .053, .15, true);
                this.burst(.11, 2650, .018, .18);
                break;
            case 'crisp':
                this.burst(.06, 1750, .035, 0, true);
                for (let n = 0; n < 4; n++)
                    this.burst(.045 + n * .015, 2400 + n * 500, .06 - n * .009, .34 + n * .046);
                break;
            case 'spread':
                this.burst(.15, 820, .041, 0, true);
                break;
            case 'brush':
                this.burst(.11, 1020, .035, 0, true);
                this.burst(.07, 1340, .019, .075, true);
                break;
            case 'pour':
                this.burst(.45, 380, .07, 0, true);
                break;
            case 'sprinkle':
                for (let n = 0; n < 3; n++)
                    this.burst(.055, 2700, .025, n * .045);
                break;
            case 'flip':
                this.burst(.10, 1850, .026);
                this.burst(.14, 720, .052, .34, true);
                break;
            case 'fold':
                this.burst(.10, 780, .040, 0, true);
                this.burst(.08, 1350, .021, .06, true);
                break;
            case 'bag':
                this.burst(.36, 1700, .055, 0, true);
                this.burst(.18, 3000, .035, .16);
                break;
            case 'coin':
                this.tone(880, .2, .03);
                this.tone(1174.66, .28, .023, .075);
                this.tone(1479.98, .17, .013, .14);
                break;
            case 'slap':
                this.burst(.1, 550, .08, 0, true);
                break;
            case 'error':
                this.tone(160, .13, .025);
                break;
        }
        this.answer(cue);
    }
    activity(cooking, dragging = false, sauce = false, pan) {
        const ctx = this.ctx;
        if (!ctx)
            return;
        if (!cooking || this.muted || ctx.state !== 'running') {
            if (this.sizzle) {
                this.sizzle.stop();
                this.sizzle.disconnect();
                this.heatFilter?.disconnect();
                this.heatGain?.disconnect();
                this.sizzle = null;
                this.heatGain = null;
                this.heatFilter = null;
            }
            return;
        }
        if (!this.sizzle) {
            const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
            src.buffer = this.noiseBuffer();
            src.loop = true;
            filter.type = 'highpass';
            filter.frequency.value = 2600;
            gain.gain.value = 0;
            src.connect(filter).connect(gain).connect(ctx.destination);
            src.start();
            this.sizzle = src;
            this.heatGain = gain;
            this.heatFilter = filter;
        }
        // Modulate the same noise loop as the batter dries. The crackles use pan time
        // so a heavy griddle stays quiet longer and pausing cuts every pop at once.
        const heat = pan?.heat ?? cookTimes.ready;
        const wet = Math.max(0, 1 - heat / cookTimes.ready);
        const warning = pan ? Math.min(1, Math.max(0, 1 - (pan.scorchAt - heat) / 8)) : 0;
        const burn = pan ? Math.min(1, Math.max(0, (heat - pan.scorchAt) / (pan.charAt - pan.scorchAt))) : 0;
        const pop = Math.max(0, Math.sin(heat * 26 + 1.6 * Math.sin(heat * 8))) ** 8;
        const crackle = (.003 + .009 * wet + .044 * warning) * (1 - burn) * pop;
        const frequency = dragging ? (sauce ? 900 : 1500) : 2600 - 1450 * wet + 1260 * warning - 2950 * burn;
        const volume = (dragging ? .026 : .010) + wet * .007 + warning * .005 + crackle;
        this.heatFilter.frequency.setTargetAtTime(frequency, ctx.currentTime, .06);
        this.heatGain.gain.setTargetAtTime(volume * (1 - burn * .85), ctx.currentTime, crackle > .005 ? .009 : .04);
    }
    motorActivity(on) {
        const ctx = this.ctx;
        if (!ctx)
            return;
        if (!on || this.muted || ctx.state !== 'running') {
            if (this.motor) {
                this.motor.stop();
                this.motor.disconnect();
                this.motorGain?.disconnect();
                this.motor = null;
                this.motorGain = null;
            }
            return;
        }
        if (!this.motor) {
            const source = ctx.createOscillator(), gain = ctx.createGain();
            source.type = 'triangle';
            source.frequency.value = 68;
            gain.gain.value = .008;
            source.connect(gain).connect(ctx.destination);
            source.start();
            this.motor = source;
            this.motorGain = gain;
        }
    }
    tick(_dt, cooking, dragging = false, sauce = false, pan, streak = 0, rush = false) {
        this.activity(cooking, dragging, sauce, pan);
        this.music(streak, rush);
    }
}
