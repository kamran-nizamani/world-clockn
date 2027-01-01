import test from 'node:test';
import assert from 'node:assert/strict';
import {browserDaySlots,citySlot,slotContains,previewOffset,HOUR} from '../src/lib/meeting-time.mjs';

test('calendar rollover is signed by full date, not day-of-month',()=>{
  process.env.TZ='UTC';
  const now=new Date('2026-12-31T12:00:00Z'), slots=browserDaySlots(now);
  assert.equal(citySlot(slots[23],'Asia/Tokyo',now).dayOffset,'+1d');
  const jan=new Date('2027-01-01T13:00:00Z');
  assert.equal(citySlot(browserDaySlots(jan)[0],'America/New_York',jan).dayOffset,'-1d');
  assert.equal(citySlot(browserDaySlots(jan)[0],'Asia/Karachi',jan).formattedTime,'05:00');
  assert.equal(citySlot(browserDaySlots(jan)[0],'Asia/Kathmandu',jan).formattedTime,'05:45');
});

test('spring forward skips the absent hour',()=>{
  process.env.TZ='America/New_York';
  const now=new Date('2026-03-08T12:00:00Z'), slots=browserDaySlots(now);
  assert.equal(slots.length,23);
  assert.equal(slots.some(s=>s.label==='02:00'),false);
  assert.equal(slots[2].label,'03:00');
  assert.equal(slots[2].start-slots[1].start,HOUR);
});

test('fall back retains both repeated local hours as distinct instants',()=>{
  process.env.TZ='America/New_York';
  const now=new Date('2026-11-01T12:00:00Z'), slots=browserDaySlots(now);
  assert.equal(slots.length,25);
  const repeated=slots.filter(s=>s.label==='01:00');
  assert.equal(repeated.length,2);
  assert.notEqual(repeated[0].offset,repeated[1].offset);
  assert.equal(repeated[1].start-repeated[0].start,HOUR);
  assert.equal(slots.filter(s=>slotContains(s,repeated[1].start+500)).length,1);
  assert.equal(slotContains(repeated[0],repeated[1].start),false);
});

test('fractional DST day keeps the final partial slot inside the day',()=>{
  process.env.TZ='Australia/Lord_Howe';
  const slots=browserDaySlots(new Date('2026-10-04T01:00:00Z'));
  const last=slots.at(-1);
  assert.equal(last.end-last.start,30*60000);
  assert.equal(last.label,'23:30');
  assert.equal(slotContains(last,last.end),false);
});

test('preview offset uses click time and refuses outside the 24h dial',()=>{
  process.env.TZ='America/New_York';
  const now=new Date('2026-11-02T04:59:00Z'), slots=browserDaySlots(now);
  assert.equal(previewOffset(slots[0],now),null);
  const selected=slots.at(-1);
  assert.equal(previewOffset(selected,now),selected.start-now.getTime());
  assert.equal(previewOffset(selected,new Date(now.getTime()-60000)),selected.start-now.getTime()+60000);
});
