/* EDZ Barber — weekly booking REQUEST times, UK local time (Europe/London).
   Each time is an appointment START time (one-hour slots).
   Mon, Tue, Wed, Fri, Sun: 16:00–19:00. Thu and Sat: 10:00–17:00.
   Requests need manual confirmation; this is not live availability.
   To close a date, add it to closedDates, e.g. ['2026-12-25'].
   To block a taken time: blockedTimes: {'2026-12-01': ['16:00']}.
   Weekday keys: 0=Sunday, 1=Monday, ... 6=Saturday.
*/
const EDZ_BOOKING_SCHEDULE = {
  weeklyTimes: {
    0: ['10:00', '11:00', '12:00', '13:00'],
    1: ['10:00', '11:00', '12:00', '13:00'],
    2: ['10:00', '11:00', '12:00', '13:00'],
    3: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
    4: ['10:00', '11:00', '12:00', '13:00',],
    5: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
    6: ['10:00', '11:00', '12:00', '13:00',]
  },
  closedDates: [],
  blockedTimes: {
    '2026-12-01': ['17:00', '18:00', '19:00'
    ], '2026-12-03': ['10:00', '11:00', '15:00', '16:00'
    ], '2026-12-05': ['10:00',
    ]
  },
  minimumLeadMinutes: 60,
  maxDaysAhead: 30
};
// Single schedule shared by browser and server.
if (typeof module !== "undefined" && module.exports) module.exports = EDZ_BOOKING_SCHEDULE;
if (typeof window !== "undefined") window.EDZ_BOOKING_SCHEDULE = EDZ_BOOKING_SCHEDULE;
