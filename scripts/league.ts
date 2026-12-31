import type { LeagueDefinition } from './league-types'

/**
 * THE LEAGUE — who is in it, and every pick they have sent.
 *
 * This is the file that changes each week. The family texts their picks to
 * Maya, the commissioner; each one is recorded here, then
 * `npm run fixtures:generate` rebuilds the season the site loads
 * (src/data/demo/fixtures/demo-season.json).
 *
 * Recording a pick:
 *   - Add it under the player and the week: `7: ['KC', '2026-10-21T23:14:00.000Z']`
 *     — the team's abbreviation, and when the text arrived, in UTC.
 *   - The team must have a game that week; the generator refuses one that does
 *     not, and src/data/demo/fixtures.test.ts refuses a team the player has
 *     already used, or a pick that arrived after the week locked.
 *   - A pick that arrives after the lock is not recorded: by then the early
 *     result may be known. Write `7: null` so the miss is on the record.
 *
 * Adding a person: one line in `people`. The id is their name in lower-case
 * kebab (`aunt-linda`), and it never changes once they have a pick. A photo in
 * photos/ named after them, then `npm run headshots:import`, gives them a face.
 *
 * Nothing here is invented: a person or a pick appears only once the
 * commissioner has supplied it.
 */
export const LEAGUE: LeagueDefinition = {
  name: 'Family NFL Survivor League',
  tagline: 'One pick. Two lives. No mercy for family.',
  createdAt: '2026-10-19T15:00:00.000Z',
  lives: 2,
  // The league starts in the middle of the NFL season: weeks 1–6 never count.
  startWeek: 7,
  seasonNotes:
    'Real roster, picks as texted to the commissioner, and the real NFL schedule. ' +
    'Results come from the live score feed; the commissioner can always enter or correct one by hand.',
  people: [
    // Commissioner: runs the league, writes the notes, and plays.
    { id: 'maya-israel', name: 'Maya Israel', role: 'commissioner' },
    { id: 'eden-katz', name: 'Eden Katz', role: 'player' },
    { id: 'steve-harkov', name: 'Steve Harkov', role: 'player' },
    { id: 'michele-harkov', name: 'Michele Harkov', role: 'player' },
    { id: 'jordan-harkov', name: 'Jordan Harkov', role: 'player' },
    { id: 'aaron-harkov', name: 'Aaron Harkov', role: 'player' },
    { id: 'eli-harkov', name: 'Eli Harkov', role: 'player' },
    { id: 'eyal-israel', name: 'Eyal Israel', role: 'player' },
    { id: 'orit-israel', name: 'Orit Israel', role: 'player' },
    { id: 'karin-israel', name: 'Karin Israel', role: 'player' },
    { id: 'robin-herman', name: 'Robin Herman', role: 'player' },
    { id: 'tzvi-herman', name: 'Tzvi Herman', role: 'player' },
  ],
  picks: {
    'karin-israel': { 7: ['MIN', '2026-10-21T01:50:00.000Z'], 8: ['NE', '2026-10-28T22:15:00.000Z'], 9: ['LAR', '2026-11-05T14:21:00.000Z'], 10: ['JAX', '2026-11-12T15:22:00.000Z'], 11: ['BUF', '2026-11-19T16:29:00.000Z'], 12: ['HOU', '2026-11-23T23:46:00.000Z'], 13: ['DEN', '2026-12-02T08:21:00.000Z'], 14: ['CHI', '2026-12-09T13:54:00.000Z'], 15: ['GB', '2026-12-17T18:18:00.000Z'], 16: ['CIN', '2026-12-21T21:55:00.000Z'], 17: ['SF', '2026-12-31T01:49:00.000Z'] },
    'maya-israel': { 7: ['HOU', '2026-10-21T03:26:00.000Z'], 8: ['CIN', '2026-10-28T12:46:00.000Z'], 9: ['KC', '2026-11-04T23:44:00.000Z'], 10: ['JAX', '2026-11-11T18:07:00.000Z'], 11: ['DEN', '2026-11-17T04:07:00.000Z'], 12: ['DAL', '2026-11-23T23:46:00.000Z'] },
    'steve-harkov': { 7: ['PIT', '2026-10-21T16:47:00.000Z'], 8: ['CIN', '2026-10-28T12:46:00.000Z'], 9: ['SF', '2026-11-05T15:26:00.000Z'], 10: ['BUF', '2026-11-11T18:07:00.000Z'], 11: ['KC', '2026-11-19T20:57:00.000Z'], 12: ['JAX', '2026-11-25T00:47:00.000Z'], 13: ['DEN', '2026-12-02T08:21:00.000Z'], 14: ['DET', '2026-12-10T17:30:00.000Z'], 15: ['SEA', '2026-12-15T18:50:00.000Z'], 16: ['MIN', '2026-12-22T14:08:00.000Z'], 17: ['CHI', '2026-12-30T13:43:00.000Z'] },
    'eyal-israel': { 7: ['CAR', '2026-10-21T18:07:00.000Z'], 8: ['JAX', '2026-10-29T17:30:00.000Z'], 9: ['DET', '2026-11-05T16:46:00.000Z'], 10: ['LAR', '2026-11-12T15:22:00.000Z'], 11: ['CHI', '2026-11-19T20:43:00.000Z'], 12: ['CIN', '2026-11-24T23:45:00.000Z'], 13: ['DEN', '2026-12-05T02:57:00.000Z'], 14: ['CLE', '2026-12-10T17:30:00.000Z'], 15: ['GB', '2026-12-17T23:37:00.000Z'], 16: ['MIN', '2026-12-24T21:40:00.000Z'] },
    'aaron-harkov': { 7: ['NYJ', '2026-10-22T19:07:00.000Z'], 8: ['BUF', '2026-10-29T18:35:00.000Z'], 9: ['LAR', '2026-11-05T17:34:00.000Z'], 10: ['CIN', '2026-11-12T18:36:00.000Z'], 11: ['DEN', '2026-11-19T20:47:00.000Z'], 12: ['HOU', '2026-11-25T14:53:00.000Z'], 13: ['CHI', '2026-12-05T02:57:00.000Z'], 14: ['CAR', '2026-12-10T20:07:00.000Z'], 15: ['WAS', '2026-12-18T00:18:00.000Z'] },
    'robin-herman': { 7: ['CLE', '2026-10-22T19:48:00.000Z'], 8: ['CIN', '2026-10-28T22:15:00.000Z'], 9: ['JAX', '2026-11-05T17:15:00.000Z'], 10: ['LAR', '2026-11-12T17:34:00.000Z'], 11: ['BUF', '2026-11-19T16:29:00.000Z'], 12: ['DAL', '2026-11-25T14:53:00.000Z'], 13: ['DEN', '2026-12-05T02:57:00.000Z'], 14: ['CHI', '2026-12-10T17:30:00.000Z'], 15: ['GB', '2026-12-15T16:30:00.000Z'], 16: ['DET', '2026-12-24T22:52:00.000Z'], 17: ['SF', '2026-12-31T02:22:00.000Z'] },
    'tzvi-herman': { 7: ['DEN', '2026-10-22T20:39:00.000Z'], 8: ['CIN', '2026-10-29T14:41:00.000Z'], 9: ['DAL', '2026-11-05T17:15:00.000Z'], 10: ['NYG', '2026-11-12T18:36:00.000Z'], 11: ['PIT', '2026-11-19T20:47:00.000Z'] },
    'michele-harkov': { 7: ['PIT', '2026-10-22T21:00:00.000Z'], 8: ['CIN', '2026-10-29T18:35:00.000Z'], 9: ['SF', '2026-11-05T16:46:00.000Z'], 10: ['BUF', '2026-11-12T21:36:00.000Z'], 11: ['DEN', '2026-11-19T20:57:00.000Z'], 12: ['JAX', '2026-11-24T23:45:00.000Z'], 13: ['TB', '2026-12-02T08:21:00.000Z'], 14: ['CHI', '2026-12-07T16:51:00.000Z'], 15: ['GB', '2026-12-15T15:12:00.000Z'], 16: ['MIN', '2026-12-22T15:07:00.000Z'], 17: ['KC', '2026-12-30T01:03:00.000Z'] },
    'orit-israel': { 7: ['NE', '2026-10-22T21:54:00.000Z'], 8: ['CIN', '2026-10-29T23:16:00.000Z'], 9: ['DEN', '2026-11-05T23:03:00.000Z'], 10: ['JAX', '2026-11-12T17:31:00.000Z'], 11: ['KC', '2026-11-19T21:22:00.000Z'], 12: ['NYG', '2026-11-25T14:53:00.000Z'], 13: ['GB', '2026-12-05T02:57:00.000Z'], 14: ['CHI', '2026-12-10T17:30:00.000Z'], 15: ['SEA', '2026-12-18T00:15:00.000Z'], 16: ['DET', '2026-12-25T01:04:00.000Z'], 17: ['BUF', '2026-12-31T01:33:00.000Z'] },
    'eli-harkov': { 7: ['PIT', '2026-10-22T22:59:00.000Z'], 8: ['GB', '2026-10-29T22:13:00.000Z'], 9: ['SF', '2026-11-05T16:51:00.000Z'], 10: ['BUF', '2026-11-12T20:09:00.000Z'], 11: ['CAR', '2026-11-19T20:57:00.000Z'], 12: ['DEN', '2026-11-25T00:47:00.000Z'], 13: ['DET', '2026-12-05T02:57:00.000Z'], 14: ['MIN', '2026-12-10T22:43:00.000Z'], 15: ['JAX', '2026-12-15T19:30:00.000Z'], 16: ['NE', '2026-12-23T19:41:00.000Z'] },
    'jordan-harkov': { 7: ['PIT', '2026-10-22T22:59:00.000Z'], 8: ['CIN', '2026-10-29T14:37:00.000Z'], 9: ['SF', '2026-11-05T17:30:00.000Z'], 10: ['BUF', '2026-11-12T20:09:00.000Z'], 11: ['DEN', '2026-11-19T20:57:00.000Z'], 12: ['NYJ', '2026-11-25T00:57:00.000Z'], 13: ['CHI', '2026-12-05T02:57:00.000Z'], 14: ['JAX', '2026-12-10T20:07:00.000Z'], 15: ['GB', '2026-12-15T20:34:00.000Z'], 16: ['NE', '2026-12-23T19:50:00.000Z'], 17: ['MIN', '2026-12-30T06:14:00.000Z'] },
    'eden-katz': { 7: ['SF', '2026-10-22T23:02:00.000Z'], 8: ['DAL', '2026-10-29T17:30:00.000Z'] },
  },
  pickSource: () => 'commissioner',
  useHeadshots: true,
  seed: 20261022,
}
