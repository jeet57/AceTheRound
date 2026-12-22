export const githubQuestions = [
  {
    qID: 1,
    question: "What is the difference between git merge and git rebase?",
    answer: `Both integrate changes from one branch into another, but they create different history shapes.

**git merge**

Creates a merge commit joining the two histories. The original branch history is preserved — a true record of what happened.

\`\`\`
main:    A---B---F---G
              \\   \\
feature:       C---D  →  merge commit M
\`\`\`

**git rebase**

Replays your commits on top of the target branch, rewriting them as new commits. History becomes linear, as if the feature was written after the latest main.

\`\`\`
main:    A---B---F---G
                      \\
feature:               C'--D'  (new commit hashes)
\`\`\`

**When to use which**

- Merge: integrating shared branches (main ← feature). Preserves real history; safe for published branches.
- Rebase: cleaning up your OWN unpushed work before opening a PR. Linear history is easier to read and bisect.

**The golden rule**

Never rebase commits that others may have already pulled. Rebase rewrites commit hashes, so collaborators' work diverges and has to be manually untangled. This is why teams rebase local branches and merge public ones.

**git pull --rebase** fetches remote changes and replays your local commits on top in one step, avoiding noisy "Merge branch 'main'…" commits on feature branches.

**Interview follow-ups**
- What does git rebase --interactive let you do? (Squash, reorder, reword, or drop commits before pushing.)
- How do you recover from an accidental rebase? (git reflog to find the pre-rebase HEAD, then git reset --hard <hash>.)
- What is a fast-forward merge? (When main has not diverged, Git just moves the branch pointer — no merge commit needed.)`,
    code: `# Update a feature branch with latest main (linear history)
git checkout feature/login
git fetch origin
git rebase origin/main

# If conflicts appear, resolve them, then:
git add .
git rebase --continue        # or --abort to bail out

# Integrate the finished feature (shared history)
git checkout main
git merge --no-ff feature/login   # --no-ff keeps an explicit merge commit`,
  },
  {
    qID: 2,
    question: "What is a pull request and what makes a good one?",
    answer: `A pull request (PR) proposes that commits from one branch be merged into another, and gives the team a place to review, discuss, and validate the change before it lands.

**Why PRs exist**

They enforce a four-eyes check on code entering shared branches, run CI checks (build, tests, linters) before merge, and record the reasoning behind a change for future readers.

**What makes a good PR**

1. Small and focused — one logical change. Reviewers find real bugs in ~200-line PRs; past ~500 lines they mostly rubber-stamp.
2. A clear description — what changed, why, how to test it, and screenshots for UI changes.
3. Passing CI — lint, type checks, and tests green before requesting review.
4. Reviewer self-review — the author re-reads their own diff first; it catches obvious issues and shows respect for the reviewer's time.

**Reviewing well**

Comment on the code, not the person. Distinguish blocking issues (bugs, security, broken tests) from preferences (naming) — the latter should be non-blocking or handled by tooling. Re-request review only after every thread is resolved.

**Common mistakes**
- Giant "week of work" PRs that review nothing.
- Force-pushing rewrites mid-review without warning (the review comments become orphaned).
- Merging after one rubber-stamp 👍 on a risky change.

**Interview follow-ups**
- What is the difference between a PR and a branch? (A branch is the line of development; a PR is the request and discussion to merge it.)
- How do you keep long-lived branches healthy? (Frequent small merges/rebases from main, feature flags instead of dormant branches.)`,
    code: `# Typical PR workflow
git checkout -b feature/search-filter
# ... make small, focused commits ...
git push -u origin feature/search-filter
# Open PR: base = main, compare = feature/search-filter

# After review feedback, push follow-up commits — the PR updates automatically
git add -p          # stage interactively
git commit -m "Handle empty search query"
git push`,
  },
  {
    qID: 3,
    question: "How do you resolve a merge conflict in Git?",
    answer: `A conflict happens when two branches change the same lines and Git cannot decide which version to keep. Git marks both versions in the file and stops the merge until you resolve them.

**Resolution steps**

1. Run git status — Git lists "both modified" files.
2. Open each file and find conflict markers:

\`\`\`
<<<<<<< HEAD
your branch's version
=======
the incoming version
>>>>>>> feature/login
\`\`\`

3. Edit the file to the correct final version — often a combination of both — and delete the markers.
4. git add <file> to mark it resolved.
5. git commit (merge) or git rebase --continue (rebase) to finish. git merge --abort / git rebase --abort returns you to the pre-conflict state.

**Practical tips**

- Read the whole file, not just the markers: a conflict often hides a second change a few lines away.
- For refactors colliding with features, ask which change is semantic (rename + behavior change) — that one usually wins.
- git checkout --ours / --theirs <file> takes one side wholesale; useful for generated files (lockfiles) where you regenerate instead of merging by hand.
- A good .gitattributes (e.g. marking lockfiles or generated bundles as binary/-diff) prevents pointless conflicts.

**Prevention**

Small PRs merged quickly, frequent integration with main, and team conventions on file ownership dramatically reduce conflicts.

**Interview follow-ups**
- What is the difference between a conflict in merge and in rebase? (Same markers, but rebase replays commits one by one, so you may hit several rounds of conflicts.)
- How do you find what the incoming change was trying to do? (git log MERGE_HEAD or the PR discussion.)`,
    code: `# Start, inspect, and finish a merge conflict
git merge feature/login
# CONFLICT (content): Merge conflict in src/app.js
git status                          # shows "both modified" files

# ...edit files, remove <<<<<<< / ======= / >>>>>>> markers...

git add src/app.js
git commit                          # completes the merge

# Take the whole file from one side (generated files)
git checkout --ours package-lock.json
git add package-lock.json`,
  },
];
