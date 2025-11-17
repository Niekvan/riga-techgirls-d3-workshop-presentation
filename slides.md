---
title: Riga TechGirls D3 Session
theme: ./theme
layout: cover
subtitle: Hands-on with D3 + Vite
badge: Workshop
info: Riga TechGirls
---

# Welcome

Take a moment for brief introductions and let everyone share what they hope to build with D3 today. Confirm that each person has cloned the repo, installed dependencies, and has `pnpm dev` already running. Set expectations that we will bounce between these slides and live coding so questions can be addressed on the spot.

<!--
- Invite participants to drop questions anytime.
- Mention recording/stream logistics if relevant.
- Make sure everyone can see the dev server tab before moving on.
-->

---

# Session flow

We will begin with a quick framing of what we are doing together and how everything is organized. From there we move into how SVG fits into modern web visualizations before breaking D3’s core ideas into a few focused slides. The final phase is a guided tour of the starter project we will hack on together so everyone feels ready to dive into the exercises.

<!--
- Stress that each block builds on the previous one.
- Call out planned breaks and Q&A moments.
-->

---

# Outcomes

By the end you will have a mental model for SVG coordinates and responsive sizing, hands-on familiarity with D3 selections, joins, and transitions, and confidence editing the starter repo so you can eventually deploy it.

<!--
- Reassure beginners we’ll paste plenty and focus on concepts.
- Encourage advanced folks to branch ideas for later.
-->

---

# Logistics

Grab the code from `https://github.com/riga-techgirls/d3-template`, run `pnpm install && pnpm dev`, and keep the `/docs` folder open for quick references while we are coding. Slides and live code come from the same repo, which makes switching contexts trivial and keeps everyone looking at identical files.

<!--
- Ask people to keep the docs folder open in their editor.
- Mention wifi/code-space details or any shared credentials.
-->

---

# Why SVG for data viz

SVG lives directly in the DOM, which means every bar, axis, and label is a node we can inspect in DevTools. Because it is vector-based, the shapes and text stay razor sharp on any display or zoom level. ARIA roles and titles slot in naturally, so accessibility comes along for free. Styles and animations flow through CSS and JavaScript just like regular HTML, making SVG feel native to the rest of the page.

<!--
- Demo inspecting the sample chart in DevTools.
- Highlight how easy it is to toggle classes for hover states.
-->

---

# Responsive coordinates

<div class="riga-two-col">
<div>

`viewBox="0 0 560 360"` establishes the coordinate system that the chart math uses. Pairing that with `preserveAspectRatio="xMidYMid meet"` keeps the visualization centered even when the SVG scales. CSS can stretch or shrink the `<svg>` freely while everything inside tracks the viewBox numbers, so long as the JavaScript constants (`svgWidth`, `svgHeight`, `margin`) mirror those dimensions.

</div>
<div>

```html
<svg viewBox="0 0 560 360" preserveAspectRatio="xMidYMid meet">
  <g transform="translate(48,20)">
    <!-- chart drawing area -->
  </g>
</svg>
```

</div>
</div>

<!--
- Resize the browser live to show how the chart scales cleanly.
- Point out that the `<g>` translation mirrors the JS margin object.
-->

---

# SVG in the DOM

SVG nodes live right next to HTML, so each visualization sits inside its own `.chart-example` section that receives gradients, borders, and layout grids from `src/style.css`. That predictable container pattern prevents selectors from colliding and keeps refactoring simple. D3 just needs the container reference and can then assemble SVG or DOM nodes inside that sandbox.

<!--
- Show the relationship between `section.chart-example` and the generated SVG.
- Mention that this separation makes copying demos easy for attendees.
-->

---

# Meet D3

D3 stands for Data-Driven Documents, a toolkit that binds data arrays to DOM or SVG nodes. It ships practical helpers—scales, axes, transitions, selections, fetch utilities—without prescribing structure, so we stay in control of markup and state.

<!--
- Call out that D3 works great with frameworks but also pure vanilla setups like this one.
- Emphasize that understanding selections unlocks the rest.
-->

---

# D3 building blocks

Selections such as `d3.select('#app')` or `selection.selectAll('rect')` establish which nodes we are working with. Data binding via `.data(array, keyFn)` keeps those nodes synchronized with arrays, while generators—scales, axes, line or arc helpers—remove much of the layout math. When it is time to animate between states, `.transition().duration(800)` handles the interpolation so we can focus on intent.

<!--
- Mention that we’ll revisit each item when we open `src/main.js`.
- Encourage note-taking on the method names—they repeat everywhere.
-->

---

# Selections + joins

<div class="riga-two-col">
<div>

