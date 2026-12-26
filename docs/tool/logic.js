"use strict";
// Rules for valuing reward points. No page code here, so the app, the tests and the comparison all share it.
(function (root) {
  // Invented catalogue. value = rupees for each step of points. one = can only be taken once.
  const CATALOGUE = [
    { id: "credit", name: "Statement credit", kind: "Cash", min: 500, step: 500, value: 100, fee: 0 },
    { id: "grocery", name: "Grocery voucher", kind: "Vouchers", min: 2000, step: 2000, value: 500, fee: 0 },
    { id: "fashion", name: "Fashion voucher", kind: "Vouchers", min: 1000, step: 1000, value: 300, fee: 99 },
    { id: "buds", name: "Wireless earbuds", kind: "Products", min: 6500, step: 6500, value: 2400, fee: 0, one: true },
    { id: "flight", name: "Flight booking", kind: "Travel", min: 8000, step: 1000, value: 500, fee: 199 },
  ];
  const RULES = { lookAhead: 6, worthWaiting: 1.1 };

  // What a balance buys from one option. Returns null when it buys nothing useful.
  function quote(option, points) {
    if (points < option.min) return null;
    const units = option.one ? 1 : Math.floor(points / option.step);
    const used = units * option.step, net = units * option.value - option.fee;
    return net > 0 ? { option, used, net, perPoint: net / used } : null;
  }

  // Best rupee value first. On a tie, keep more points.
  function rank(points, options = CATALOGUE) {
    return options.map(o => quote(o, points)).filter(Boolean).sort((a, b) => b.net - a.net || a.used - b.used);
  }

  function locked(points, options = CATALOGUE) {
    return options.filter(o => points < o.min).map(o => ({ option: o, short: o.min - points })).sort((a, b) => a.short - b.short);
  }

  // Is it worth waiting for a better option? Never suggests waiting past the month in which points expire.
  function waitFor(member, options = CATALOGUE) {
    const now = rank(member.points, options)[0];
    if (!(member.monthly > 0)) return null;
    const last = member.expiring > 0 ? Math.min(RULES.lookAhead, member.expiresIn - 1) : RULES.lookAhead;
    for (let month = 1; month <= last; month++) {
      const later = options.filter(o => o.min > member.points).map(o => quote(o, member.points + month * member.monthly)).filter(Boolean)
        .sort((a, b) => b.perPoint - a.perPoint)[0];
      if (later && (!now || later.perPoint >= RULES.worthWaiting * now.perPoint)) return { month, quote: later };
    }
    return null;
  }

  function checkMember(m) {
    for (const [key, label] of [["points", "Points balance"], ["expiring", "Points expiring"], ["monthly", "Points earned a month"]])
      if (!Number.isInteger(m[key]) || m[key] < 0 || m[key] > 10000000) return label + " must be a whole number from 0 to 1,00,00,000.";
    if (m.expiring > m.points) return "Points expiring cannot be more than the balance.";
    if (m.expiring > 0 && (!Number.isInteger(m.expiresIn) || m.expiresIn < 1 || m.expiresIn > 36)) return "Months until expiry must be from 1 to 36.";
    return "";
  }

  // Points that expire first are spent first.
  function redeem(member, q) {
    if (q.used > member.points) throw new Error("Not enough points.");
    return { ...member, points: member.points - q.used, expiring: Math.max(0, member.expiring - q.used) };
  }

  root.Rewards = { CATALOGUE, RULES, quote, rank, locked, waitFor, checkMember, redeem };
})(typeof window === "undefined" ? globalThis : window);
