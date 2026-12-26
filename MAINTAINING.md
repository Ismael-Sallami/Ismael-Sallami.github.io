# Adding things to the site

Where each kind of content is edited, and what happens afterwards. The short version:
most of it updates itself, and the files edited by hand are the ones where the words
matter more than the data.

| What | Edited in | Picked up |
| --- | --- | --- |
| Roles in the timeline | `src/data/experience.json` | on commit |
| Skills | `src/data/skills.json` | on commit |
| Filter each project falls under | `src/data/project-areas.json` | on commit |
| A project's write-up | that repository's own README | daily, 05:30 UTC |
| A new project | a topic on the repository | daily, once the topic is set |
| Project cards (image, Spanish copy) | `src/data/projects.js` | on commit |
| Contribution numbers | nowhere, they come from the API | weekly, Mondays |
| Contribution descriptions | `src/data/contributions.js` | on commit |
| CVs and certifications | drop the file in `docs/` | on commit |
| Everything else (titles, menus) | `src/i18n/strings.js` | on commit |

Every sync commits to `main` only when something actually changed, and then asks for a
deploy by name. It has to ask: a push made with the default `GITHUB_TOKEN` does not start
another workflow, which GitHub does deliberately so workflows cannot trigger each other in
a loop. For weeks that meant the syncs committed and nothing published, and the data only
reached the site when some unrelated push happened to redeploy it.

Nothing is ever written when a source cannot be read, so an API outage leaves the last good version serving the site.

## Adding a role to the timeline

Add an object to `src/data/experience.json`. The order there is the order on the page:
finished roles first, open ones last. Copy an existing entry for the shape.

- Spanish goes in the main fields and English inside `en`. Leave a field out of `en` to
  reuse the Spanish one; an empty string would blank it, so the check refuses it.
- `end` is a date like `2026-08-24`, or `null` while the role is open, which draws the
  hollow dot.
- `figure` can quote a live number: `{prs} PRs` with the repository in `source`. The count
  comes from `contributions.generated.json`. Only `{prs}` and `{commits}` exist, and both
  are totals for the repository, not for one period.

```bash
npm run check:content
```

## Adding a skill

