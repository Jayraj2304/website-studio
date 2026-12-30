# Website Studio

Four skills for [Claude Code](https://code.claude.com) that build a new company website, or redesign an old one, so it does not look AI made.

They were written while building real client sites. Every rule is there because something was shown, disliked and fixed: scrolling that jumped on phones, icon cards that looked like every other site, pictures with a small mistake in them, an iPad that got the computer page.

## What is inside

| Skill | Use it for |
| --- | --- |
| **site-studio** | The whole job, from first question to publishing. Start here: it brings in the other three. |
| **reel-scout** | Goes through the design reels you saved on Instagram, first to last, and turns them into notes: libraries, ideas, fonts. |
| **premium-ui** | Finds the right UI library for a job, with licence and price, and removes the signs of AI slop. |
| **motion-picker** | Gives every section its own movement, taken from what the business does. |

Also inside: scripts that scroll and swipe a site like a person and photograph it, and ready parts such as a sideways swipe row for phones and iPads.

## Install

In Claude Code, type these two lines, one after the other:

```
/plugin marketplace add Jayraj2304/website-studio
/plugin install website-studio@website-studio
```

Then start a new chat. To update later: `/plugin marketplace update website-studio`.

## Start a website

Open Claude Code in the folder of the project, type `/effort max` if you want the deepest work, then paste one of these and fill in the first lines.

### Redesign a website

```
/website-studio:site-studio

Redesign this website: [address or folder]
Business: [what they sell, to whom, in which city or country]
Visitors should: [call / WhatsApp / fill in a form / buy]
Must stay: [logo, colours, facts, anything the client insists on]

Before designing:
1. Scan all my design reels from the first to the last with reel-scout, and read the replies creators sent me. Send no comments or messages.
2. Read the taste notes, the slop list and the library list.
3. Roast the current site honestly.
4. Ask me one round of questions, four at most.

Then build it in a new folder beside the old one. Choose libraries with premium-ui and a different movement for each section with motion-picker. Show me only the opening, the first screen and the menu first, on computer and phone, and wait for my reaction. After I like it, finish every page at the same level.

Do not copy a site I like: take one detail from each and invent ours. Plain words, real facts, no invented reviews. Do not publish until I say yes.
```

### Create a new website

```
/website-studio:site-studio

Create a new website for: [name]
Business: [what they sell, to whom, in which city or country]
Visitors should: [call / WhatsApp / fill in a form / buy]
I have: [logo, photos, brochure, old text, or nothing yet]
I like: [one or two sites] I hate: [one site]

Scan all my design reels from the first to the last with reel-scout before designing, and send no comments or messages. Read the taste notes, the slop list and the library list. Ask me one round of questions, four at most.

Choose libraries with premium-ui and a different movement for each section with motion-picker. Show me only the opening, the first screen and the menu first, on computer and phone, and wait for my reaction. After I like it, finish every page at the same level. Do not publish until I say yes.
```

### Only make a page look less like AI

```
/website-studio:premium-ui

Look at [address or file]. List every sign of AI slop, worst first. Say what you would remove, then the one idea that would make this page belong only to this business. If a library helps, name one, with its licence and price. Wait for my yes before changing anything.
```

## How the work goes

1. Learn the business and roast the old site.
2. One round of questions.
3. Scan the reels, look at 6 to 10 strong sites, take one detail from each.
4. One idea that would not fit a competitor.
5. First screen only. **Stop until it is liked.**
6. Home page, then every other page at the same level.
7. Test by scrolling, swiping and flicking on computer, phone and iPad sizes.
8. Publish only on a clear yes.

## What you need

- Claude Code.
- For reel-scout: the [Claude in Chrome](https://claude.com/chrome) extension, in the browser where you are signed in to Instagram.
- For the test scripts: Node, Edge or Chrome, and `npm i -D playwright-core` in your website's project.

## Private notes stay with you

The skills read one optional file on your own computer: `~/.claude/website-studio-private.md`. Put things there that should not be public:

```
# Website studio: private notes
- My reels: [link to the Instagram chat or collection]
- Browser to use: [name shown in the Claude extension]
- Movements already used, by client: [...]
```

If it is missing, Claude asks for the link once and saves it there.

## Good to know

- Prices and licences in the library list were checked on 30 December 2026. They change, so the skill checks them again before use.
- No code from any library is copied into this repository. Each library keeps its own licence.
- The phone and tablet rules pass simulated touch tests. Always try the site on a real phone too.

## Thanks

To the creators whose reels are credited in [reels.md](skills/reel-scout/references/reels.md), and to two skills that shaped the slop list: [MengTo/Skills](https://github.com/MengTo/Skills) (MIT) and [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0).
