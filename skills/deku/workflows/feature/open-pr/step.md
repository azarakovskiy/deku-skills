# Open the draft

Check that permission covers the branch and draft operations. Match the repository, complete diff and intended base to the agreed review scope. Before creating a PR, [check for an existing one](../observe-pr/step.md) using current evidence or permitted reads. If its state or revisions differ unexpectedly, reconcile them before writing. Protect other people's changes.

[Prepare the title and description](#describe-the-pr) before creating or updating the authorized draft for this Candidate. Save the link and revisions. Opening a draft does not verify it. If you can't open or update it, explain what prevents that operation and continue other authorized work.

## Describe the PR

When drafting on the user's behalf:

Match the user's voice when you have examples. Make requests specific. Preserve the facts, the user's intent and any uncertainty. Use private observations as context. Keep text the user supplies for publication unchanged unless they ask for edits.

Include only details and evidence safe to share with this PR's audience. Keep private records private. If you're unsure, ask the user privately before posting.

If you delegate the draft, give the writer these instructions, the voice guidance itself (the five opening sentences of `SKILL.md`), relevant sources and any examples of the user's voice. Give them the wording, not the router. Drafting does not authorize a host write.

Help the reviewer understand the change before reading the diff. Keep the description brief and use the repository's terms. Use these headings where they apply. Refresh the description as evidence arrives.

- **Summary:** Show what changes and how it works. Put the explanation beside the smallest useful illustration: a diff, pseudocode, a shallow tree, a concrete example or a diagram. In a stack, explain this PR's responsibility, its relationship to the others and where to start reviewing.
- **Evidence:** Show observed behavior before and after. Use available results such as screenshots, recordings, instruction exchanges or failing and passing cases. Identify outstanding checks and limitations. Link supporting evidence.
- **Merge Danger:** Say how to reverse the change or why it's irreversible. Explain what it affects and what could go wrong.
- **Deployment:** Include the plan's prerequisites, order, owners, manual steps, checks and recovery instructions.
