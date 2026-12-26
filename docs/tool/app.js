"use strict";
const R = window.Rewards, $ = id => document.getElementById(id);
const rupees = v => "₹" + Math.round(v).toLocaleString("en-IN"), num = v => v.toLocaleString("en-IN");
const paise = v => Math.round(100 * v) + " paise a point";
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; };
const button = (text, run, cls) => { const b = el("button", text, cls); b.type = "button"; b.onclick = run; return b; };
const FIELDS = ["points", "expiring", "expiresIn", "monthly"];
let member = { points: 7200, expiring: 1500, expiresIn: 3, monthly: 900 }, before = null, asking = null, done = "";
const kinds = [...new Set(R.CATALOGUE.map(o => o.kind))];

// ?demo=2 opens a fixed example. Used to make the README images.
const demos = [[900, 0, 1, 300], [2600, 0, 1, 500], [7200, 1500, 3, 900], [7200, 1500, 2, 900], [12500, 2000, 1, 900]];
const demo = demos[new URLSearchParams(location.search).get("demo")];
if (demo) FIELDS.forEach((f, i) => { member[f] = demo[i]; });

for (const kind of kinds) {
  const label = el("label", kind), box = el("input");
  box.type = "checkbox"; box.checked = true; box.value = kind;
  label.prepend(box); $("kinds").append(label);
}
const chosen = () => { const on = [...$("kinds").querySelectorAll("input:checked")].map(b => b.value); return R.CATALOGUE.filter(o => on.includes(o.kind)); };
const fill = () => FIELDS.forEach(f => { $(f).value = member[f]; });

function read() {
  for (const f of FIELDS) member[f] = $(f).value === "" ? NaN : Number($(f).value);
  asking = null; before = null; done = ""; render();
}

function confirmBox(q) {
  const box = el("div", undefined, "confirm"), left = member.points - q.used;
  box.append(el("p", `Use ${num(q.used)} points for ${q.option.name.toLowerCase()} worth ${rupees(q.net + q.option.fee)}? You will have ${num(left)} points left.` + (q.option.fee ? ` A ${rupees(q.option.fee)} fee applies.` : "")),
    button("Confirm", () => { before = { ...member }; member = R.redeem(member, q); done = `Done: ${q.option.name}, ${num(q.used)} points used.`; asking = null; fill(); render(); }, "main"),
    button("Cancel", () => { asking = null; render(); }));
  return box;
}

function action(q) { return asking === q.option.id ? confirmBox(q) : button("Use my points", () => { asking = q.option.id; render(); }, "main"); }

function render() {
  const problem = R.checkMember(member), best = $("best"), others = $("others");
  $("message").textContent = problem; best.replaceChildren(); others.replaceChildren();
  if (done) { const p = el("p", done + " ", "done"); p.append(button("Undo", () => { member = before; done = ""; fill(); render(); })); best.append(p); }
  if (problem) return;
  const options = chosen(), list = R.rank(member.points, options), top = list[0], wait = R.waitFor(member, options);
  if (!options.length) { best.append(el("h2", "Choose at least one type of reward")); return; }
  if (!top) {
    const next = R.locked(member.points, options)[0];
    best.append(el("h2", "Nothing to redeem yet"), el("p", next ? `${num(next.short)} more points unlock ${next.option.name.toLowerCase()}.` : ""));
  } else {
    best.append(el("p", "Most value today", "tag"), el("h2", `${top.option.name}: ${rupees(top.net)}`),
      el("p", `Uses ${num(top.used)} of your ${num(member.points)} points, at ${paise(top.perPoint)}` + (top.option.fee ? ` after a ${rupees(top.option.fee)} fee.` : ".")));
  }
  if (member.expiring > 0) best.append(el("p", `${num(member.expiring)} points expire in ${member.expiresIn} month${member.expiresIn === 1 ? "" : "s"}.` + (top && top.used >= member.expiring ? " This choice uses all of them." : ""), "warn"));
  if (wait) best.append(el("p", `Or wait about ${wait.month} month${wait.month === 1 ? "" : "s"}: ${wait.quote.option.name.toLowerCase()} would give ${rupees(wait.quote.net)}, at ${paise(wait.quote.perPoint)}.`, "wait"));
  if (top) best.append(action(top));

  const cards = el("div", undefined, "cards");
  for (const q of list.slice(1)) {
    const c = el("article");
    c.append(el("h3", q.option.name), el("b", rupees(q.net)), el("p", `${num(q.used)} points, ${paise(q.perPoint)}` + (q.option.fee ? `, after ${rupees(q.option.fee)} fee` : "")), el("p", `${rupees(top.net - q.net)} less than the top choice`, "less"), action(q));
    cards.append(c);
  }
  for (const l of R.locked(member.points, options)) {
    const c = el("article", undefined, "locked");
    c.append(el("h3", l.option.name), el("b", "Not yet"), el("p", `Needs ${num(l.option.min)} points. You are ${num(l.short)} short.`));
    cards.append(c);
  }
  if (cards.childElementCount) others.append(el("h2", "Other choices"), cards);
}

$("member").oninput = read;
$("member").onsubmit = e => e.preventDefault();
fill(); render();
