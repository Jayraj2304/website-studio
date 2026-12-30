---
name: site-studio
description: Build a new client website or redesign an existing one to award level. Scans the design reels, asks questions, studies the business and references, gets the first screen approved, then builds every page as scenes with a different transition for each section, tests desktop and phone by scrolling like a person, and publishes only on a clear yes. Use for "make a website", "redo this site", "do the same for <client>", "make it look like a $100,000 designer made it", "this looks like AI slop", or any full page or full site design work.
---

# Site studio

The aim: a visitor opens the site and remembers it, a buyer finds what they need, and it runs smoothly on a cheap phone.

Read first, every time:
- `~/.claude/website-studio-private.md`, if it exists: where the reels are, which browser, what earlier clients already have. It stays on this computer: never copy from it into a repository, a page or a message.
- `references/taste.md`: what was liked and rejected, in the words that were said. It wins over trends and over other design skills.
- `references/phone-and-scroll.md` before writing any scroll effect.
- `references/images.md` before making or choosing any picture.

Works together with three skills of the same module: `reel-scout` brings references, `premium-ui` chooses libraries and removes AI slop, `motion-picker` chooses movements.

A new client never gets the look of an earlier one. Reuse the method and the parts in `assets/`, not the design.

## The order of work

Do not skip ahead. Most wasted work came from building ten sections before the first screen was right.

### 1. Learn the business (no questions yet)
Read the current site, its content files, PRODUCT.md, DESIGN.md, and this project's memory. View the live site at 1440 and at 390 wide. Write down:
- every fact, number, product, phone, address. All of it must survive into the new site.
- what the thing they sell physically *does*. Transitions and the hero idea come from that.
- a short roast of the current site: what looks like every other site.

### 2. Ask
One round, up to four questions, with the question tool. Ask only what the files cannot answer and what would change the work:
- what a visitor should do (WhatsApp, call, form), and which channels are not allowed
- how bold: full colour and scenes, or quiet and white
- real photos or videos, or generated ones
- claims that need the client's permission: reviews, client logos, certificates, numbers
- sites they love, and one they hate
Never show a menu of abstract design concepts: they cannot be judged on paper, and picks made that way were later hated. Choose, build, show. After this round, ask again only when blocked.

### 3. Collect references
Run `reel-scout` for anything new, and read its `references/reels.md` from start to end. Then view 6 to 10 real award-level sites in the browser (Awwwards, details.so, sites in the trade). From each take ONE detail: type from one, layout from another, a transition from a third. Note which detail came from where. Never copy a whole page. Use `premium-ui` if a library could do part of the job.

### 4. One idea
Write one sentence that could only be about this client, plus: five words for the headline, two or three brand colours, one font family with the reason, one picture. Test: put a competitor's name in it. If it still works, start again.
Save it as DESIGN.md with a **motion table** (see `motion-picker`): page, section, what it says, its transition, where it is used.

### 5. First screen, then stop
Build in a separate folder (`<site>-v2`), so the old site stays safe. Build only the opening, the hero and the navigation, on desktop and phone. Roast it, fix it, run it locally, and give the user both links (localhost and the network IP).
**Wait for their reaction.** Do not go on until the first screen is liked. When they like it, stop changing it: small fixes only.

### 6. Home page
One section at a time, in the order a buyer thinks: problem, promise, product, how it works, proof, next step. Each section: one message, one picture or one strong object, its own transition from the motion table. Every section fills the screen and is complete at rest.

### 7. Every other page, at the same level
Once the first screen is liked, do not stop after the home page: finish every page before showing again. Inner pages get their own scenes too, not a header and a list. Then quote, privacy, 404, menu, footer.

### 8. Check like a visitor
Run the checks below and look at the pictures yourself. Fix, run again.

### 9. Hand over
Give the links and what was not checked. Publish only when the user says so for this change. Before publishing, confirm which project and account it goes to. Afterwards open every page on the live address.
Save what the user liked and rejected: general taste goes into `references/taste.md` without names, client facts into the project's memory, used movements into the private file.

## Roast (before showing anything)

Go through the signs in the `premium-ui` skill's `slop.md`, then:

1. Would a stranger know what they sell in three seconds?
2. Does it look like another site? Which one? Change that part.
3. Is anything overlapping, cut off, hiding under the bar, or left alone on a plain screen?
4. Is any transition used twice?
5. Any mistake in a picture, however small? Throw the picture away.
6. Can any label, badge, line or button be deleted? Delete it.
7. Simple words? Any buzzword, em dash or invented claim?

## Checks

The scripts need Node and `playwright` or `playwright-core` in the project they are run from. They use the installed Edge or Chrome.

```
node ${CLAUDE_SKILL_DIR}/scripts/check.mjs links  http://localhost:3002
node ${CLAUDE_SKILL_DIR}/scripts/check.mjs steps  http://localhost:3002 /,/about/ 1440x800
node ${CLAUDE_SKILL_DIR}/scripts/check.mjs steps  http://localhost:3002 /,/about/ 390x780
node ${CLAUDE_SKILL_DIR}/scripts/check.mjs touch  http://localhost:3002 /,/about/
node ${CLAUDE_SKILL_DIR}/scripts/check.mjs speed  http://localhost:3002 /,/about/
node ${CLAUDE_SKILL_DIR}/scripts/check.mjs plain  http://localhost:3002 /,/about/ 390x780
```

- `steps` saves one sheet per page with a photo every half screen. **Open the sheets and look.** Do 1440x800, 1920x1080, 390x780, 360x600, and an iPad both ways round (1180x745, 820x1106).
- `scripts/film.mjs <name> <address> <from> <to> <step> [WxH]` photographs every in-between state (steps in svh). Look for text over text.
- `touch` makes small drags and hard flicks. A small drag must stay small, and the page must never jump back or move on by itself.
- `scripts/skip.mjs` shows what rests on screen after each swipe down, `scripts/side.mjs` the same for sideways rows, `scripts/flick.mjs quick|slow` proves that one thumb movement is one step. The first lines of each say how to call it.
- `speed` scrolls with real wheel clicks. Aim for 17 ms a frame. Run it alone, nothing else busy.
- `plain` shows the page with motion switched off. Everything must be readable.
Then use it on a real phone if one is to hand, and say so if it was not.

## Ready-made parts (`assets/`)

- `Swipe.tsx`, `swipe.css`, `slowDrag.ts`: a row swiped sideways with its instruction, for phones and tablets.
- `spring.ts`: smooth desktop scrolling without jolts (needs lenis pinned to 1.3.11).
- `scene.css`: the skeleton of a scroll scene, with the traps already avoided.
- `serve.py`: light local server for the finished build, open to other devices on the network.
- `flat-names.mjs`: run after a Next.js static build on Windows and before publishing to Cloudflare Pages, or pages cannot preload.

## Rules for working with this user

- They judge by looking, live and mid-work. Keep something running they can open, and stop it when it is no longer needed.
- Slow checks: short, split, at most two browsers at once.
- "Still basic", "cheap" or "same" means change the idea, not the numbers.
- Short messages, plain words, no jargon. Show results, not process.
- When they describe an animation in steps, build exactly those steps.
- Creative freedom is wide, so use it. Money, accounts, publishing and messages to people still need a yes.