The `.join(enter, update, exit)` helper gives explicit control over each lifecycle stage. Our bar chart leans on that pattern to animate between datasets while the key function `(_, index) => index` keeps bars aligned even when values shuffle. The DOM card example later mirrors the same idea, proving that once you know the pattern you can reuse it anywhere.

</div>
<div>

```ts {1-2|3-14|4-8|9|10-13|15-18}
barsGroup.selectAll('rect')
  .data(safeData, (_, i) => i)
  .join(
    enter => enter.append('rect')
      .attr('x', (_, i) => xScale(i))
      .attr('width', xScale.bandwidth())
      .attr('y', height)
      .attr('height', 0),
    update => update,
    exit => exit.transition(transition)
      .attr('height', 0)
      .attr('y', height)
      .remove()
  )
  .transition(transition)
  .delay((_, i) => i * 60)
  .attr('y', d => yScale(d))
  .attr('height', d => height - yScale(d))
```

</div>
</div>

<!--
- Step through enter/update/exit slowly using the highlight controls.
- Ask attendees to predict what happens if we remove the key function.
- Remind them that the final transition runs on the merged selection (entered + updated bars) while exits already have their own transition.
-->

---

# Transitions + interaction

D3 transitions update attributes smoothly without writing manual `requestAnimationFrame` loops. The bar chart eases both bars and axes with a `duration(800)` update, while the participant cards lean on the FLIP pattern described in `docs/animations.md`. Buttons simply trigger these update functions, so interactivity stays declarative and predictable.

<!--
- Demo the Randomize + Shuffle buttons live.
- Explain why we mix CSS (for FLIP) with D3 transitions (for the chart).
-->

---

# D3 beyond charts

The DOM binding example proves D3 can manage HTML just as easily as SVG. The remote Kaggle sample fetches CSV, slices a handful of rows, and binds them to `.card` nodes. Reusable factories such as `createBarChart` and `createParticipantList` keep logic isolated, and the same patterns map directly to the dashboards attendees will craft later.

<!--
- Encourage participants to imagine replacing cards with their own datasets.
- Mention that remote fetches are intentionally lightweight for session pace.
-->

---

# Starter project overview

The starter pairs Vite with vanilla D3 so nothing hides inside framework abstractions. Every bit of demo logic—chart, DOM cards, remote fetch—lives in `src/main.js`, while `src/style.css` defines the neon look shared between the slides and the app. The docs folder explains structure, SVG tips, animations, and deployment so you can stay oriented without leaving the repo.

<!--
- Show the repo tree quickly in the editor.
- Highlight that changing styles instantly affects both the site and Slidev theme.
-->

---

# File structure tour

<div class="riga-two-col">
<div>

Everything mounts under `#app`, keeping selectors scoped and predictable. Each section follows the same sequence—heading, hint, controls, visualization—so duplicating a block for new content is trivial. Shared sizing tokens (`svgWidth`, `svgHeight`, `margin`) live near the top, and helper factories return `update()` methods so buttons can trigger re-renders with a single call.

</div>
<div>

```txt
src/
├─ main.js      # D3 logic + factory helpers
├─ style.css    # Neon gradients + layout rules

docs/
├─ structure.md
├─ svg.md
├─ animations.md
└─ deployment.md
```

</div>
</div>

<!--
- Scroll through `src/main.js` to show where each section lives.
- Point out the docs as the "answer key" during exercises.
-->

---

# Built-in demos

An animated bar chart shows scales, axes, and transitions in action, the DOM participant cards demonstrate the FLIP technique with data joins, and the remote Kaggle sample loads CSV data into neon cards within seconds. Each section is intentionally copy-and-paste friendly so you can riff on them during exercises.

<!--
- Run each button quickly so people see what to expect.
- Mention where they can plug in their own datasets.
-->

---

# Docs + commands

Keep `docs/structure.md` handy for the container layout philosophy, `docs/svg.md` for viewBox and aspect ratio refreshers, `docs/animations.md` for the FLIP walkthrough, and `docs/deployment.md` for the GitHub Pages workflow. The command list stays short: `pnpm dev` for local work, `pnpm build` when you need a production bundle, and `pnpm export` for static capture.

<!--
- Encourage bookmarking docs now to avoid scrambling mid-session.
- Remind everyone we’ll deploy together at the end if time allows.
-->

---

# Resources

Bookmark the repo README along with `docs/structure.md`, `docs/svg.md`, `docs/animations.md`, and `docs/deployment.md` so you can jump straight to the relevant guidance without leaving the project.

<!--
- Invite questions before switching to the live coding portion.
- Share any supplemental links or cheat sheets.
-->
