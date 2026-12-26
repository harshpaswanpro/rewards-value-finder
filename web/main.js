import { play, num } from './case.js'
import { arcade } from './scene.js'
import '../logic.js'
const R = globalThis.Rewards, BAL = [[1400, 5200, 9400, 2600, 7200], [4300, 12500, 1800, 6600, 8100], [2300, 7000, 3100, 10200, 5600]], rs = x => '₹' + num(x), DEAL = { credit: '₹100 for every 500 points', grocery: '₹500 for every 2,000 points', fashion: '₹300 for every 1,000 points, fee ₹99', buds: 'Worth ₹2,400. Costs 6,500 points', flight: '₹500 for every 1,000 points. From 8,000, fee ₹199' }
play({
  repo: 'rewards-value-finder', world: arcade, look: { exposure: 1.0, bloom: .32, threshold: 1.15, vignette: .7 }, bakeAt: [0, 2, 1.6], first: { pick: 'flight', held: true }, replay: 'Spend some points',
  views: { intro: t => t ? [[.5, 2.3, 6.4], [0, .6, 0], 54] : [[.9, 2.1, 5.2], [-1.3, 1.95, 0], 48], play: t => t ? [[0, 2.5, 6.2], [0, .55, 0], 54] : [[0, 2.2, 5.6], [0, 1.45, 0], 48], story: t => t ? [[-.4, 2.3, 6.4], [0, .4, 0], 54] : [[-.7, 2.1, 5.4], [1.35, 1.95, 0], 48] },
  game(api, turn) {
    const L = BAL[turn % 3]; let i = 0, got = 0, max = 0, cash = 0; const ok = []
    const ask = () => { const p = L[i]; api.dots(5, i, ok); api.set({ pick: null }); const e = api.html(R.CATALOGUE.map(o => `<button class="pz" data-k="${o.id}" ${p < o.min ? 'disabled' : ''}><b>${o.name}</b><small>${DEAL[o.id]}</small></button>`).join('')); api.say(`${num(p)} points`, i ? 'Which prize gives this person the most rupees?' : 'Five people, one after the other. Which prize gives each of them the most rupees?'); api.acts([], false); e.querySelectorAll('.pz').forEach(b => b.onclick = () => take(b.dataset.k)) }
    const take = k => { const p = L[i], all = R.rank(p), mine = all.find(q => q.option.id === k), top = all[0], good = mine.net === top.net; ok.push(good); got += mine.net; max += top.net; cash += all.find(q => q.option.id === 'credit')?.net ?? 0; api.dots(5, i, ok); api.set({ pick: k }); good ? api.snd.good() : api.snd.tone([300, 260]); api.html(all.map(q => `<div class="bar ${q.option.id === k ? 'mine' : ''}"><span>${q.option.name}</span><i><u style="width:${100 * q.net / top.net}%"></u></i><b>${rs(q.net)}</b></div>`).join('')); api.say(good ? 'The best one' : `${rs(top.net - mine.net)} left behind`, good ? `${rs(mine.net)} for ${num(mine.used)} points.` : `${top.option.name} was worth ${rs(top.net)}, and yours ${rs(mine.net)}.`); api.acts([[i === 4 ? 'See the result' : 'Next person', () => { i++; i < 5 ? ask() : end() }, 'go']]) }
    const end = () => { api.dials([['Your choices', rs(got), '', got / max], ['Always statement credit', rs(cash), '', cash / max], ['Best choices', rs(max), '', 1]]); api.say(`You got ${Math.round(100 * got / max)}% of the value`, 'The sums are small, but you had to redo them for every balance. Nobody does that on a bank page.'); api.acts([['See the answer', api.story, 'go'], ['Five new people', api.again]]) }
    ask()
  },
  steps: [
    ['₹1,400 or ₹2,400', 'for the same 7,200 points', 'Statement credit is the easy button. The earbuds are worth ₹1,000 more. Nothing on the button tells you that.', { pick: 'buds' }],
    ['52%', 'less value with the easy button', 'I tried every balance from 500 to 15,000 points. Always taking statement credit gives about half of what the best choice gives.', { pick: 'credit' }],
    ['4 of 5', 'prizes are the best at some balance', 'So a fixed tip like “always take vouchers” is wrong for many people. The answer depends on how many points you have.', { pick: 'grocery' }],
    ['1 month', 'of waiting can be worth it', 'Take 6,000 points now and 600 more each month. Today the best is ₹1,701. Next month it is ₹2,400. My tool says when to wait, and never past the day your points expire.', { pick: 'fashion' }],
    ['Try it', 'with your own points', '<a href="tool/">Open the working prototype</a>. It ranks every prize in rupees after fees. The catalogue is invented, no real member has tested it, and a better deal for members can cost the bank more.', { pick: 'flight' }]]
})
