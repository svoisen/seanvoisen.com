---
title: Ledger lists (G3a) and year-grouped archives - Plan
type: feat
date: 2026-12-18
topic: ledger-lists-g3a
status: U1–U5 and U7 built on feat/ledger-lists-g3a; U6 (bookshelf) not started
execution: code
---

# Ledger lists (G3a) and year-grouped archives - Plan

## Goal

Build the monochrome "G3a" direction from Figma (file
`cJ4sPLDuJI6T0Akf3p2j4M`, page "G3 — Ledger on the wide frame"). It borrows
moonpointing.org's ledger lists and keeps this site's frame, type and color:

- **Dates lead.** In every list, the fact (date, year or organization) moves
  out of the right-hand margin into a narrow column at the start of the main
  column, right-aligned against the title. The margin column stays empty on
  list rows. It is kept for margin notes on posts.
- **Section bars carry their way on.** The label sits on the left and the
  way-on link ("All writing →") on the right. A solid rule runs *under* the
  bar across the full frame (1020px at the wide end). It replaces the
  hairline above the bar and the `listMore` line at the foot of each list.
- **Hairlines between rows.** Each row is separated by a `--border-color`
  rule that spans the full frame. There is no rule after the last row.
- **Archives are grouped by year.** `/writing/`, `/thinking/` and topic
  pages show one section per year, newest first. Each section's bar has the
  year on the left and the year's post count ("9 posts") on the right.
  Dates inside a year drop the year ("Nov 9").
- **List pages get a real page heading.** A large title and the page's
  one-line description replace the small-caps section bar that heads list
  pages today. This applies to every `listPage`.

Decided (2026-12-18):

- Restyle now, merge later. Writing and Thinking stay separate in this
  work. The home page keeps a Thinking section, and `/thinking/` gets its
  own year archive. The merge follows on its own branch, using
  `docs/plans/2026-11-22-1200-refactor-merge-thinking-into-writing-plan.md`,
  which then only has to delete one section and one archive.
- The new page heading goes on all list pages: Writing, Thinking, Making,
  Topics, a topic page, Bookshelf and Directory.
- No word counts or reading times anywhere in the lists.
- Monochrome. The color and type exploration (Figma page "H — Warmth") was
  rejected. IBM Plex Sans and the grey scale stay.
- Masthead, hero, footer and the post page are unchanged.

Out of scope: the Thinking → Writing merge, the post header, and motion (the
cascade stays as it is; see the check in U7).

## Reference values (from the Figma frames)

Desktop values are at the 1440px frame, the wide end of the fluid scale.
Phone values are at 393px. Map each to the nearest existing token. Add a
token only where noted.

| Element | Desktop (G3a, 39:3 / 39:346) | Phone (43:2 / 43:186) | Token |
|---|---|---|---|
| Section bar label | 14.5 SemiBold, caps, tracking 0.112em, `#666` | 13 | `--font-size--2`, weight 600, `--deemphasized-color` |
| Bar way on / count | 14.5 SemiBold, caps, tracking 0.08em, `#707070` | 13 | `--font-size--2`, `--date-color` (new, below) |
| Bar rule | 1px `#111`, under the label, 9px below text | same | `--foreground-color`, `--space-2xs` |
| Row padding | 13 top and bottom | 12 | `--space-xs` (12→14) |
| Row rule | 1px `#e4e4e4`, between rows only | same | `--border-color` |
| Date column, home | 104px, right-aligned | 65px | `--ledger-fact` (new), see U2 |
| Date column, archive | 72px ("Nov 9") | 47px | `--ledger-fact` on the year lists |
| Date ↔ title gap | 26px | 14px | `--space-l` / `--space-xs`; check against the mock |
| Date | 16.5 Regular, sentence case, `#707070` | 14.5 | `--font-size--1` (desktop), `--font-size--2` (phone) |
| Title | 19 Regular, line 28 | 17, line 25 | unchanged (`--font-size-0`, 1.32) |
| Summary | 16.5, `#666` | 15 | unchanged |
| Project thumb | 120×80, beside title | 72×48, beside title | see U4 |
| Space between home sections | 72 | 56 | `--space-3xl` (unchanged) |
| List page H1 | 44.9 SemiBold, tracking −1%, line 52 | 30.6 | `.page-title` (`--font-size-4`); see U5 |
| List page description | 19, `#666` | 17 | `.list-intro` (unchanged) |
| H1 block → first year | 56 | 40 | `--space-2xl` |
| Between year sections | 72 | 56 | `--space-3xl` |

