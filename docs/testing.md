# Testing

The automated unit test suite this group added from Engineering Software
Products ch. 9, and the continuous integration that runs it.

## Units Tested

**`accuracyFor(counts)` (https://github.com/CSCI-40500-77100-Fall-2026/se-project-group-3/blob/75b509af039d2dc39d8a3315d20b209f925c4eff/client/src/components/Game.jsx)
Converts a tally of judged notes (`{ perfect, great, good, missed }`) into an accuracy percentage from 0 to 100. Each tier is weighted (perfect 1, great 0.7, good 0.4, missed 0), summed, and divided by the number of notes judged. The current behavior returns 100 when nothing has been judged yet.

**`gradeFor(accuracy)`(https://github.com/CSCI-40500-77100-Fall-2026/se-project-group-3/blob/75b509af039d2dc39d8a3315d20b209f925c4eff/client/src/components/Game.jsx)
Maps an accuracy percentage to a letter grade: SS (≥100), S (≥95), A (≥90), B (≥80), C (≥70), D (below 70).

## Test Design

### `accuracyFor`

| Partition | Representative | Expected | Test |
|---|---|---|---|
| Nothing attempted | `{0,0,0,0}` | 100 | "returns 100% when no notes are attempted" |
| Only perfect | `{perfect:10}` | 100 | "returns 100% for all perfect hits" |
| Only great | `{great:1}` | 70 | "one great returns 70" |
| Only good | `{good:1}` | 40 | "one good returns 40" |
| Only missed | `{missed:10}` | 0 | "only missed notes" |
| Mixed hits, no misses | `{5,3,2,0}` | none | 79 | "returns correct percentage for mixed hits" |
| Mixed hits, with misses | `{4,3,2,1}` | none | 69 | "returns correct percentage with missed notes" |
| Near-perfect (one miss among many hits) | `{perfect:99, missed:1}` | none | 99 | "one miss among 99 perfects is 99, not 100" |
| Invalid: not an object | `null` | none | throws `TypeError` | "null counts throws TypeError" |
| Invalid: missing fields | `{perfect:1}` | none | returns 100 (documents current behavior) | "missing keys silently return 100" |


### `gradeFor`

| Partition | Representative | Edge values | Expected | Test |
|---|---|---|---|---|
| 100 | 100 | 100 | SS | "100 returns SS" |
| [95, 100) | 97 | 95, 99.99 | S | "97 returns S"; "95 returns S"; "99.99 returns S" |
| [90, 95) | 92 | 90, 94.99 | A | "92 returns A"; "90 returns A"; "94.99 returns A" |
| [80, 90) | 82 | 80, 89.99 | B | "82 returns B"; "80 returns B"; "89.99 returns B" |
| [70, 80) | 72 | 70, 79.99 | C | "72 returns C"; "70 returns C"; "79.99 returns C" |
| [0, 70) | 62 | 0, 69.99 | D | "62 returns D"; "0 returns D"; "69.99 returns D" |
| Invalid: out of range | -1, 101 | none | D, SS (documents current behavior) | "-1 returns D"; "101 returns SS" |
| Invalid: not a number | `NaN`, `undefined` | none | D (documents current behavior) | "NaN returns D"; "undefined returns D" |

## Tests

- [`accuracyFor` tests](https://github.com/CSCI-40500-77100-Fall-2026/se-project-group-3/blob/75b509af039d2dc39d8a3315d20b209f925c4eff/client/src/components/tests/accuracyFor.test.jsx)
- [`gradeFor` tests](https://github.com/CSCI-40500-77100-Fall-2026/se-project-group-3/blob/75b509af039d2dc39d8a3315d20b209f925c4eff/client/src/components/tests/gradeFor.test.jsx)
- Test runner config: [`vite.config.js`](https://github.com/CSCI-40500-77100-Fall-2026/se-project-group-3/blob/75b509af039d2dc39d8a3315d20b209f925c4eff/client/vite.config.js)
## Continuous Integration

<The URL of a CI run where every test passes, and the URL of a CI run that
failed because of a test you made fail on purpose on another branch.>
All tests pass: https://github.com/CSCI-40500-77100-Fall-2026/se-project-group-3/actions/runs/48471963699
Test fails on break-weights branch: https://github.com/CSCI-40500-77100-Fall-2026/se-project-group-3/actions/runs/48474505852

## How to Run the Tests

Requires Node.js 22 (the version used in CI) and npm.

From the repository root:

```
# Client tests (Vitest)
cd client
npm ci
npm test

# Server tests (Node test runner)
cd ../server
npm ci
node --test "tests/**/*.test.js"
```

