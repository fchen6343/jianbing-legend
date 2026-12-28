import { closingReport, cookingGoalLine, portionCosts, savedGoal, saveGoal } from '../systems/closing.js';
import { dailyRecipe, regularCard, regularIds, regularMemory, regularName, regularBadge, regularLine } from '../systems/regulars.js';
import { getLanguage, foodLabel } from '../i18n.js';
import { paintBust } from './clay.js';
const bookEl = (id) => document.querySelector('#' + id);
const writeMoney = (n) => (n < 0 ? '−' : '') + '¥' + Math.abs(n);
const bookText = (zh, en) => getLanguage() === 'zh' ? zh : en;
// Reports only read the closed shift. Opening, skipping, changing language
// or revisiting the ledger must never settle an order or grant a reward.
export class StallJournal {
    constructor(actions) {
        this.actions = actions;
        this.dialog = document.querySelector('#journal');
        this.page = 'people';
        this.business = false;
        this.celebration = 0;
        for (const [id, key] of [['regular-open', 'people'], ['ledger-open', 'accounts'], ['night-plan', 'goal']])
            bookEl(id).addEventListener('click', () => this.show(key));
        bookEl('journal-close').addEventListener('click', () => this.dialog.close());
        bookEl('skip-night').addEventListener('click', () => this.stopCelebration());
        this.dialog.addEventListener('click', event => {
            const node = event.target.closest('button');
            if (!node)
                return;
            if (node.dataset.page) {
                this.show(node.dataset.page);
                return;
            }
            if (!this.chosen)
                return;
            if (node.id === 'goal-go') {
                const goal = this.chosen;
                if (goal.code === 'streak') {
                    // Practice ends at one order. A chain needs an actual shift.
                    const p = this.actions.game().profile, last = p.tomorrow;
                    if (!saveGoal(p, goal) || !this.actions.save()) {
                        p.tomorrow = last;
                        bookEl('goal-feedback').textContent = bookText('保存失败，请检查浏览器存储。', 'Could not save. Check browser storage.');
                        return;
                    }
                }
                this.dialog.close();
                this.actions.go(goal);
                return;
            }
            if (node.id === 'goal-pin' || node.id === 'goal-hide') {
                const g = this.actions.game(), clear = node.id === 'goal-hide', last = g.profile.tomorrow;
                if (!saveGoal(g.profile, clear ? null : this.chosen))
                    return;
                if (!this.actions.save()) {
                    g.profile.tomorrow = last;
                    bookEl('goal-feedback').textContent = bookText('保存失败，请检查浏览器存储。', 'Could not save. Check browser storage.');
                    return;
                }
                if (clear)
                    this.hiddenFor = g;
                this.actions.refresh();
                if (clear) {
                    this.dialog.close();
                    return;
                }
                this.show('goal');
            }
        });
    }
    stopCelebration() {
        if (!this.celebration)
            return;
        clearTimeout(this.celebration);
        this.celebration = 0;
        bookEl('game-shell').classList.remove('awarding');
        bookEl('skip-night').hidden = true;
    }
    celebrate(reduced) {
        this.stopCelebration();
        if (!this.business || reduced)
            return;
        bookEl('game-shell').classList.add('awarding');
        const skip = bookEl('skip-night');
        skip.hidden = false;
        skip.textContent = bookText('跳过', 'Skip');
        this.celebration = window.setTimeout(() => this.stopCelebration(), 1300);
    }
    update(screen) {
        const g = this.actions.game(), zh = getLanguage() === 'zh', profile = g.profile;
        this.business = screen === 'summary' && !g.tutorial && !g.rush;
        const open = bookEl('ledger-open'), chip = bookEl('night-plan'), regular = bookEl('regular-open');
        open.hidden = !this.business;
        if (!this.business)
            this.stopCelebration();
        chip.hidden = true;
        this.chosen = undefined;
        if (screen === 'service' || (screen === 'summary' && !this.business))
            return;
        const daily = regularCard(profile, zh, this.business ? g.regularDay : profile.days);
        regular.textContent = (daily.done ? '✓ ' : zh ? '今日单 · ' : 'Daily · ') + daily.name + ' ›';
        regular.setAttribute('data-done', String(daily.done));
        regular.setAttribute('aria-label', bookText('街坊簿 · 今日指定单 ', 'Regulars · Daily order for ') + daily.name + ' · ' + daily.progress);
        const saved = savedGoal(profile, zh);
        if (this.business) {
            const report = closingReport(g, zh);
            const stars = report.stars.map((s, i) => '<i class="' + (s.earned ? 'lit' : '') + '" style="--seq:' + i + '">' + (s.earned ? '★' : '☆') + '</i>').join('');
            open.innerHTML = '<span aria-hidden="true">' + stars + '</span><b>' + bookText('账本', 'Books') + ' ›</b>';
            open.setAttribute('aria-label', bookText('查看账本与得星原因，获得 ', 'View accounts and star details, earned ') + report.starCount + '/3');
            if (this.closedGoal?.game !== g)
                this.closedGoal = { game: g, cn: closingReport(g, true).goal, en: closingReport(g, false).goal };
            const original = zh ? this.closedGoal.cn : this.closedGoal.en;
            // Buying the suggested tool fulfils this evening's recommendation.
            // Do not immediately offer a second purchase.
            if (original && report.goal?.code === original.code)
                this.chosen = report.goal;
        }
        else
            this.chosen = saved ?? undefined;
        if (this.chosen && this.hiddenFor !== g) {
            chip.hidden = false;
            const pinned = this.chosen.code === saved?.code && this.chosen.count === saved.count;
            const title = pinned ? bookText('已记下', 'Saved') : bookText('明日目标', 'Tomorrow');
            chip.innerHTML = '<b>' + title + '</b><span>' + this.chosen.label + '</span><strong>›</strong>';
        }
    }
    show(page) {
        this.stopCelebration();
        const g = this.actions.game(), p = g.profile, zh = getLanguage() === 'zh';
        if (page === 'goal' && !this.chosen || page === 'accounts' && !this.business)
            page = 'people';
        this.page = page;
        const key = this.business ? g.regularDay : p.days;
        const nav = bookEl('journal-nav'), body = bookEl('journal-body');
        const sections = { accounts: bookText('账本', 'Books'), people: bookText('街坊簿', 'Regulars'), goal: bookText('下一步', 'My goal') };
        bookEl('journal-title').textContent = (zh ? '第 ' + key + ' 天' : 'Day ' + key) + ' · ' + sections[page];
        bookEl('journal-close').textContent = bookText('返回', 'Back');
        nav.innerHTML = Object.keys(sections).filter(k => k === 'people' || k === 'accounts' && this.business || k === 'goal' && !!this.chosen && this.hiddenFor !== g).map(k => '<button type="button" data-page="' + k + '" aria-pressed="' + (page === k) + '">' + sections[k] + '</button>').join('');
        nav.hidden = nav.children.length < 2;
        if (page === 'accounts') {
            const r = closingReport(g, zh);
            const starLines = r.stars.map(s => '<li class="' + (s.earned ? 'won' : '') + '"><i>' + (s.earned ? '★' : '☆') + '</i><strong>' + s.label + '</strong><span>' + s.detail + '</span></li>').join('');
            const lines = r.lines.map(row => '<div><dt>' + row.label + '</dt><dd>' + row.value + '</dd></div>').join('');
            const labels = { served: bookText('交餐', 'Sold'), refused: bookText('退单', 'Refused'), discarded: bookText('丢弃', 'Discard'),
                removed: bookText('拆料', 'Removed'), unfinished: bookText('未完锅', 'Unfinished'), stolen: bookText('失窃', 'Stolen'),
                refill: bookText('补货', 'Restock'), gift: bookText('赠品', 'Gift') };
            const units = r.entries.map((e, i) => {
                const items = Object.keys(e.portions).map(f => foodLabel(f, p.mode === 'tianjin') + ' ×' + e.portions[f]).join(zh ? '、' : ', ');
                const price = e.kind === 'refill' || e.kind === 'gift' ? bookText('免费', 'Free') : (e.income ? '+' + writeMoney(e.income) + '  ' : '') + writeMoney(-e.cost);
                return '<li><b>' + (i + 1) + '　' + labels[e.kind] + '</b><span>' + items + '</span><small>' + price + '</small></li>';
            }).join('');
            const prices = Object.keys(portionCosts).map(f => foodLabel(f, p.mode === 'tianjin') + ' ' + writeMoney(portionCosts[f])).join(' · ');
            const won = g.goalWon ? '<p class="latest-badge">' + cookingGoalLine(g, zh) + '</p>' : '';
            body.innerHTML = won + '<ul class="star-breakdown">' + starLines + '</ul><dl class="profit-lines">' + lines + '</dl>' +
                '<p class="journal-hint">' + bookText('按实际用料试算。小费已算入实收，耗材不从钱包扣除。', 'Tips are included. Estimated ingredient costs never reduce your wallet.') + '</p>' +
                '<details><summary>' + bookText('逐笔明细', 'Transactions') + ' · ' + r.entries.length + '</summary><ol class="transactions">' + units + '</ol><p>' + prices + '</p></details>' +
                '<p>' + bookText('最高连对 ', 'Best streak ') + g.bestStreak + bookText(' · 连单分 ', ' · Combo points ') + g.bonusPoints + '</p>';
        }
        else if (page === 'people') {
            const card = regularCard(p, zh, key);
            const order = this.business ? undefined : dailyRecipe(p);
            const ingredients = order ? Object.keys(order).filter(id => id !== 'batter').map(id => foodLabel(id, p.mode === 'tianjin') + ((order[id] || 0) > 1 ? ' ×' + order[id] : '')).join(zh ? '、' : ' · ') : '';
            const status = card.done ? bookText('已盖章', 'Stamped') : this.business ? bookText('未盖章', 'No stamp') : bookText('今日指定单', 'Daily order');
            const tip = card.done ? bookText('这单火候和配料都对啦。明天再收一枚！', 'Right toppings, perfect heat. Come back tomorrow!') :
                this.business ? bookText('下次按星标小票做对配料，趁火候正好交餐。', 'Next time, match the starred ticket and serve it at the right heat.') :
                    bookText('认准 ★ 小票，配料和火候都对就盖章。每个营业日限一枚。', 'Match the ★ order and get the heat right for one stamp per business day.');
            const rows = regularIds.map(id => '<li><canvas width="132" height="132" data-face="' + id + '" aria-hidden="true"></canvas><div><strong>' + regularName(id, zh) +
                (id === card.id ? '<em>' + bookText('今日指定', 'Today') + '</em>' : '') + '</strong><p>' + regularMemory(p, id, zh) + '</p><q>' +
                regularLine({ id, day: key, daily: id === card.id, previous: p.regulars.last[id] }, zh) + '</q></div></li>').join('');
            const n = Math.floor(card.stamps / 3), dots = card.done && card.stamps % 3 === 0 ? 3 : card.stamps % 3;
            const seals = [1, 2, 3].map(i => '<i class="' + (i <= dots ? 'inked' : '') + '">' + (i <= dots ? '★' : i) + '</i>').join('');
            body.innerHTML = '<div class="daily-book"><strong>' + card.name + ' · ' + status + '</strong>' +
                (ingredients ? '<p class="daily-recipe">' + ingredients + '</p>' : '') + '<p>' + tip + '</p>' +
                '<div class="seals">' + seals + '<b>' + card.progress + '</b></div>' +
                '<p>' + bookText('每三枚解锁纪念章 · 下一枚「', 'Three stamps per badge · Next “') + regularBadge(n + 1, zh) + (zh ? '」' : '”') + '</p>' +
                (n ? '<p class="latest-badge">' + bookText('已获 ', 'Earned ') + n + ' · ' + card.badge + '</p>' : '') + '</div><ul class="memory-lines">' + rows + '</ul>';
            for (const face of Array.from(body.querySelectorAll('canvas'))) {
                const look = face.dataset.face === 'li' ? 2 : face.dataset.face === 'wang' ? 1 : 0;
                paintBust(face.getContext('2d'), this.actions.portraits, look, face.dataset.face === card.id && card.done ? 'happy' : 'order', 66, 0, 138, 135);
            }
        }
        else if (this.chosen) {
            const goal = this.chosen, saved = savedGoal(p, zh), pinned = saved?.code === goal.code && saved.count === goal.count;
            body.innerHTML = '<div class="next-note"><small>' + bookText('只定一个小目标', 'One goal for the next shift') + '</small><h3>' + goal.label + '</h3><p>' + goal.reason + '</p>' +
                (goal.cost ? '<p>' + bookText('价格 ', 'Price ') + writeMoney(goal.cost) + bookText(' · 钱包 ', ' · Wallet ') + writeMoney(p.wallet) +
                    (goal.shortfall ? bookText(' · 还差 ', ' · Short ') + writeMoney(goal.shortfall) : '') + '</p>' : '') +
                '<button type="button" id="goal-go">' + (goal.code === 'streak' ? bookText('带着目标开摊', 'Start with goal') : goal.id === 'practice' ? bookText('去练习', 'Practice') : bookText('查看设备', 'View equipment')) + '</button>' +
                '<button type="button" id="goal-pin" ' + (pinned ? 'disabled' : '') + '>' + (pinned ? bookText('已记下 ✓', 'Saved ✓') : bookText('记为目标', 'Save goal')) + '</button>' +
                '<button type="button" id="goal-hide">' + bookText('不再提醒', 'Dismiss') + '</button><p id="goal-feedback" role="status"></p></div>';
        }
        if (!this.dialog.open)
            this.dialog.showModal();
        this.dialog.scrollTop = 0;
    }
}
