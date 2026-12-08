# ganinw.dev

Personal portfolio and resume of Gan Mongklakorn: a single-page Next.js site.

## Design: the options we tried and the one we picked

The redesign was explored as five versions, each on its own branch and each modeled on the
style of a reference site (layout, type, colour and motion only; all content, images and
wording are Gan's own).

| Branch | Reference | Look |
|---|---|---|
| `redesign` | [undplus.com](https://www.undplus.com/) | Bold black, white, yellow and lavender; big "GAN", spinning shapes, ticker strips |
| `redesign-2` | [vanderhotel.com](https://www.vanderhotel.com/) | Warm off-white and bronze, script accents, hand-drawn oval buttons, numbered sections |
| `redesign-3` | [hutstuf.com](https://hutstuf.com/) | Full-screen photo hero, cream and brown, full-screen menu, project carousel |
| **`redesign-4` (picked)** | [nory.ai](https://www.nory.ai/) | Dark purple, lilac, lime and cream; rounded overlapping panels, two-part project cards |
| `redesign-5` | [abroadsocial.com](https://abroadsocial.com/) | Cream with electric blue, extra-wide headings, frosted card over a photo hero |

**Picked: `redesign-4`, based on nory.ai.** Two sections borrow their layout from
`redesign-5` (abroadsocial.com), restyled to fit: the awards and education lists, and the
centred contact block.

The other branches are kept on GitHub for reference.

## Page structure

1. Hero: name, rotating focus phrases, current role
2. Languages and tools strip (logos from [Simple Icons](https://simpleicons.org/), CC0)
3. Focus: "Architecture first, process always"
4. Experience (every job always expanded)
5. Awards, competitions and education
6. Side projects
7. Contact
8. Footer

## Editing content

Everything shown on the page (experience, projects, skills, awards, contact) lives in
[`data/profile.js`](data/profile.js). Edit that file; no JSX changes are needed.

## Development

```bash
npm install
npm run dev     # http://localhost:3333
npm run build && npm start
```

## Structure

- `pages/index.js`: composes the sections
- `components/`: one file per section
- `styles/globals.css`: all styling (design tokens at the top)

## Deploy

`cloudbuild.yaml` builds the `Dockerfile` and deploys it to Cloud Run (`asia-east1`, port 3333).
