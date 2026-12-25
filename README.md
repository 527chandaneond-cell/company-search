# Company Search

Finds the right company in a list of 600 made-up companies, even when the name is
misspelt, half typed, shortened, or an old name. Search by CIN works too.

Built with React, Tailwind CSS and Vite. There is no backend: the CSV is loaded and
searched in the browser.

## Run
Needs Node 22.12 or newer.

    npm install
    npm run dev      # http://localhost:5173
    npm test
    npm run build    # output in dist/

## Features
- Search by current name, former name or CIN (full or partial), with typo tolerance
- State and status filters, sorting, and a notice when filters hide matches
- Compare two companies, showing only the fields that differ
- Copy one company's details as text; download the full list as CSV
- "No result" screen with the nearest search to try
- Search rating, saved only in the visitor's browser (nothing is sent anywhere)

## How search works
| File | Job |
|---|---|
| `src/search/normalize.js` | Cleans the text |
| `src/search/aliases.js` | Expands short forms (pvt, ltd, chem) |
| `src/search/fuzzy.js` | Typos: none up to 3 letters, 1 up to 7, then 2 |
| `src/search/rank.js` | Scores names. Private/Limited affect order; "India" is a hint |
| `src/search/search.js` | CIN search, old names, sorting |
| `src/search/suggest.js` | Nearest search when nothing matches |

## Limits
- Only the first 100 characters of a search are used.
- Text searches need 4 characters, except "pvt" and "ltd".
