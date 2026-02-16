---
title: Riga TechGirls D3 Session
theme: ./theme
layout: cover
subtitle: Hands-on with D3 + Vite
badge: Workshop
info: Riga TechGirls
---

# Welcome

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

Grab the code from `https://github.com/riga-techgirls/d3-template`, run `pnpm install && pnpm dev`, and keep the `/docs` folder open for quick references while we are coding. The slides live in the `presentation/` folder and the starter app lives in `d3-template/`, so you can keep both open side-by-side.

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

# Example roadmap

We will walk through each example in the order it appears in the app: bar chart, DOM cards, donut, scatterplot, force network, and remote data. Each example builds on the previous one.

<!--
- Tell participants the flow mirrors the app layout.
- Encourage them to keep the dev server visible for quick demos.
- Note that each example introduces one new D3 concept.
-->

---

# Example 1: Bar chart (structure)

Concepts: SVG layout, margin convention, viewBox.

```ts
const svgWidth = 560
const svgHeight = 360
const margin = { top: 20, right: 20, bottom: 40, left: 48 }
const width = svgWidth - margin.left - margin.right
const height = svgHeight - margin.top - margin.bottom

const chart = svg.append('g')
  .attr('transform', `translate(${margin.left},${margin.top})`)
```

<!--
- Point to the top of src/main.js where these constants live.
- Emphasize the margin convention prevents axis overlap.
- Live demo: resize browser to show viewBox scaling.
-->

---

# Example 1: Bar chart (scales + axes)

Concepts: `scaleBand`, `scaleLinear`, axes.

```ts
const x = d3.scaleBand()
  .domain(data.map((_, i) => i))
  .range([0, width])
  .padding(0.15)

const y = d3.scaleLinear()
  .domain([0, d3.max(data)])
  .range([height, 0])
  .nice()

xAxis.call(d3.axisBottom(x))
yAxis.call(d3.axisLeft(y))
```

<!--
- Explain band scale vs linear scale.
- Mention .nice() for clean axis ticks.
- Demo: change domain values and watch axes update.
-->

---

# Example 1: Bar chart (joins + transitions)

Concepts: data joins, enter/update/exit, transitions.

```ts
barsGroup.selectAll('rect')
  .data(data, (_, i) => i)
  .join(
    enter => enter.append('rect').attr('y', height).attr('height', 0),
    update => update,
    exit => exit.remove()
  )
  .transition().duration(800)
  .attr('x', (_, i) => x(i))
  .attr('y', d => y(d))
  .attr('height', d => height - y(d))
```

<!--
- Ask: what happens if we remove the key?
- Show how exits animate out while enters animate in.
- Demo: click Randomize data.
-->

---

# Example 2: DOM cards (join on HTML)

Concepts: D3 with plain HTML, keyed joins.

```ts
container.selectAll('.card')
  .data(participants, d => d.name)
  .join(
    enter => enter.append('article').attr('class', 'card'),
    update => update,
    exit => exit.remove()
  )
```

<!--
- Emphasize D3 doesn't require SVG to be useful.
- Show the card grid in the DOM inspector.
- Demo: click Shuffle participants.
-->

---

# FLIP animation (concepts)

FLIP = **First, Last, Invert, Play**. It turns layout changes into smooth motion by measuring where items were, where they end up, and animating the difference.

1. **First**: measure the current positions.
2. **Last**: apply the DOM change and measure new positions.
3. **Invert**: translate elements back to their old positions.
4. **Play**: animate the transform back to zero.

<!--
- Describe FLIP as "measure → move → animate".
- Note: transforms are fast because they avoid layout reflow.
-->

---

# FLIP animation (code path)

```ts
const first = new Map()
cards.each(function(d) { first.set(d.name, this.getBoundingClientRect()) })

// reorder with data join + .order()

const last = new Map()
cards.each(function(d) { last.set(d.name, this.getBoundingClientRect()) })

cards.each(function(d) {
  const a = first.get(d.name)
  const b = last.get(d.name)
  const dx = a.left - b.left
  const dy = a.top - b.top
  this.style.transform = `translate(${dx}px, ${dy}px)`
  requestAnimationFrame(() => this.style.transform = 'translate(0, 0)')
})
```

<!--
- Point out where First/Last are collected.
- Explain why requestAnimationFrame is required.
- Mention that CSS handles the actual animation timing.
-->

---

# Example 2: DOM cards (FLIP)

Concepts: measure, reorder, animate.

```ts
const first = new Map()
container.selectAll('.card').each(function(d) {
  first.set(d.name, this.getBoundingClientRect())
})

// reorder via data join + .order()

const last = new Map()
container.selectAll('.card').each(function(d) {
  last.set(d.name, this.getBoundingClientRect())
})
```

<!--
- Relate this back to the shuffle button.
- Show the CSS transition in src/style.css.
-->

---

# Example 3: Donut chart (shape generators)

Concepts: `pie`, `arc`, angle mapping.

```ts
const pie = d3.pie().value(d => d.value).sort(null)
const arc = d3.arc().innerRadius(55).outerRadius(120)

group.selectAll('path')
  .data(pie(data), d => d.data.label)
  .join('path')
  .attr('d', arc)
```

<!--
- Explain how pie converts values to angles.
- Mention innerRadius makes it a donut.
- Demo: Randomize topics.
-->

---

# Example 3: Donut chart (legend + counter)

Concepts: data-driven legend, transitions on text.

```ts
const keys = legend.selectAll('.radial-key')
  .data(data, d => d.label)
  .join(enter => enter.append('div').attr('class', 'radial-key'))

keys.select('strong')
  .transition().duration(600)
  .tween('text', function(d) {
    const target = Math.round((d.value / total) * 100)
    const i = d3.interpolateNumber(0, target)
    return t => this.textContent = `${Math.round(i(t))}%`
  })
```

