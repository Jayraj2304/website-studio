---
name: motion-picker
description: Choose the right animation for each section, page change, text, picture, menu, button and loader of a website, so nothing is repeated and every movement means something. Use when planning or fixing transitions, when motion feels basic, common, cheap or repetitive, when asked for "a new type of transition", "section transition", "page transition", "text reveal", "micro interaction" or "parallax", and before building any scroll scene.
---

# Motion picker

"You are keeping on repeating that transition." The rule of this skill: **one movement, one place.**

The list of known movements is in `references/catalogue.md`. It is a starting point, not a menu to copy from.

## How to choose

For each section answer three questions, in order:

1. **What does this section say?** One verb: opens, proves, compares, builds, carries, fits, connects, calls.
2. **What does the real thing do?** Look at the business. A mixer turns, a silo fills, a gate opens, a belt carries, a weight settles. The best transition is that action turned into a page movement.
3. **How does it hand over?** The last frame of one section should be the first frame of the next: a colour that grows, a picture that stays while the page around it changes, an edge that becomes a line.

If 2 gives nothing, take a family from the catalogue that matches the verb and change it until it could only belong to this client.

## The motion table

Write it in the project's DESIGN.md before any code, and keep it true:

| Page | Section | Verb | Movement | Family | Hands over by |
| --- | --- | --- | --- | --- | --- |

Rules for the table:
- The same movement never appears twice on the site. The same family at most twice, never next to each other, and never twice on one page.
- Next door sections differ in direction (up, across, in, out) and in kind (sheet, cut-out, object, growth, stack).
- The strongest movement is used once, for the most important moment.
- A signature that belongs to the hero stays in the hero.
- One quiet section after every two loud ones. A section with a lot to read or a form hardly moves.
- Only four things repeat on purpose, because people learn them: the page change, the button reaction, the link reaction, the menu.

Which kind of motion does which job:

| Kind | Job | Length |
| --- | --- | --- |
| Loader | first impression, once per visit | 2 to 5 s, any touch speeds it up |
| Section | carries the story | tied to the scroll, 60 to 120 svh |
| Page change | hides the wait, keeps the place | 0.8 to 1.2 s in total |
| Text | makes one line matter | once per page, on the line that matters most |
| Picture | a real entrance for the best picture | once per page |
| Depth (parallax) | layers at different speeds | under 12% of the screen, never on text |
| Press and hover | says "I heard you" | 0.12 to 0.25 s |

## Quality bar

- An element appears once and stays until its scene ends. Nothing blinks out and comes back.
- Before a transition the things in its way leave or settle; after it they build again. Logos and colours respect the change.
- Mid-way frames must look good too. Record every 5 to 10 svh and look at the frames: any empty screen, overlap or half letter is a fault.
- Start and end soft, middle quick. No bounce on heavy things. Big things move slower than small ones.
- The same scene plays backwards when scrolling up.
- On phones: shorter, one object at a time, the same idea.
- With motion switched off the page is complete.

## When something is called "basic" or "cheap"

Do not tune speeds. Find three different ideas from the business itself, build the best two small and running, compare, keep one. If a paid example is the inspiration, study what makes it good and write our own version; never copy code we have no licence for.
