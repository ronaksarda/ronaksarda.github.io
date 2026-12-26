// node shipped/stats.test.js
const assert = require('assert');
const { yearStats, builderType, codeforcesSolved } = require('./stats.js');
const mk = (counts) => counts.map((count, i) => ({ date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), count }));

// 1 Jan 2026 is a Thursday
const s = yearStats(mk([1, 2, 0, 5, 1, 1, 0, 9]), '2026-01-07');
assert.deepStrictEqual([s.total, s.active, s.days.length], [10, 5, 7]); // 8 Jan is in the future: ignored
assert.deepStrictEqual(s.streak, { len: 3, from: 3, to: 5 });
assert.strictEqual(s.top.date, '2026-01-04');
assert.strictEqual(s.byWeekday[4], 1);
assert.strictEqual(s.month, 0);

const none = yearStats(mk([0, 0]), '2026-12-31');
assert.deepStrictEqual([none.total, none.streak.len, none.top, none.weekend], [0, 0, null, 0]);
assert.ok(builderType(none, 0)[0]);
assert.strictEqual(builderType(yearStats(mk(Array(30).fill(1)), '2026-12-31'), 0)[0], 'The metronome');

const sub = (index, verdict, y) => ({ verdict, creationTimeSeconds: Date.UTC(y, 5) / 1000, problem: { contestId: 1, index, name: index } });
assert.strictEqual(codeforcesSolved([sub('A', 'OK', 2026), sub('A', 'OK', 2026), sub('B', 'WRONG_ANSWER', 2026), sub('C', 'OK', 2025)], 2026), 1);
console.log('ok');