**Date color.** Today's `--faint-color` (`#8F8F8F`) gives about 3.3:1 on
white, which fails AA for text this small. The mocks use `#707070` (about
4.95:1). Add `--grey-500: #707070` to the palette and a semantic
`--date-color: light-dark(var(--grey-500), var(--grey-400))`. Don't
repoint `--faint-color`: link underlines and input borders use it, and they
should stay light.

**Dates move to sentence case.** The mocks set dates as "Nov 2026", not
tracked caps. Drop `text-transform: uppercase` and the tracking from list
dates. Post and page metadata (`.facts`) keep their caps. This undoes part
of the 2026-11 "dates read the same everywhere" rule on purpose, so rewrite
the comment that states it (`global.css`, `.margin-list__fact--date`) and
the one in `filters/dates.js`.

## Files touched

- `src/_config/filters/dates.js`, `src/_config/filters/collections.js`,
  `src/_config/filters.js`, `eleventy.config.js`: new `monthDay` and
  `groupByYear` filters.
- `src/_includes/macros/section-bar.njk`: `sectionBar` gains a way-on or
  count slot. `listMore` is retired.
- `src/_includes/macros/margin-list.njk`: `postRow` takes a date format.
  The row comments are rewritten.
- `src/_includes/macros/postlist.njk`: new `postArchive` (year-grouped).
  `postList` is kept only if something still needs a flat list.
- `src/_includes/macros/work-list.njk`: comment only, if quiet-fact behavior
  changes (U3).
- `src/_layouts/page.njk`: list-page header.
- `src/pages/home.njk`, `writing.njk`, `thinking.njk`, `topic.njk`,
  `making.njk`: new macro calls.
- `src/_includes/css/global.css`: tokens, section bar, margin list, list-page
  header, phone block.
- `src/_includes/css/making.css`: project rows, desktop and phone.
- `src/_includes/css/home.css`: likely unchanged; check the section spacing.
- `src/_includes/css/bookshelf.css`: only if U6 is taken.
- `src/_includes/partials/cascade.njk`: check only (U7).

## Units

One branch, one commit per unit, each ending with a clean `npm run build`.
U1–U5 is the core. U6 is optional and needs a yes first.

### U1. Filters: `monthDay` and `groupByYear`

- `dates.js`: `monthDay(date)` returns `MMM d` in UTC ("Nov 9"), next to
  `monthYear`, with a one-line comment explaining where each is used. Keep
  sentence case (see above).
- `collections.js`: `groupByYear(items)` returns
  `[{ year, items }]`, newest year first, keeping each year's items in the
  order given. The year is the UTC year of `item.date`, the same zone the
  date filters use, so a post dated 1 January near midnight can't land in
  the wrong year.
- Register both in `filters.js` and `eleventy.config.js`.
- Check: build, then `{{ collections.writing | reverse | groupByYear | length }}`
  in a scratch template should equal the number of distinct years in
  `src/writing/` (2008 onward, with gaps).

### U2. Ledger rows (every margin list)

**CSS (`global.css`):**

- New token beside `--fact-column`:
  `--ledger-fact: 6.5rem` (104px, home and Making: "Nov 2026", "Madefire",
  "2016"). A `.margin-list--by-day` modifier sets it to `4.5rem` (72px) for
  the year lists. Measure the widest rendered fact at both ends of the
  fluid scale before settling either value.
- `--ledger-gap`: `--space-l` at the wide end. The mock has 26px. If
  `--space-l` (24→27) reads right, use it rather than a new value.
- `.margin-list__row`:
  - `grid-template-columns: var(--ledger-fact) minmax(0, 1fr) var(--margin-width)`,
    with the column gaps set so that `fact + gap + title` equals the main
    column. That is: track 2 is
    `minmax(0, calc(var(--measure) - var(--ledger-fact) - var(--ledger-gap)))`,
    then `var(--column-gap)` and the empty margin track. The row still spans
    the frame, so the hairline runs the full 1020px.
  - The fact goes in track 1, `text-align: right`. The title or entry goes
    in track 2, row 1. Keep the DOM order (entry, then fact) so screen
    readers hear the title first. Placement is CSS-only.
  - `padding-block: var(--space-xs)`. Drop the `margin-bottom` gaps between
    rows. Add `border-bottom: 1px solid var(--border-color)` on
    `:not(:last-child)`.
  - `align-items: baseline` stays, so the date sits on the title's first
    line.
- `.margin-list__fact` / `--date`: `font-size: var(--font-size--1)`,
  `color: var(--date-color)`. No caps or tracking (see above).
  `.margin-list__fact--strong` (organizations) also takes `--date-color`, so
  every fact in the column reads at one tier.
- The stretched-link layer (`.margin-list__title a::before`, `inset: 0`)
  now covers the full-width row, margin included. That's fine, and it
  matches the hairline, but check the hover area doesn't overlap the next
  row's padding.
