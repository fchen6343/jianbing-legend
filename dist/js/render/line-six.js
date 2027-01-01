import { servicePlan } from '../systems/neighborhood.js';
import { routeSpecial, availableShots, pickedShot, chooseShot, photoRoll, photoJob, shotName, shotTip, printFee } from '../systems/route.js';
import { printPostcard } from './postcard.js';
export function chapterLines(day, p, zh) {
    const shot = p.album?.picks[Math.floor(day / 2) - 1], caught = shot && p.album?.firstPrints?.includes(shot);
    const special = routeSpecial(p, day) === 'egg' ? (zh ? '双蛋' : 'twin eggs') : (zh ? '双脆' : 'two crisps');
    const text = (cn, en) => zh ? cn : en;
    const chapter = [
        ['', '', ''],
        [text('谁来拍老李？', 'One face missing'),
            text('小美掏出一沓车票。每张背面都是六路司机老李拍的照片。', 'Mei spreads out a stack of bus tickets. On the back of each one is a photo taken by Mr Li, the No. 6 driver.'),
            text('“他再开五趟就退休了。拍了全车人，没一张有他。咱们偷偷补一张？”', '“Five more morning runs till he retires. He got everyone on that bus except himself. How about a surprise?”')],
        [text('镜头转过去！', 'Over there!'),
            text('老李瞧见镜头，立刻拿搪瓷缸挡住脸。“别拍我。拍饼，饼好看！”', 'Mr Li hides behind his enamel mug. “Point it at the pancake! That’s the good-looking one!”'),
            caught ? (shot === 'catch' ? text('饼飞起来那一刻，老李伸手要接。小美按下快门，拍到了他的半截袖口。', 'When the pancake flew, he reached for it. Mei caught the flip and half a sleeve.') : text('两颗蛋黄一碰头，他就笑了。照片边上，露出半只搪瓷缸。', 'The yolks met. He grinned. At the edge of the print you can just make out his mug.')) :
                text('照片上只剩热气。老李探出头来。“明儿我带同事来，给我们做个招牌？”', 'The lens fogged up. “I’ll bring the crew tomorrow. What’s your specialty?”')],
        [text('车票背面', 'The other side'),
            text('老李把' + special + '的价钱写在车票背面。小美翻过来，是自己上学第一天，背着个比人还大的包。', 'Mr Li jots down the price of ' + special + ' on a ticket. On the other side, Mei spots her first school day. The backpack is bigger than she is.'),
            text('“这么多年，他连我哪站下车都记得。”小美想了个让他回头的法子。', '“All these years, he still remembers my stop.” Mei has an idea to make him turn around.')],
        [text('再往里走！', 'Move on back!'),
            caught ? (shot === 'herbs' ? text('葱花和香菜落下，老李闭眼使劲一闻。“谁点的？没说不要香菜呀！”', 'The herbs hit the hot iron. Mr Li sniffs. “Wait! Did I forget to say no cilantro?”') : text('薄脆咔嚓一响，老李扭过头。“谁把我车票打孔机拿走了？”', 'Snap! Mr Li spins round. “Who’s been using my ticket punch?”')) :
                text('小王小美挤在摊前。老李一看见队伍，本能地喊了一嗓子。', 'Wang and Mei squeeze up to the counter. Mr Li takes one look at the queue. Habit takes over.'),
            text('“再往里走，后面还有人！” 大伙儿笑得直不起腰。小美说，最后一趟，要把大家都叫来。', '“Move on back! Make room!” Everyone doubles up laughing. For his last run, Mei wants the whole crew here.')],
        [text('留一张，慢慢吃', 'Keep one warm'),
            text('小王把明早的团单交给你。“这么多年，他每次拿了饼就跑，连袋口都来不及拆。”', 'Wang hands you the crew’s order. “All these years he’s rushed off before he could even open the bag.”'),
            text('“明早最后那张给他。做老样子，还是多来个蛋，给他煎两个太阳？”', '“Save the last one for him. His usual? Or give him an extra egg so he gets two suns?”')],
        [text('睡醒了来', 'Sleeping in'),
            shot === 'sunrise' ? text('老李掰开双蛋饼。“俩太阳？那明天可得睡到日上三竿。”他把搪瓷缸放下，挤进了合影。', 'Mr Li splits the two-egg pancake. “Two suns? I’m sleeping in.” He puts down his mug and squeezes into the picture.') :
                text('车停稳了。老李下意识喊了声“再往里走！”这次，大伙儿把他挤到了照片正中间。', 'The bus stops. “Move on back!” Mr Li calls out. This time the crew squeeze him into the very middle of the picture.'),
            text('“老李，明早几点来？” 他咬了一口热饼，想了想。“明早啊，睡醒了来。”', '“What time tomorrow, Mr Li?” He takes a bite, thinks a moment and smiles. “Whenever I wake up.”')]
    ];
    return chapter[day] ?? chapter[0];
}
export function printCaption(s, zh) {
    const lines = {
        eggs: ['小王说，像两个车灯。', 'Wang says they look like headlights.'],
        catch: ['老李差点从座位上站起来接饼。', 'Mr Li almost jumped out of his seat to catch it.'],
        snap: ['“咔嚓！”这回是薄脆先按了快门。', 'Snap! The crisps beat the shutter.'],
        herbs: ['小美点的这份，香菜加满。', 'Mei likes her cilantro. All of it.'],
        usual: ['一笔递出，还是老李的老样子。', 'One sweep. One familiar order.'],
        sunrise: ['“我头一次看见两个太阳一起升起来。”', '“First time I’ve seen two suns come up together.”']
    };
    return lines[s][zh ? 0 : 1];
}
const routeNode = (id) => document.querySelector('#' + id);
function mountBook() {
    const dialog = routeNode('route-book');
    dialog.innerHTML = `<header><h2 id="route-book-title"></h2><button type="button" id="route-close" autofocus></button></header>
 <div id="route-sheet">
  <div id="route-left">
   <div id="route-picture"><canvas id="route-photo" role="img" width="960" height="450"></canvas><span id="route-blank"></span></div>
   <div id="route-nav"><button type="button" id="route-back"></button><b id="route-counter"></b><button type="button" id="route-next"></button></div>
  </div>
  <article aria-live="polite"><h3 id="route-head"></h3><p id="route-body"></p><p id="route-note"></p>
  <div id="route-actions"><button type="button" id="route-show-print" hidden></button><button type="button" id="route-pick" hidden></button><button type="button" id="route-shutter" hidden></button><button type="button" id="route-save" hidden></button></div>
  </article>
 </div>
 <b id="route-count"></b>
 <div id="route-roll"><button></button><button></button><button></button><button></button><button></button><button></button></div>`;
    return dialog;
}
export class LineSix {
    constructor(opts) {
        this.opts = opts;
        this.dialog = mountBook();
        this.cover = routeNode('route-open');
        this.canvas = routeNode('route-photo');
        this.small = routeNode('route-preview');
        this.zh = true;
        this.day = 0;
        this.chapter = 0;
        this.pose = 0;
        this.run = 0;
        this.previewRun = 0;
        this.lastKey = '';
        this.p = opts.profile;
        this.cover.addEventListener('click', () => this.open());
        routeNode('route-pocket').addEventListener('click', () => this.open());
        routeNode('route-close').addEventListener('click', () => this.dialog.close());
        this.dialog.addEventListener('close', () => cancelAnimationFrame(this.run));
        routeNode('route-back').addEventListener('click', () => this.select(this.take ? this.chapter : this.chapter - 1));
        routeNode('route-next').addEventListener('click', () => this.select(this.chapter + 1));
        routeNode('route-choices').addEventListener('click', e => {
            const id = e.target.closest('button')?.dataset.shot;
            if (id)
                this.pick(id);
        });
        routeNode('route-roll').addEventListener('click', e => {
            const shot = e.target.closest('button')?.dataset.frame;
            if (!photoRoll.includes(shot))
                return;
            this.take = shot;
            this.opts.click('fold');
            this.render();
        });
        routeNode('route-show-print').addEventListener('click', () => {
            if (!this.fresh)
                return;
            this.take = this.fresh;
            this.opts.click('fold');
            this.render();
        });
        routeNode('route-pick').addEventListener('click', () => { if (this.take)
            this.pick(this.take); });
        routeNode('route-shutter').addEventListener('click', () => {
            this.pose = (this.pose + 1) % 3;
            this.opts.click('crisp');
            this.draw(true);
        });
        routeNode('route-save').addEventListener('click', () => this.post());
    }
    label(cn, en) { return this.zh ? cn : en; }
    has(s) { return !!this.p.album?.shots.includes(s); }
    pick(s) {
        if (!chooseShot(this.p, s, this.opts.save))
            return;
        this.opts.click('fold');
        this.opts.refresh();
        if (this.dialog.open)
            this.render();
    }
    open() {
        this.opts.click('fold');
        this.chapter = this.day;
        this.pose = 0;
        this.take = this.landing;
        this.dialog.showModal();
        this.render();
        this.dialog.scrollTop = 0;
    }
    select(chapter) {
        if (chapter < 1 || chapter > this.day)
            return;
        this.take = undefined;
        this.chapter = chapter;
        this.pose = 0;
        this.opts.click('fold');
        this.render();
    }
    update(g, summary, zh, hidden) {
        this.zh = zh;
        const p = this.p, plan = servicePlan(p), cn = (a, b) => this.label(a, b);
        this.day = plan.phase - 1;
        this.fresh = summary ? g.newPhoto : undefined;
        this.landing = g.roster?.plan.phase === 7 ? this.fresh : undefined;
        const show = !hidden && !!this.day, print = show && summary;
        this.cover.hidden = !print;
        const pocket = routeNode('route-pocket');
        pocket.hidden = !show || summary;
        const action = routeNode('route-choices');
        const opts = availableShots(p), picked = pickedShot(p, plan);
        action.hidden = !show || opts.length !== 2;
        if (!show) {
            if (this.previewRun)
                cancelAnimationFrame(this.previewRun);
            this.lastKey = '';
            return;
        }
        const count = p.album?.shots.length ?? 0;
        pocket.textContent = cn('相册 ', 'Album ') + count + '/6 ›';
        if (print) {
            const key = [this.day, zh, p.story.signature, this.fresh, p.days].join('/');
            const moment = this.landing;
            const title = moment ? shotName(moment, zh) : chapterLines(this.day, p, zh)[0];
            routeNode('route-name').textContent = title;
            routeNode('route-number').textContent = this.fresh ? cn('新照片', 'New print') :
                cn('六路早班车', 'BUS 6') + '  ' + String(this.day).padStart(2, '0');
            routeNode('route-read').textContent = cn('翻开 ›', 'Open ›');
            this.cover.setAttribute('aria-label', cn('翻开六路早班车 · ', 'Open No. 6 album · ') + title);
            this.cover.dataset.print = String(!!this.fresh);
            if (this.lastKey !== key) {
                this.lastKey = key;
                cancelAnimationFrame(this.previewRun);
                const at = performance.now();
                const frame = (now) => {
                    const t = this.opts.scene.reduced || matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : Math.min(1, Math.max(0, now - at) / 680);
                    printPostcard(this.small, this.opts.scene, { chapter: this.day, zh, moment, signature: routeSpecial(p, this.day) }, t);
                    if (t < 1)
                        this.previewRun = requestAnimationFrame(frame);
                };
                frame(at);
            }
        }
        else {
            cancelAnimationFrame(this.previewRun);
            this.lastKey = '';
        }
        const desc = routeNode('street-intro');
        if (!action.hidden) {
            const title = plan.phase === 2 ? cn('小美想给快退休的老李拍张照。', 'Mr Li is retiring. Mei wants a photo.') :
                plan.phase === 4 ? cn('想个办法，让老李回头！', 'Make Mr Li turn around!') :
                    cn('留一张给老李。选个口味，拍到 +¥3。', 'One for Mr Li. Pick his order for a ¥3 shot.');
            const ask = plan.phase === 6 ? '' : cn('选个动作，拍到 +¥3。', ' Pick a shot for ¥3.');
            desc.textContent = title + (picked ? '' : ask);
            for (let i = 0; i < 2; i++) {
                const b = action.children[i], s = opts[i];
                b.dataset.shot = s;
                b.textContent = shotName(s, zh);
                b.setAttribute('aria-pressed', String(picked === s));
            }
        }
        if (picked) {
            const seat = (photoJob(p, plan)?.seat ?? 0) + 1;
            if ((plan.bits & 1 << (seat - 1)) === 0) {
                const step = cn('第 ' + seat + ' 位', 'Order ' + seat);
                desc.textContent = step + ' · ' + shotTip(picked, zh, p.flipperOwned && p.flipperOn)
                    + (this.has(picked) ? '' : ' +¥' + printFee);
            }
        }
        else if (plan.phase === 7 && summary && g.soldOut) {
            desc.textContent = count === 6 ? cn('照片集齐了。点合影，可以换个表情。', 'Full roll! Try another pose in the album.') :
                cn('相册 ' + count + '/6 · 翻开合影可选一张补拍。', 'Album ' + count + '/6 · Open to book a retake.');
        }
    }
    draw(shutter = false) {
        cancelAnimationFrame(this.run);
        const start = performance.now(), chapter = this.chapter, pose = this.pose, moment = this.take;
        const animate = !this.opts.scene.reduced && !matchMedia('(prefers-reduced-motion: reduce)').matches;
        const frame = (now) => {
            const t = !animate || shutter ? 1 : Math.min(1, (now - start) / 560);
            printPostcard(this.canvas, this.opts.scene, { chapter, pose, moment, zh: this.zh, signature: routeSpecial(this.p, chapter) }, t);
            if (t < 1 && this.dialog.open)
                this.run = requestAnimationFrame(frame);
        };
        frame(start);
        if (shutter && animate)
            this.canvas.animate([{ transform: 'scale(.97)', filter: 'sepia(.7) brightness(1.22)' }, { transform: 'none', filter: 'none' }], { duration: 340, easing: 'ease-out' });
    }
    render() {
        const s = this.take, z = this.zh, cn = (a, b) => this.label(a, b), index = this.chapter;
        const [heading, first, second] = chapterLines(index, this.p, z);
        const unlocked = !s || this.has(s), chosen = s && s === pickedShot(this.p);
        const chapter = cn('第 ' + index + ' 站', 'Stop ' + index) + ' / 6';
        const b = routeNode('route-back'), n = routeNode('route-next');
        routeNode('route-book-title').textContent = cn('六路早班车', 'The No. 6');
        routeNode('route-close').textContent = cn('回摊位', 'Back');
        b.textContent = s ? cn('‹ 故事', '‹ Story') : cn('‹ 前一站', '‹ Prev');
        b.disabled = !s && index <= 1;
        n.textContent = cn('下一站 ›', 'Next ›');
        n.disabled = index >= this.day;
        routeNode('route-counter').textContent = s ? (unlocked ? cn('抓拍成功', 'Captured') : cn('还没拍到', 'Missing')) : chapter;
        routeNode('route-head').textContent = s ? shotName(s, z) : heading;
        routeNode('route-body').textContent = s ? (unlocked ? printCaption(s, z) : shotTip(s, z, this.p.flipperOn && this.p.flipperOwned)) : first;
        const hint = routeNode('route-note');
        const can = s && availableShots(this.p).includes(s);
        hint.textContent = s ? chosen ? cn('已约第 ' + (photoJob(this.p).seat + 1) + ' 位 · ', 'Order ' + (photoJob(this.p).seat + 1) + ' · ') + shotTip(s, z) :
            unlocked ? shotTip(s, z) : can ? cn('做对这单，火候正好，第一次拍到 +¥3。', 'Serve it right and golden for ¥3 on your first print.') :
                this.day < 6 ? cn('错过也没关系。合影后可自由补拍。', 'Missed it? Retakes open after the group photo.') :
                    cn('今天的订单已经定好，下一次开摊前再约。', 'Finish this list before booking another shot.') : second;
        const figure = routeNode('route-picture');
        figure.dataset.empty = String(!unlocked);
        this.canvas.hidden = !unlocked;
        this.canvas.setAttribute('aria-label', s ? shotName(s, z) : heading);
        routeNode('route-blank').textContent = unlocked ? '' : cn('待冲洗', 'UNEXPOSED');
        const pick = routeNode('route-pick'), shutter = routeNode('route-shutter'), save = routeNode('route-save');
        const view = routeNode('route-show-print');
        view.hidden = !!s || !this.fresh || index !== this.day;
        if (!view.hidden)
            view.textContent = cn('新照片 · ', 'New · ') + shotName(this.fresh, z) + ' ›';
        pick.hidden = !can;
        pick.textContent = chosen ? cn('取消预约', 'Cancel shot') : cn('下次开摊拍这张', 'Book this shot');
        pick.setAttribute('aria-pressed', String(!!chosen));
        shutter.hidden = !!s || index !== 6;
        shutter.textContent = cn('咔嚓！换个表情', 'Click! New pose');
        save.hidden = !unlocked || !this.opts.download || (!s && index !== 6);
        save.textContent = cn('保存照片', 'Save print');
        routeNode('route-count').textContent = cn('抓拍底片', 'Your shots') + '  ' + (this.p.album?.shots.length ?? 0) + '/6';
        const roll = routeNode('route-roll');
        for (const [i, item] of photoRoll.entries()) {
            const el = roll.children[i];
            el.dataset.frame = item;
            el.dataset.printed = String(this.has(item));
            el.setAttribute('aria-pressed', String(s === item));
            el.textContent = (this.has(item) ? '✓ ' : pickedShot(this.p) === item ? '◎ ' : String(i + 1) + ' ') + shotName(item, z);
        }
        if (unlocked)
            this.draw();
        else
            cancelAnimationFrame(this.run);
    }
    post() {
        if (!this.opts.download || this.take && !this.has(this.take))
            return;
        cancelAnimationFrame(this.run);
        const item = this.take, pose = this.pose;
        const page = document.createElement('canvas');
        page.width = 1024;
        page.height = 598;
        const c = page.getContext('2d');
        if (!c)
            return;
        printPostcard(this.canvas, this.opts.scene, { chapter: this.chapter, zh: this.zh, pose, moment: item, signature: routeSpecial(this.p, this.chapter) });
        c.fillStyle = '#fff2d8';
        c.fillRect(0, 0, 1024, 598);
        c.drawImage(this.canvas, 32, 31, 960, 450);
        c.fillStyle = '#472813';
        c.font = 'bold 34px system-ui';
        c.fillText(item ? shotName(item, this.zh) : this.label('六路早班车 · 杏花巷', 'The No. 6 · Xinghua Lane'), 34, 547, 645);
        c.fillStyle = '#155449';
        c.textAlign = 'right';
        c.font = 'bold 26px system-ui';
        c.fillText(this.label('煎饼摊传奇', 'Jianbing Legend'), 990, 546, 300);
        const link = document.createElement('a');
        link.download = 'jianbing-06-' + (item ?? 'group-' + pose) + '.png';
        link.href = page.toDataURL('image/png');
        link.click();
    }
}
