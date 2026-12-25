# Company Search

Search 600 made-up companies by current name, old name or company number.

## Run
    npm install
    npm run dev     # http://localhost:5173
    npm test

## How search works
1. `normalize.js` cleans the text.
2. `aliases.js` expands short forms (pvt, ltd, chem).
3. `fuzzy.js` allows typos: none up to 3 letters, 1 up to 7, then 2.
4. `rank.js` scores names. Private/Limited affect order only; "India" is a hint.
5. `search.js` handles numbers, old names and sorting.

## UI requirements (stage 3)
- Full current and old name, never cut off
- Company number with a copy button
- State and status badges; status colour plus text label
- Incorporation date; paid-up capital in lakh/crore (full value on hover)
- State and status filters, clear button, result count
- "Copy details" for one company; CSV download for the full list
- Compare two companies, showing only the fields that differ
- Search rating (saved in the browser only)
- Clear no-result and error messages with a next step
- Palette close to filesure.in, own branding, "demo data" label
