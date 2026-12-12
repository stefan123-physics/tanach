import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import {
    formatCalendarTime,
    formatTimeZoneLabel,
    getLocationTimeZone,
    setCalendarLocation,
} from '../public/js/calendar-location.js';
import { getTimes } from '../public/js/hebcal-service.js';

// 12 Dec 2026, 12:00 UTC
const NOON_UTC = new Date(Date.UTC(2026, 11, 12, 12, 0));

describe('times follow the selected location, not the runtime zone', () => {
    test('one instant reads differently in each zone', () => {
        assert.equal(formatCalendarTime(NOON_UTC, 'America/New_York', 'en-GB'), '07:00');
        assert.equal(formatCalendarTime(NOON_UTC, 'Europe/Amsterdam', 'en-GB'), '13:00');
        assert.equal(formatCalendarTime(NOON_UTC, 'Asia/Jerusalem', 'en-GB'), '14:00');
    });

    test('without a zone it falls back to the runtime zone', () => {
        const local = NOON_UTC.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
        assert.equal(formatCalendarTime(NOON_UTC, null, 'en-GB'), local);
        assert.equal(formatCalendarTime(NOON_UTC, 'Not/AZone', 'en-GB'), local);
    });

    test('the zone label names the zone', () => {
        assert.equal(formatTimeZoneLabel(NOON_UTC, 'America/New_York', 'en-US'), 'EST (America/New_York)');
        assert.match(formatTimeZoneLabel(NOON_UTC, 'Europe/Amsterdam', 'nl-NL'), /^CET \(Europe\/Amsterdam\)$/);
        assert.match(formatTimeZoneLabel(NOON_UTC, 'Asia/Jerusalem', 'en-US'), /\(Asia\/Jerusalem\)$/);
        assert.equal(formatTimeZoneLabel(NOON_UTC, null, 'en-US'), '');
    });

    for (const [id, zone, earliest, latest] of [
        ['new_york', 'America/New_York', '06:', '08:'],
        ['amsterdam', 'Europe/Amsterdam', '08:', '09:'],
        ['jerusalem', 'Asia/Jerusalem', '06:', '07:'],
    ]) {
        test(`${id}: sunrise is a local morning time and the zone is shown`, () => {
            setCalendarLocation(id);
            assert.equal(getLocationTimeZone(), zone);
            const times = getTimes(new Date(2026, 11, 12));
            const hour = times.sunrise.replace(/\D/g, '').slice(0, 2);
            assert.ok(hour >= earliest.slice(0, 2) && hour <= latest.slice(0, 2), `${id} sunrise ${times.sunrise}`);
            assert.ok(times.timeZone.endsWith(`(${zone})`), times.timeZone);
        });
    }
});
