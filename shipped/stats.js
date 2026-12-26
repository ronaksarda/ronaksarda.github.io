// Pure maths for the year. Every number on the page comes from here, so it can be tested without a browser.
const weekday = (d) => new Date(d + 'T00:00:00Z').getUTCDay();

// days: [{ date: 'YYYY-MM-DD', count }] in order, one per day, today is the last one allowed
function yearStats(days, today) {
  days = days.filter((d) => d.date <= today);
  const active = days.filter((d) => d.count > 0);
  const byWeekday = Array(7).fill(0), byMonth = Array(12).fill(0);
  let run = 0, best = { len: 0, end: -1 }, top = null;
  days.forEach((d, i) => {
    if (!d.count) { run = 0; return; }
    run++;
    if (run > best.len) best = { len: run, end: i };
    byWeekday[weekday(d.date)]++;
    byMonth[+d.date.slice(5, 7) - 1]++;
    if (!top || d.count > top.count) top = d;
  });
  const total = active.reduce((n, d) => n + d.count, 0);
  const max = (a) => a.indexOf(Math.max(...a));
  return {
    days, total, active: active.length, byWeekday, byMonth, top,
    streak: { len: best.len, from: best.end - best.len + 1, to: best.end },
    weekday: max(byWeekday), month: max(byMonth),
    weekend: active.length ? (byWeekday[0] + byWeekday[6]) / active.length : 0,
  };
}

// First rule that fits wins. The reason is shown to the reader, so nobody has to trust the label.
function builderType(s, newRepos) {
  const pct = Math.round((s.active / s.days.length) * 100);
  if (s.streak.len >= 30) return ['The metronome', `You kept going for ${s.streak.len} days without a gap.`];
  if (s.weekend >= 0.36) return ['The weekend builder', `${Math.round(s.weekend * 100)}% of your active days were Saturdays and Sundays.`];
  if (newRepos >= 20) return ['The starter', `You opened ${newRepos} new repos. Finishing them is next year's problem.`];
  if (pct < 40 && s.total / Math.max(s.active, 1) >= 5) return ['The sprinter', `You were active on ${pct}% of days, and made each one count.`];
  if (pct >= 60) return ['The regular', `You showed up on ${pct}% of days.`];
  return ['The slow burner', `${s.active} active days, spread across the year at your own pace.`];
}

function codeforcesSolved(subs, year) {
  return new Set(subs.filter((s) => s.verdict === 'OK' && new Date(s.creationTimeSeconds * 1000).getUTCFullYear() === year)
    .map((s) => s.problem.contestId + s.problem.index + s.problem.name)).size;
}

if (typeof module !== 'undefined') module.exports = { yearStats, builderType, codeforcesSolved };
