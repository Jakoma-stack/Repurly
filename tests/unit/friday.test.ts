import assert from 'node:assert/strict';
import test from 'node:test';
import { quarterWeek, review, weeks } from '../../src/lib/marketing/friday';

test('UK dates cover exactly the quarter', () => {
  assert.equal(weeks.length,13);
  for (let i=0;i<90;i++) assert.equal(quarterWeek(new Date(Date.UTC(2027,0,1+i)).toISOString().slice(0,10)),Math.floor(i/7));
  for (const day of ['2026-12-31','2027-04-01','2027-02-30']) assert.equal(quarterWeek(day),null);
});
test('missing is distinct from zero', () => {
  assert.match(review([]),/Interviews = unknown/);
  assert.match(review(['0']),/Interviews = 0/);
});
test('reject impossible inputs', () => {
  for (const r of [['-1'],['1.5'],['2','3'],['','','','1','2']]) assert.match(review(r),/Check counts/);
});
test('gates and retention checks', () => {
  assert.match(review(['10','4','3']),/Narrow/);
  assert.match(review(['10','5','3','9','3']),/incomplete/);
  const result = review(['10','5','3','10','3','2','51','2','1','2','1']);
  for (const term of ['£25.50','permissions','second close','unpaid renewals']) assert.ok(result.includes(term));
});
