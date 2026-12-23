# Source for the thirty-day album

This directory is the source. Everything at the repository root is generated from it.
Do not hand-edit the generated pages: thirty day pages drift apart the moment one is
edited by hand.

## Run it

```
cd src
node build.mjs      # writes out/
node flatten.mjs    # writes flat/ with the filenames the site actually serves
```

`flat/` then holds exactly the 35 files that belong at the repository root:

```
index.html              the album: goal, set, route, applications, roles, coach
day-01.html … day-30.html   one page per day, six block cards each
private-9f3c.html       the progress sheet (unlisted - see the warning below)
album.css album.js fonts.css
```

Copy those to the root and commit. GitHub Pages serves `main` / root.

## Inputs

- `days.json` - all thirty day specs: date, name, project, the six blocks, the wrap.
  This is the content source. Nothing on a page is invented outside it.
- `resources.json` - one entry per day and block, keyed by day number then block name.
  An entry with a `url` renders as title, author, kind and why. An entry without one
  renders as "picked at standup". Never fill an empty slot with a plausible link.
- `icons.mjs` - the engraved plates, exported as `ART` and `seal`.
- `album.css`, `album.js`, `fonts.css` - read from `src/assets/` if present, otherwise
  from the repository root, where the served copies live. `album.js` is the progress
  layer: it reads `localStorage` key `goodday30.v1` (`{days:{n:"YYYY-MM-DD"},apps:{date:n}}`)
  and fills every surface that carries a `data-day`, `data-cell`, `data-plate`,
  `data-chip`, `data-pin`, `data-slot` or `id="apphist"` hook.

## Two things that cost time, so they are written down

**The GitHub web upload is not reliable here.** It renames any filename it has already
seen in this account ("day-02 (2).html", "album (5).css"), and its commit can report
success while dropping a file - that is how day-02 went missing once. The reliable route
is the file editor: open the file, paste its contents, commit. Verify afterwards by
reading the file back from `raw.githubusercontent.com` and comparing its size; do not
trust the commit message.

**The private page is unlisted, not access-controlled.** `private-9f3c.html` is public to
anyone who has the URL: `noindex` only keeps it out of search engines. It must never
carry anything personal, and neither may the repository - no names, no contact details,
no application history beyond the counts the page shows. The learner is unnamed on
purpose.

## Names that are already taken

The upload route burns a filename the first time it is used, so the served names above
are fixed: `index.html`, `day-NN.html`, `private-9f3c.html`, `album.css`, `album.js`,
`fonts.css`. `flatten.mjs` renames from the build's internal layout (`out/day/01.html`,
`out/index.html`, `out/private-9f3c.html`) to those names, and injects the progress
script into every day page. If a rebuild ever has to go up through the web upload rather
than the editor, the rename map at the top of `flatten.mjs` is the one place to change.

## The slip rule

A day is only behind relative to the learner's own first day. `album.js` takes the
earliest date in `goodday30.v1` as the start, counts the days elapsed from it, and slips
the first unearned day whose position in the plan is already behind that count. The dates
in `days.json` are printed on the day cards because they are useful once someone is
going, but they never decide what is late: a visitor with nothing earned sees no slipped
card at all, and someone who starts in March gets the same first day as someone who
starts in December.