- Rewrite the comment blocks above `.margin-list`, `.margin-list__row` and
  `.margin-list__fact--date` for the new placement. They describe the
  margin-column layout.

**Markup:** no change to `entryRow`. `postRow(item, dateFormat = "monthYear")`
switches between `monthYear` and `monthDay`. Nunjucks can't look up a filter
by name, so use an `if` on the parameter.

**Reading section:** its facts are empty. The column stays, so titles keep
the shared edge, as on phones today.

### U3. Section bar with its way on

**Macro (`section-bar.njk`):**

```njk
{% macro sectionBar(label, level = 2, more = null, aside = null, id = null) %}
<div class="section-bar">
    <h{{ level }} class="section-bar__label"{% if id %} id="{{ id }}"{% endif %}>{{ label }}</h{{ level }}>
    {%- if more %}
    <a class="section-bar__more" href="{{ more.href }}">{{ more.label }}{% if "//" not in more.href %}<span class="section-bar__arrow" aria-hidden="true">&rarr;</span>{% endif %}</a>
    {%- elif aside %}
    <span class="section-bar__aside">{{ aside }}</span>
    {%- endif %}
</div>
{% endmacro %}
```

- `more` is a link (home sections). `aside` is plain text (an archive
  year's count). The off-site test is the same one `listMore` uses today, so
  "LinkedIn" gets the global external-link icon and no arrow. Carry
  `listMore`'s comment about the two marks over to the new macro.
- Link text should still make sense out of context, since screen readers
  list links: "All writing", "All posts", "All projects", "Work history on
  LinkedIn". Check the visible caps labels against the mock ("LINKEDIN ↗").
  If the short label is kept, add the longer name as visually hidden text.
- Delete `listMore` once nothing calls it. `topic.njk`'s "All topics" moves
  into the page header (U5) or stays as a plain closing line. Decide in U5.

**CSS:**

- `.section-bar`: `display: flex; justify-content: space-between;
  align-items: baseline`. Drop `border-top` and `padding-top`. Add
  `border-bottom: 1px solid var(--foreground-color)`,
  `padding-bottom: var(--space-2xs)` and `margin-bottom: 0`. Rows now start
  right under the rule, and the first row's top padding gives the space.
- `.section-bar__label`: `font-weight: 600`. Size, tracking and color are
  unchanged.
- `.section-bar__more`, `.section-bar__aside`: `--font-size--2`, weight 600,
  caps, `letter-spacing: 0.08em`, `--date-color`, no underline. Hover and
  focus as `.list-more a` today (accent and underline). Move the
  `.list-more` rules here and delete the rest.
- Remove `.page > .section-bar:first-child`. List pages no longer open with
  a bar (U5).
- The global `section:not(:has(.section-bar))` rule still works: every home
  and archive section has a bar.
- **Work list repeated organizations.** Today they're hidden on desktop and
  shown on phones. The G3a phone mock (43:2) leaves them blank, like
  desktop. Follow the mock: drop the phone override of
  `.margin-list__fact--quiet`, and update `work-list.njk`'s comment. Confirm
  this on the rendered phone page. It reverses a 2026-11 decision.

**Home (`home.njk`):** each `listMore(...)` call becomes the bar's `more`.
Rewrite the page comment ("every fact … sits beside it in the margin
column"; "ends on its way on, as the list's last line"). Post counts stay at
6 essays and 4 Thinking posts until the merge.

### U4. Project rows

The mock (39:77) has the year in the date column, then the thumbnail
(120×80, 3:2) and title and summary beside it.

- `making.css` desktop: tracks become
  `var(--ledger-fact) | gap | thumb | --space-l | text | --column-gap | margin`.
  The year goes in track 1, right-aligned, with `align-self: start` plus the
  same cap-height drop the phone rule uses today. That way it meets the
  title's first line rather than the thumbnail's bottom, which the Figma
  build hit too. `--thumb-width: 7.5rem` (120px). Check it against the
  current `clamp(7rem, 12vw, 10.5rem)` on the Making index, where 120px may
  read small. If it does, keep the clamp there with a `.making` scope.
- Phone: the year goes in the fact column. The thumbnail is 72×48
  (`4.5rem`) beside the title in track 2, with the entry beside it and
  `--space-xs` between. The year no longer closes the entry. Rewrite the
  long phone comment and recompute the cap-height drop for the 17px title.

### U5. List-page header and year archives

**`page.njk`:**

```njk
{%- if listPage %}
<header class="list-header margin-grid">
    <h1 class="page-title">{{ title }}</h1>
    {%- if listIntro %}<p class="list-intro">{{ listIntro }}</p>{% endif %}
    {%- if listFacts %}<dl class="facts">…</dl>{% endif %}
</header>
```

- Reuse `.page-title` so list pages and prose pages share one heading
  style. Check its size against the mock (44.9 desktop, 30.6 phone):
  `--font-size-4` gives 44.9 → 27.2. If 27.2 on a phone reads too small
  next to the mock's 30.6, use `--font-size-5` on narrow screens only.
- `.list-header` spacing: title → description `--space-2xs`, header → first
  section `--space-2xl`. The facts in the margin (Bookshelf's total) keep
  their cap-height alignment, now against the H1. Recompute the offset in
  the `.list-header > .facts` rule (0.277em is an h2's cap top at 1.2; check
  `.page-title`'s leading).
- Rewrite page.njk's comment ("headed by a section bar …").
- Pages this reaches: Writing, Thinking, Making, Topics, each topic,
  Bookshelf, Directory. Check each one renders. Directory and Topics have
  no margin-list and should just gain the heading.

**Archive macro (`postlist.njk`):**

```njk
{% macro postArchive(items) %}
{%- for group in items | groupByYear %}
<section class="archive-year" aria-labelledby="year-{{ group.year }}">
    {{ sectionBar(group.year, 2, aside = (group.items.length ~ (" post" if group.items.length == 1 else " posts")), id = "year-" ~ group.year) }}
    <ul class="margin-list margin-list--by-day">
    {%- for item in group.items %}
    {{ postRow(item, "monthDay") }}
    {%- endfor %}
    </ul>
</section>
{%- endfor %}
{% endmacro %}
```

- `writing.njk`, `thinking.njk` and `topic.njk` call
  `postArchive(collection | reverse)`.
- Every year, every post. The mock's "… 21 more in 2025" line was there to
  shorten the frame, not a design feature.
- `.archive-year + .archive-year { margin-top: var(--space-3xl) }`.
- The page has one `h1` and a year `h2` per section.
- Rewrite `postlist.njk`'s header comment ("every post, month and year in
  the margin …"). Delete `postList` if no caller is left.

**Topic pages:** grouping by year on a topic with three posts gives three
one-row sections. Set a threshold instead: group when the topic has more
than about 8 posts, otherwise a flat `margin-list` with `monthYear` dates.
Or always group, for consistency. Settle this on the rendered pages. My
lean is the threshold.

### U6. Bookshelf years in the same bar (optional, ask first)

The bookshelf already groups by year, with an `h2` and a "Read: N books"
fact in the margin. To match the archives, each year would open on
`sectionBar(year, aside = "N books")` and the margin fact would go. This
changes `bookshelf-section.njk` and `bookshelf.css`. It's a small change,
but it isn't in the mocks, so ask before doing it.

### U7. Cleanup and checks

- `grep -rn "listMore\|list-more\|postList(" src` finds nothing (unless
  `postList` is kept for topics).
- `cascade.njk`'s container list (`article, section, header, …,
  .margin-list, .list-header`) still finds the new `.archive-year` sections
  and the list header. Load each page and check the cascade runs and leaves
  nothing hidden. Commit #5 fixed a hidden-column bug here.
- No orphaned CSS: `.list-more*`, `.page > .section-bar:first-child`,
  phone row-gap overrides.

## Verification

1. `npm run build` is clean. Diff the URLs against `main`: the same set, no
   pages added or removed.
2. In the browser pane, at 1440, 1024, 834 and 393 wide, in light and dark:
   home, `/writing/`, `/thinking/`, `/making/`, one large topic, one small
   topic, `/topics/`, `/bookshelf/`, `/directory/`.
   - Compare with the Figma frames: 39:3 (home), 39:346 (archive), 43:2
     (phone home), 43:186 (phone archive).
   - Nothing wraps in the date column at any width, including "Madefire"
     and "Nov 2026" at 1024 and 834, where the main column narrows.
   - Hairlines and bar rules run the full frame. There's no rule under the
     last row of a list.
   - Every row is clickable across its full width, and hover underlines
     only the title.
3. Contrast: dates, way-ons and counts at least 4.5:1 in both schemes.
4. Accessibility: one `h1` per page, year `h2`s in order, way-on links have
   names that make sense alone, and screen readers hear the title before
   the date in each row (DOM order unchanged).
5. Feeds: `dist/feed.xml` and `dist/feed.json` are byte-identical to
   `main`. This work doesn't touch them.

## Open questions

1. Topic pages: group by year always, or only above a threshold (U5)?
2. Bookshelf: adopt the year bar (U6)?
3. Phone work list: hide repeated organizations as the mock does, or keep
   showing them (U3)?
4. Way-on labels: short caps ("LinkedIn ↗") as mocked, or the longer
   current wording ("Full work history on LinkedIn")?
