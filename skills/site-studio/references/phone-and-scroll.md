# Scrolling, on desktop and phone

Learned by breaking it. Follow these before inventing anything.

## Method
- Scenes are CSS tied to the scroll: `view-timeline` on a tall wrapper, a sticky full-screen inner part, `animation-timeline`. They run off the main thread. They are for computers: put them inside `@supports (animation-timeline: view())` and `(min-width: 800px) and (min-aspect-ratio: 4/5) and (hover: hover) and (prefers-reduced-motion: no-preference)`; everyone else gets a normal, complete page. Check current browser support, do not trust memory.
- Move only `transform`, `translate`, `scale`, `opacity`, and light `clip-path`. Never layout sizes.
- Wrapper height = scene length in `svh` + `100lvh`. Pinned part `100lvh`. Distances in `svh`. Lift whatever stands at the bottom by `100lvh - 100svh` plus the bar, because a phone's screen grows when its address bar hides.
- Growing a letter or shape a lot: draw it on a canvas at screen size. Scaling a vector shape 30 times is slow and blurry.
- Never re-measure or change an SVG `viewBox` with thousands of lines on every frame without hiding the fine lines while it moves.

## Traps
- Two scroll animations on one element: write `1ms` as the duration of both, or the build tool turns them into jumps.
- `animation:` written again in a later rule resets `animation-timeline`. Write the timeline again.
- A scene whose wrapper is not `position: relative` puts its stops in the wrong place.
- `transform` on a parent breaks `position: fixed` inside it.

- `overflow: hidden` on `body` (to lock the page during an opening) makes it a scroll box and stops every scroll timeline. Lock `html` only.
- Tall tablets need the phone picture: switch on `(max-width: 799px), (max-aspect-ratio: 4/5)`, not on width alone.

## Desktop
- Lenis with a spring that keeps its speed between wheel clicks (`assets/spring.ts`). Test with real wheel clicks on the real graphics chip.
- 17 ms a frame. Anything at 33 is seen as choppy.

## Phone
- Never use CSS scroll snapping with scenes. `proximity` lets hard flicks through; `mandatory` races through whole scenes by itself after the smallest touch.
- Never move the page from a script on touch either. It measured a perfect 17 ms on a PC and was still reported as "choppy, runny, hangy" on real phones, on two sites. The phone scrolls by itself; start Lenis only for `(hover: hover) and (pointer: fine)`, because it listens to every touch.
- Never use long pinned scenes tied to the scroll on a phone. Steps 45svh apart were reported as "everything goes jumping, one subsection skips": one flick moves 50 to 190svh, and iPhones draw such scenes late. This was the third failure in a row, after snapping and scripted touch.
- What to build instead (passes every simulated swipe on two sites; a real iPhone and iPad are still to be tried): (1) every part has its own place, about 80svh high, moving one to one with the finger; `position: sticky; top: 0` lets the next slide over it; (2) movement that plays once on arrival, started by an IntersectionObserver adding a class, different for each section, visible without script; (3) steps that belong together become a sideways swipe: `scroll-snap-type: x mandatory`, `scroll-snap-stop: always`, and a `--x` variable from its scroll position that moves the picture under the finger. Sideways snapping is safe, vertical is not. Always write the instruction ("Swipe to follow the trip"): the client liked exactly that and asked for it on a second site.
- People swipe on the instruction and on the picture, not only on the words. Give the instruction strip `pointer-events: none`, and let the row lie under it and over the photo, map or machine. Test with the finger starting on each of them (`Y=.38 node side.mjs ...`).
- An element moved sideways off the screen never counts as visible to an IntersectionObserver, so it never arrives. Observe its still parent and move the child, or hide it with `clip-path`.
- Arrival movements on the first page must wait until an opening logo is gone, or they play unseen behind it.
- Tablets are touch screens, not small computers. Reported on two sites: "act as pc in iPad". Choose the touch version by `(hover: none)`, not by width: one shared block (swipes, arrival), one for upright, one for sideways (words left, picture right). Show whole what fits; swipe the rest. Test 1180x745, 1366x950, 1133x660, 1024x1292 and 820x1106, which are iPad screens without the browser's bars.
- On a wide screen a slow drag falls back until it passes the middle, which feels broken. `assets/Swipe.tsx`, `swipe.css` and `slowDrag.ts` are the finished part: 15% is enough, quick flicks stay with the browser. Test with `scripts/flick.mjs quick` and `flick.mjs slow`.
- When a swiped row lies over a picture, fade its words by their distance (`opacity` from `--at`) so they never cross the picture.
- Phones on their side get the plain stacked page.
- A thumb can stop anywhere, and every in-between state must look finished. Words fade out before the next scene covers them, and the next words come once nothing is in front. Never two headings on screen at once, no line or strip crossing text.
- Photograph the page every 10 to 15 svh and look at each frame. That finds overlaps that pictures of the resting states hide.
- Show machines and vehicles whole on phones, in the photo's own 3:2 shape.
- Never a plain colour screen: let the top of the next part show.
- Each element has its own place and size on the phone. Phones play scenes too, not a long list.
- `scripts/skip.mjs` shows what rests on screen after each swipe (150 px and 380 px): every part must turn up. `scripts/side.mjs` does the same for sideways swipes.
- Test small drags, normal flicks, hard flicks, flicking back, tapping a link mid-glide, an open menu, an open picker, and a changed page.
- Touch targets 44 px or more. Input text 16 px or more, or iPhones zoom in.
- Sizes to check: 360x600, 390x780, 430x860, a tablet, 1440x800, 1920x1080.

## Next.js static sites
- Show the finished build with `serve.py`, not `next dev`: the dev server is heavy and gets closed when memory runs out.
- Read `node_modules/next/dist/docs/` for the installed version before writing Next-specific code.
- Scenes that overlap (negative margin) cover the one before with an invisible box: sliders, links and buttons there stop working though they look fine. Give `.scene + .scene` no pointer events and its pinned child normal ones, then test every link and control with `elementFromPoint` and a real finger drag, not only with fill().
- Generated camera paths: the last keyframe must not pass 100%, or the browser drops it and the last stop is empty.
