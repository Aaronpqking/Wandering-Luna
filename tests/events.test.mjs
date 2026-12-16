import assert from 'node:assert/strict';
import test from 'node:test';
import { eventBookingUrl, upcomingEvents } from '../lib/events.ts';

test('event links expire at each Puerto Rico start time, independent of device timezone', () => {
  assert.equal(upcomingEvents(Date.parse('2026-12-20T19:59:59Z')).length, 2);
  assert.deepEqual(upcomingEvents(Date.parse('2026-12-20T20:00:00Z')).map(e => e.title), ['Yoga & Paddle']);
  assert.equal(upcomingEvents(Date.parse('2027-01-17T13:00:00Z')).length, 0);
});

test('only the confirmed Acuity account exposes direct event links', () => {
  const base = 'https://app.acuityscheduling.com/schedule.php?owner=40415346';
  assert.equal(eventBookingUrl(base, '101291242'), base + '&appointmentType=101291242');
  assert.equal(eventBookingUrl(null, '101291242'), null);
  assert.equal(eventBookingUrl(base.replace('40415346', '123'), '101291242'), null);
  assert.equal(eventBookingUrl(base, '1&coupon=invalid'), null);
});