<!--
- Explain this is a text tween, not a DOM re-render.
- Mention why we keep a previous value for smooth counting.
-->

---

# Example 3: Donut chart (tooltip)

Concepts: hover interactions, custom tooltip.

```ts
paths.on('mouseenter', (event, d) => {
  tooltip.style('display', 'grid')
    .style('left', `${event.clientX}px`)
    .style('top', `${event.clientY}px`)
    .html(`<strong>${d.data.label}</strong><span>${d.data.value}</span>`)
})
```

<!--
- Show how tooltip follows the cursor.
- Mention we keep it absolute inside the section.
-->

---

# Example 4: Scatterplot (scales + axes)

Concepts: linear scales, axes, positioning.

```ts
const x = d3.scaleLinear().domain([0, 60]).range([0, width]).nice()
const y = d3.scaleLinear().domain([0, 60]).range([height, 0]).nice()

group.append('g').attr('transform', `translate(0, ${height})`).call(d3.axisBottom(x))
group.append('g').call(d3.axisLeft(y))
```

<!--
- Point out inverted y-scale to make up = higher value.
- Mention this is the same scale/axis pattern as the bar chart.
-->

---

# Example 4: Scatterplot (hover labels)

Concepts: interaction with labels.

```ts
dots.selectAll('circle')
  .on('mouseenter', (_, d) => {
    labels.selectAll('text').attr('opacity', l => l.name === d.name ? 1 : 0)
  })
  .on('mouseleave', () => labels.selectAll('text').attr('opacity', 0))
```

<!--
- Explain hover filtering by name.
- Mention you could replace this with a tooltip.
-->

---

# Example 5: Force network (forces)

Concepts: simulation, forces, centering.

```ts
const sim = d3.forceSimulation(nodes)
  .force('charge', d3.forceManyBody().strength(-180))
  .force('link', d3.forceLink(links).id(d => d.id).distance(90))
  .force('center', d3.forceCenter(width / 2, height / 2))
```

<!--
- Explain each force in plain language.
- Mention force layout runs until it stabilizes.
-->

---

# Example 5: Force network (drag + tick)

Concepts: drag behavior, tick updates.

```ts
node.call(d3.drag()
  .on('start', (event, d) => { d.fx = d.x; d.fy = d.y })
  .on('drag', (event, d) => { d.fx = event.x; d.fy = event.y })
  .on('end', (event, d) => { d.fx = null; d.fy = null })
)

sim.on('tick', () => {
  link.attr('x1', d => d.source.x).attr('y1', d => d.source.y)
  node.attr('transform', d => `translate(${d.x}, ${d.y})`)
})
```

<!--
- Demo: drag a node and watch neighbors respond.
- Explain why we set fx/fy during drag.
-->

---

# Example 6: Remote data (fetch + parse)

Concepts: `d3.csv`, type coercion, selection.

```ts
const rows = await d3.csv(url, d3.autoType)
const top = rows
  .filter(d => Number.isFinite(d.average_rating))
  .sort((a, b) => b.ratings_count - a.ratings_count)
  .slice(0, 6)
```

<!--
- Highlight d3.autoType handling number parsing.
- Mention this is a real CSV fetch, not mock data.
-->

---

# Example 6: Remote data (bind + render)

Concepts: DOM binding, cards as data views.

```ts
list.selectAll('.card')
  .data(top, d => d.book_id)
  .join(enter => enter.append('article').attr('class', 'card'))
  .html(d => `<h3>${d.title}</h3><p>by ${d.authors}</p>`)
```

<!--
- Point out DOM binding is the same as earlier examples.
- Mention you can swap in your own CSV.
-->

---

# D3 beyond charts

D3 is a toolkit for any data-driven UI: bar charts, lists, radial shapes, scatterplots, and force layouts. The patterns repeat: selections, joins, scales, generators, transitions, and interaction handlers.

<!--
- Encourage participants to imagine replacing cards with their own datasets.
-->

---

# Why Vite

Vite gives us a fast dev server with hot module reload, so changes in `src/main.js` or `src/style.css` appear instantly without full refreshes. It also handles modern bundling for production with `pnpm build`, so the same code you experiment with in the workshop ships cleanly to GitHub Pages.

<!--
- Show a quick save → live reload moment.
- Mention that `vite.config.js` is minimal but can grow with plugins.
-->

---

# Starter project overview

The starter pairs Vite with vanilla D3 so nothing hides inside framework abstractions. Every bit of demo logic—chart, DOM cards, remote fetch—lives in `src/main.js`, while `src/style.css` defines the app look. The slides have their own theme in `presentation/theme`. The docs folder explains structure, SVG tips, animations, and deployment so you can stay oriented without leaving the repo.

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

An animated bar chart shows scales, axes, and transitions in action, the DOM participant cards demonstrate the FLIP technique with data joins, the radial donut showcases `d3.arc`, the scatterplot reinforces axes, and the force network introduces `d3-force`. The remote Kaggle sample loads CSV data into cards within seconds. Each section is intentionally copy-and-paste friendly so you can riff on them during exercises.

<!--
- Run each button quickly so people see what to expect.
- Mention where they can plug in their own datasets.
-->

---

# Docs + commands

Keep `docs/structure.md` handy for the container layout philosophy, `docs/svg.md` for viewBox and aspect ratio refreshers, `docs/animations.md` for the FLIP walkthrough, and `docs/deployment.md` for the GitHub Pages workflow. The command list stays short: `pnpm dev` for local work, `pnpm build` when you need a production bundle, and `pnpm preview` for a local production preview.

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
