// Menu weights, ordered by amount of work. New days change the combinations
// on the ticket, without changing patience, prices or how quickly food cooks.
const orderCurve = [
    { day: 1, weights: [40, 60] },
    { day: 2, weights: [24, 34, 42] },
    { day: 3, weights: [15, 24, 31, 30] },
    { day: 5, weights: [10, 16, 22, 30, 22] },
    { day: 8, weights: [8, 10, 16, 24, 24, 18] },
    { day: 12, weights: [6, 7, 10, 18, 27, 32] },
];
function orderCard(recipe) {
    const parts = Object.entries(recipe).filter(([id, n]) => id !== 'batter' && n > 0);
    const count = parts.reduce((total, [, n]) => total + n, 0);
    return {
        recipe,
        key: parts.map(([id, n]) => id + n).sort().join(','),
        heavy: count >= 5 || (recipe.egg ?? 0) > 1 || !!(recipe.chili && recipe.sweet),
    };
}
// Curated recipes keep flavors coherent. A missing egg or sauce really is
// absent. Both menus include plain pancakes, the classic menu adds meats.
function orderMenu(classic) {
    const tiers = [
        [
            {}, { egg: 1 }, { egg: 1, scallion: 1 }, { egg: 1, sweet: 1 },
            { sweet: 1, crisp: 1 }, { scallion: 1, youtiao: 1 }
        ],
        [
            { egg: 1, sweet: 1, youtiao: 1 }, { egg: 1, sweet: 1, crisp: 1 },
            { egg: 1, scallion: 1, cilantro: 1 }, { egg: 1, scallion: 1, crisp: 1 },
            { scallion: 1, sweet: 1, crisp: 1 }, { cilantro: 1, sweet: 1, youtiao: 1 }
        ],
        [
            { egg: 1, scallion: 1, sweet: 1, youtiao: 1 }, { egg: 1, cilantro: 1, sweet: 1, crisp: 1 },
            { egg: 1, scallion: 1, chili: 1, crisp: 1 }, { egg: 1, cilantro: 1, chili: 1, youtiao: 1 },
            { scallion: 1, cilantro: 1, sweet: 1, crisp: 1 }, { scallion: 1, cilantro: 1, chili: 1, youtiao: 1 }
        ],
        [
            { egg: 2, scallion: 1, sweet: 1, crisp: 1 }, { egg: 2, cilantro: 1, sweet: 1, youtiao: 1 },
            { egg: 1, scallion: 1, sweet: 1, chili: 1, youtiao: 1 }, { egg: 1, cilantro: 1, sweet: 1, chili: 1, crisp: 1 },
            { egg: 1, scallion: 1, sweet: 1, crisp: 2 }, { egg: 1, cilantro: 1, chili: 1, youtiao: 2 }
        ],
        [
            { egg: 2, scallion: 1, cilantro: 1, sweet: 1, youtiao: 1 }, { egg: 2, cilantro: 1, sweet: 1, chili: 1, crisp: 1 },
            { egg: 1, scallion: 1, cilantro: 1, sweet: 1, crisp: 2 }, { egg: 1, scallion: 1, sweet: 1, chili: 1, youtiao: 2 },
            { egg: 1, scallion: 1, cilantro: 1, sweet: 1, chili: 1, crisp: 1 }
        ],
        [
            { egg: 2, scallion: 1, cilantro: 1, sweet: 1, chili: 1, crisp: 1 }, { egg: 2, scallion: 1, cilantro: 1, sweet: 1, chili: 1, youtiao: 1 },
            { egg: 1, scallion: 1, cilantro: 1, sweet: 1, chili: 1, crisp: 2 }, { egg: 2, scallion: 1, cilantro: 1, sweet: 1, youtiao: 2 }
        ]
    ];
    if (classic) {
        tiers[0].push({ egg: 1, sesame: 1 }, { egg: 1, ham: 1 });
        tiers[1].push({ egg: 1, sweet: 1, ham: 1 }, { egg: 1, sesame: 1, sausage: 1 }, { lettuce: 1, ham: 1, sweet: 1 });
        tiers[2].push({ egg: 1, lettuce: 1, sweet: 1, chicken: 1 }, { egg: 1, sesame: 1, chili: 1, pork: 1 }, { egg: 1, scallion: 1, sweet: 1, sausage: 1 }, { sesame: 1, sweet: 1, lettuce: 1, crisp: 1 });
        tiers[3].push({ egg: 2, sesame: 1, sweet: 1, ham: 1 }, { egg: 1, lettuce: 1, sweet: 1, chili: 1, chicken: 1 }, { egg: 1, scallion: 1, sweet: 1, crisp: 1, pork: 1 }, { egg: 1, sesame: 1, chili: 1, lettuce: 1, sausage: 1 });
        tiers[4].push({ egg: 1, sesame: 1, lettuce: 1, chili: 1, crisp: 1, chicken: 1 }, { egg: 2, scallion: 1, sweet: 1, chili: 1, pork: 1 }, { egg: 1, lettuce: 1, sweet: 1, chili: 1, crisp: 1, sausage: 1 }, { egg: 2, cilantro: 1, sweet: 1, lettuce: 1, ham: 1 });
        tiers[5].push({ egg: 1, scallion: 1, sesame: 1, sweet: 1, chili: 1, lettuce: 1, chicken: 1 }, { egg: 2, sesame: 1, sweet: 1, crisp: 1, lettuce: 1, pork: 1 }, { egg: 2, scallion: 1, sweet: 1, chili: 1, crisp: 1, sausage: 1 }, { egg: 1, sesame: 1, cilantro: 1, sweet: 1, crisp: 1, lettuce: 1, ham: 1 });
    }
    return tiers.map(tier => tier.map(dish => orderCard({ batter: 1, ...dish })));
}
const orderMenus = { classic: orderMenu(true), tianjin: orderMenu(false) };
export class OrderDeck {
    constructor(random) {
        this.random = random;
        this.recent = [];
        this.walkIns = 0;
    }
    // Story orders also influence the next arrival. Keep a snapshot so that
    // changing a guest's live ticket cannot silently rewrite prior difficulty.
    remember(recipe) {
        this.recent.push(orderCard({ ...recipe }));
        if (this.recent.length > 2)
            this.recent.shift();
    }
    next(day, mode) {
        const menu = orderMenus[mode];
        const last = this.recent[this.recent.length - 1];
        const rest = this.recent.length === 2 && this.recent.every(card => card.heavy);
        // Introduce filled eggless orders on day two. Later, ensure an early
        // eggless option even when the first two walk-ins both wanted eggs.
        const skipEgg = (day === 2 && this.walkIns === 0) || (day > 2 && this.walkIns === 2 && this.recent.every(card => card.recipe.egg));
        let weights = orderCurve[0].weights;
        for (const row of orderCurve)
            if (day >= row.day)
                weights = row.weights;
        let roll = this.random() * 100, tier = 0;
        while (tier < weights.length - 1 && roll >= weights[tier]) {
            roll -= weights[tier];
            tier++;
        }
        if (rest)
            tier = Math.min(1, tier);
        // Filter before drawing. Even a constant random stream cannot repeat
        // either of the two previous recipes or get stuck retrying a roll.
        const pool = skipEgg ? [...menu[0], ...menu[1]] : menu[tier];
        const choices = pool.filter(card => {
            if (this.recent.some(p => p.key === card.key))
                return false;
            if (skipEgg)
                return !card.recipe.egg && card.key !== '';
            return !last || last.recipe.egg || card.recipe.egg;
        });
        const card = choices[Math.min(choices.length - 1, Math.floor(this.random() * choices.length))];
        this.walkIns++;
        this.remember(card.recipe);
        return { ...card.recipe };
    }
}