Add an object to `src/data/skills.json`. `icon` is a [devicon](https://devicon.dev) slug,
like `cplusplus`, or a full `https://` URL. `category` is one of the slugs in
`skills.categories.json`, which also holds the headings and their order. The front page
asks for `languages` and `infra` by name, so keep those two.

`display` is the badge next to the name. Use it only for a level somebody else defined,
like a CEFR grade.

## Adding a project

Give the repository the `portfolio` topic and the daily sync picks it up:

```bash
gh repo edit Ismael-Sallami/<repo> --add-topic portfolio
```

It arrives with what GitHub knows: the title from its README's first heading, the
description from the repository and the main language as its tag. To give it Spanish copy
of your own, add a card to `src/data/projects.js`; a hand-written card wins over the
generated data on every field it sets.

### The cover image

Three sources, in this order:

1. **An image uploaded to the repository.** On GitHub go to the repository, Settings,
   General, scroll to *Social preview*, and upload one at 1280×640. The sync finds it on
   its own, and it is also what people see when the repository link is shared anywhere.
   The image is linked from GitHub rather than copied here: they run to about 600 KB each
   and committing one per repository would put megabytes of binary into the history.
2. **One drawn for it**, if nothing was uploaded. Colours and composition come from a
   hash of the name, so every repository gets a different picture and the same repository
   always gets the same one.
3. The plain placeholder, only if something went wrong.

One thing worth knowing before picking an image: **the card prints the project's name
over the bottom of its own cover.** An image with its own title across the bottom ends up
with two sets of words on top of each other. The drawn ones carry no text for exactly
that reason, and it is why they are SVG: with no typography to match, rendering them in a
browser bought nothing over a kilobyte of gradient.

The write-up on the project page is the repository's own README, rendered through
GitHub's markdown endpoint so it looks the same as it does on GitHub. Editing the README
there updates the page here the next morning.

A weekly job opens an issue listing public repositories that are not on the site, so a
forgotten topic surfaces on its own. If one should never appear, add it to
`src/data/projects.exclude.json` and the issue stops counting it.

```bash
npm run check:repos
```

## Building a CV from the site

`/cv` assembles one out of whatever the site already knows: education, the roles, the
projects, the contributions and the skills. Everything starts ticked; untick what does not
belong in the one being sent. The sheet beside the checkboxes is the real document at
its real width, and the count above the button says how many pages it comes to.

A certification dropped into `docs/certificates/` shows up here too, in its own section,
without anything else being edited.

Exporting opens the browser's print dialog, where the choice is "Save as PDF". Three
settings matter and the browser does not remember them: **Margins → Default**, **Headers
and footers → off**, and **Scale → 100%**. With headers on, every page carries the URL and
the date.

The selection is remembered in this browser between visits. It is stored as what was taken
out rather than what was left in, so a project added by the daily sync arrives **included**
instead of quietly missing.

Nothing about the CV is written twice: the name, the contact lines and the degree all come
from `src/data/profile.js`, which is also where the badge under the name on the home page
reads from. That file exists because the degree had already ended up with four different
names across the site and the LaTeX CV.

`docs/CVs/` is empty, so the builder is the whole of the CV menu and the button in the nav
goes straight to it. Dropping a PDF back into that folder puts it in the menu beside
"Build one to fit", which is worth doing for a version written by hand and argued better
than anything assembled from a checklist.

## Adding a CV or a certification

Copy the file into `docs/CVs/` or `docs/certificates/` and build. A glob in
`documents.js` finds it, so the CV menu and the certifications page pick it up without
any code change. PDFs and PNGs both work; a PDF previews in an iframe and an image as an
image.

The title comes from the file name: `gsoc-2026-mifos-initiative.pdf` becomes "Gsoc 2026
Mifos Initiative", dashes and underscores both read as spaces. A four-digit year in the
name is picked up as the year, which is what the CV prints beside a certification.

So name the file the way you want it read, and that is the whole job.

Write a title in the `labels` map of `documents.js` only when the derived one is not good
enough. That is mostly acronyms, where "Oracle Oci Ai Foundations" wants to be "Oracle
Cloud Infrastructure … AI Foundations Associate", and anything needing an accent or a
character a file name cannot carry. A written title always wins.

```bash
npm run check:documents          # lists what each file will be called
node scripts/check-documents.mjs --fix
```

The check no longer fails over a missing title, but it still fails over a name with a
space or an accent, which turns into `%20` and `%C3%B3` once it is a URL, and over a title
left behind after its file was deleted.

The certifications named in `certificateOrder` (`documents.js`) go first. The rest sort
themselves newest first, from the year in the file name. A file with
no year in it goes after the dated ones, so `certificado-algo-2026.pdf` lands at the top
and `certificado-algo.pdf` at the bottom. Putting the year in the name is worth the two
seconds.

**Deleting** one is the same job in reverse. A document with no written title just goes;
nothing else knows about it. One that has a title leaves that title pointing at nothing,
which is an error on purpose, since it might equally be a typo in a file name that means
the title never applied. Clear it with:

```bash
node scripts/check-documents.mjs --fix
```

Deleting the last file in `docs/CVs/` or `docs/certificates/` removes the folder too, since
git does not track an empty one. That is a valid state and the site copes: with no CVs at
all, the CV button stops being a menu and goes straight to the builder.

## Links that check your work

A figure can link to the evidence, and the link to use is the pull request list:

```
https://github.com/<owner>/<repo>/pulls?q=is%3Apr+author%3AIsmael-Sallami
```

Not the commit list. GitHub rate-limits `…/commits?author=` hard for anyone browsing
without a session and answers 429, which means the link looks broken to exactly the people
being sent to verify something. Measured: the commits view returns 429 even on repositories
unrelated to this site, while the PR list returns 200.

## When a sync fails

It fails loudly and changes nothing. The site keeps
serving whatever was committed last. The usual causes are:

a GitHub API outage, a rate limit, or a README with a path that could not be rewritten.

Run any of them by hand to see the message:

```bash
npm run sync:contributions
npm run sync:projects
```
