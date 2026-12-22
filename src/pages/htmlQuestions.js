export const htmlQuestions = [
  {
    qID: 1,
    question: "What is semantic HTML and why does it matter?",
    answer: `Semantic HTML uses elements that describe their meaning — <header>, <nav>, <main>, <article>, <section>, <aside>, <footer>, <button> — instead of generic <div> and <span> containers for everything.

**Why it matters**

1. **Accessibility** — screen readers navigate by landmarks. A <nav> element announces "navigation"; a <div class="nav"> announces nothing. Assistive-tech users can jump straight to main content or skip repeated headers.
2. **SEO** — search engines weight content inside <main> and heading hierarchy (<h1>–<h6>) more reliably than class-name guesswork.
3. **Maintainability** — <form> <label> <input> structure is self-documenting; new developers (and browsers' built-in behaviors, like form submission) work with you, not around you.

**The standard page skeleton**

<header> → site identity/branding.
<nav> → major navigation lists.
<main> → ONE per page; content unique to this page.
<article> → self-contained content (a post, a comment) that makes sense in a feed.
<section> → a thematic grouping, usually with its own heading.
<aside> → tangential content (sidebars, related links).
<footer> → metadata, copyright, contact.

**Divs are not forbidden** — they are correct when grouping is purely for styling with no meaning. The test: would naming this region matter to a reader? If yes, use a semantic element.

**Common mistakes**
- Using <div> or a clickable <a> without href where <button> belongs (buttons get keyboard activation and button semantics for free).
- Skipping heading levels (<h1> then <h4>) for visual sizing — use CSS to resize, not heading rank.
- <section> used as a plain wrapper with no heading (a <div> is more honest).

**Interview follow-ups**
- Difference between <article> and <section>? (article is independently distributable; section is a thematic group within a page.)
- How does semantic HTML improve keyboard navigation? (Landmarks and native elements get focus behavior and shortcuts for free.)
- What is the role attribute for? (Adding ARIA roles when you must use a generic element — <div role="button"> — though native elements are always preferable.)`,
    code: `<!-- Semantic page skeleton -->
<body>
  <header>
    <nav aria-label="Main">
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/tutorials">Tutorials</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article>
      <h1>Semantic HTML</h1>
      <section>
        <h2>Why it matters</h2>
        <p>Accessibility, SEO, and maintainability.</p>
      </section>
    </article>

    <aside>
      <h2>Related</h2>
      <ul><li><a href="/tutorials/css">CSS basics</a></li></ul>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 AceTheRound</p>
  </footer>
</body>`,
  },
  {
    qID: 2,
    question: "Explain the difference between async and defer on the <script> tag",
    answer: `Both attributes let a script download without blocking HTML parsing — but they differ in *when the script runs*.

**Default (no attribute)**

The browser stops parsing the HTML, downloads the script, executes it, then resumes parsing. A slow script blocks everything below it.

**defer**

Downloads in parallel with parsing; executes **after the document is parsed, in document order**, right before DOMContentLoaded. Multiple deferred scripts keep their relative order.

**async**

Downloads in parallel; executes **as soon as it arrives**, in unpredictable order, potentially interrupting parsing.

**When to use which**

- defer: scripts that need the DOM and/or depend on other scripts (application bundles, anything with init order). This is the right default for most app scripts.
- async: independent third-party scripts — analytics, ads, social widgets — where load order does not matter and you do not want them delaying the page.
- Neither: critical inline scripts that must run before first paint of content they manage.

**Practical note**

Module scripts (<script type="module">) are deferred by default.

**Security consideration**

Third-party async scripts execute with full page privileges. Load them from pinned, audited URLs and consider integrity attributes / a strict Content-Security-Policy so a compromised vendor cannot inject arbitrary code.

**Interview follow-ups**
- Where does DOMContentLoaded fire relative to a deferred script? (After deferred scripts finish executing.)
- Why are analytics scripts often async? (They are independent, order does not matter, and they must not delay interaction.)
- What happens with both async and defer set? (async wins on supporting browsers; defer is the fallback.)`,
    code: `<!-- Blocking: pauses parsing -->
<script src="/app.js"></script>

<!-- Deferred: runs after parsing, in order — app default -->
<script defer src="/vendor.js"></script>
<script defer src="/app.js"></script>  <!-- runs after vendor.js -->

<!-- Async: runs on arrival, order not guaranteed -->
<script async src="https://analytics.example.com/script.js"></script>`,
  },
  {
    qID: 3,
    question: "What are data-* attributes and when should you use them?",
    answer: `data-* attributes let you attach custom, machine-readable data to an HTML element without inventing non-standard attributes or polluting the DOM with class names that carry no meaning.

\`\`\`html
<button data-product-id="42" data-action="add-to-cart">Add</button>
\`\`\`

**Reading and writing them**

JavaScript exposes them through the dataset API (attributes are camelCased):

\`\`\`js
btn.dataset.productId;           // "42"
btn.dataset.action = "remove";   // writes data-action
\`\`\`

**Legitimate uses**

- Storing identifiers for event delegation (one listener on a list, reading data-id from the clicked row).
- Test selectors — stable hooks like data-testid that do not change with styling refactors.
- Configuring third-party libraries declaratively (many widgets read options from data-* attributes).
- State hooks for CSS interactions ([data-state="open"]) — often cleaner than toggling class names.

**When NOT to use them**

- Data that also lives in your app state is duplicated in the DOM only as a last resort — the DOM is a render target, not a database. Prefer passing data through the framework's state and events.
- Anything secret: the DOM is fully readable by users and any script on the page. Never put tokens, PII, or prices the server should enforce in data-* attributes.
- Large blobs of JSON on many elements (parse and memory cost on big lists).

**Interview follow-ups**
- How does event delegation relate to data-* attributes? (A single parent listener reads data-* from event.target to identify the item — no per-row listeners.)
- How do they compare to aria-* attributes? (data-* carries application data; aria-* conveys accessibility state to assistive technology. They are separate namespaces and should not be conflated.)`,
    code: `<!-- Event delegation with data-* attributes -->
<ul id="todo-list">
  <li data-id="101"><button data-action="complete">Done</button></li>
  <li data-id="102"><button data-action="delete">Delete</button></li>
</ul>

<script>
  document.getElementById("todo-list").addEventListener("click", (e) => {
    const action = e.target.dataset.action;
    if (!action) return;
    const id = e.target.closest("li").dataset.id;
    console.log(action, id); // e.g. "complete 101"
  });
</script>`,
  },
];
