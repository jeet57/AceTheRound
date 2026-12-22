export const cssQuestions = [
  {
    qID: 1,
    question: "What is the CSS Box Model?",
    answer: `The CSS Box Model describes how every element is rendered as a rectangular box with four layers, from inside out:

1. **Content** – the actual text, image, or child elements.
2. **Padding** – space between the content and the border.
3. **Border** – a line wrapping around the padding and content.
4. **Margin** – space *outside* the border, separating the element from its neighbors.

**How the size is calculated**

By default (box-sizing: content-box), width/height set on an element only size the *content* area. Padding, border, and margin are added on top:

\`\`\`
Total width = width + padding-left + padding-right + border-left + border-right + margins
\`\`\`

Example: a 200px wide element with 10px padding, 5px border, and 20px margins on both sides occupies 200 + 20 + 10 + 40 = 270px.

**The fix almost every project applies**

\`\`\`css
*,
*::before,
*::after {
  box-sizing: border-box;
}
\`\`\`

With border-box, the declared width *includes* padding and border, so a 200px box is really 200px wide regardless of padding. This makes layouts predictable and is the default in most resets and frameworks.

**Common mistakes**
- Adding padding to fill remaining space in a fixed-width parent and forgetting the border adds extra pixels (under content-box).
- Using margin instead of padding for click targets: margins do not receive clicks and are not part of the element's background.
- Vertical margins collapsing between parent and child (the parent "leaks" the child's margin) — using padding or a BFC container avoids it.

**Interview follow-ups**
- How does box-sizing: border-box change the calculation?
- Why do two sibling vertical margins sometimes collapse into one?
- How do you center an element horizontally? (margin-inline: auto with a defined width, or Flexbox.)`,
    code: `.box {
  width: 200px;
  padding: 10px;
  border: 5px solid black;
  margin: 20px;
}

/* content-box (default): total occupied width = 270px
   border-box: total occupied width = 240px (200 + margins) */`,
  },
  {
    qID: 2,
    question: "Explain CSS Flexbox and how it works",
    answer: `Flexbox is a one-dimensional layout system: it arranges children along a single axis — a main axis (row or column) and a perpendicular cross axis.

**Core mechanics**

Set \`display: flex\` on a container and its direct children become *flex items*. Two containers control most of the layout:

- \`flex-direction\` (row | column) chooses the main axis.
- \`justify-content\` distributes items along the **main** axis (flex-start, center, space-between…).
- \`align-items\` aligns items along the **cross** axis (stretch, center, flex-start…).
- \`flex-wrap: wrap\` lets items flow onto multiple lines (default is nowrap, which can overflow).

**The flex property on items**

\`flex: 1 1 0\` is shorthand for flex-grow / flex-shrink / flex-basis:

- flex-grow: how extra space is distributed.
- flex-shrink: how items shrink when space is short.
- flex-basis: the starting size before growing/shrinking.

A common gotcha: \`flex: 1\` equals \`flex: 1 1 0%\`, so the item's content does NOT influence its width — but \`flex: auto\` (\`1 1 auto\`) does. Use flex-basis auto when content size should matter.

**Real-world use cases**
- Sticky footer: body as a column flex container, main content with flex: 1.
- Navigation bars: logo left, links right via justify-content: space-between.
- Form rows and card layouts where children should share width evenly.

**Flexbox vs Grid**
- Flexbox: one dimension — a row OR a column (toolbars, nav bars, button groups).
- Grid: two dimensions — rows AND columns together (page layouts, dashboards).

**Common mistakes**
- Forgetting min-width: 0 on a flex child whose long text should truncate (flex items have min-width: auto by default and refuse to shrink below content).
- Expecting justify-content to work vertically in a row layout (it follows the main axis, not the screen).

**Interview follow-ups**
- What is the difference between flex-basis and width?
- How would you center an element both axes? (justify-content + align-items: center)
- How do you make one sidebar fixed-width and the content flexible? (flex: 0 0 250px on the sidebar, flex: 1 on content.)`,
    code: `/* Even-width toolbar with a flexible middle area */
.toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
}

.toolbar .logo   { flex: 0 0 auto; }   /* natural size */
.toolbar .search { flex: 1 1 auto; }   /* takes remaining space */
.toolbar .user   { flex: 0 0 auto; }`,
  },
  {
    qID: 3,
    question: "Explain CSS specificity and how the cascade resolves conflicts",
    answer: `When multiple rules target the same element, the browser resolves conflicts in three passes, in order:

1. **Origin & importance** — browser defaults < user styles < author styles; !important inverts this within a layer.
2. **Specificity** — which rule "wins" among author styles.
3. **Source order** — the last rule with equal weight wins.

**Specificity is a three-column number (a, b, c)**

- a — count of ID selectors (#header) → highest weight.
- b — count of class, attribute, and pseudo-class selectors (.button, :hover, [type="text"]).
- c — count of type selectors and pseudo-elements (div, ::before).

Compare column by column: (1,0,0) beats (0,99,99). Inline style="…" sits between ID and class (treated as a fourth, higher column).

**Practical consequences**
- One ID selector overrides any number of classes — avoid IDs in selectors; they make styles impossible to override cleanly.
- Chained classes (.card .title) are more specific than .title alone — nested selectors in component CSS create accidental specificity wars.
- :where() has zero specificity, :is() takes the specificity of its most specific argument — useful for resets that should be easy to override.

**Cascade layers (@layer)**

Modern CSS lets you declare explicit tiers: @layer reset, base, components, utilities. Rules in later layers win regardless of specificity, ending the "utility class vs component style" ambiguity.

**Common mistakes**
- Using !important as a quick fix; it escalates until everything needs it.
- Duplicating a selector to raise specificity ("#nav #nav .link a") instead of refactoring.

**Interview follow-ups**
- Which wins: .class or :where(#id)? (.class — :where() has zero specificity.)
- How do CSS custom properties interact with the cascade? (They inherit and cascade like normal properties, but their *values* are resolved per element — great for theming.)`,
    code: `/* Specificity examples */
p                    { color: gray; }   /* (0,0,1) */
.note                { color: blue; }   /* (0,1,0) — beats p */
#header .note        { color: red; }    /* (1,1,0) — beats .note */

/* Zero-specificity reset that any rule can override */
:where(p, h1, h2)    { margin: 0; }

/* Explicit cascade tiers */
@layer reset, base, components, utilities;
@layer utilities { .text-center { text-align: center; } }`,
  },
];
