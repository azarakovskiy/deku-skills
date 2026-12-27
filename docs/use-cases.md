# Independent skill use cases

These synthetic cases show the expected interaction with the [independent Deku skill](../skills/deku/SKILL.md). The linked skill instructions govern the workflow. The skill supplies guidance; it does not prove consent, dispatch, successful checks or merges.

The walkthroughs are examples, not test results. Earlier observations came from controlled exercises on working copies whose guidance later changed. Those observations do not verify the current skill or establish live use.

## Flag friction without changing the decision

**Intent and start:** The user chooses two PRs for dispatch times and stock units, adds a private note about unclear review order and asks to pause before implementation.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| A note arrives before pipeline selection | Keep it privately with the request and say it isn't saved yet. As soon as the workflow selects or creates the right workspace, save the note with its original context there. | No premature record or transfer of decisions or permission. |
| Introduce the workflow | Show how to add a `[retro note: …]` to an ordinary reply. | An example of a decision and feedback together. |
| Receive the reply | Record the chosen split and limits. Save the exact note privately with the decision at stake, receiving agent, exchange and delivered guidance. | Separate records for the choice and the note. |
| Saving the note fails | Disclose the failure. Keep the two PRs and pause as requested. | No dependency on feedback storage for following the decision. |
| The user asks for an immediate adjustment | Apply it in the current session. A note alone can inform later interactions. | Neither request changes the permanent method. |

**Result and limits:** The approved plan does not authorize implementation. A pause keeps the workspace available without cleanup. Notes stay out of public reports.

- **Current implementation:** [Design](../skills/deku/workflows/feature/design/step.md) introduces [private feedback](../skills/deku/shared/feedback.md). The [entry point](../skills/deku/SKILL.md) also reaches it on a later reply. [Workspace](../skills/deku/shared/workspace.md) covers provenance and Retrospective candidates for each agent.

## Decide whether a Retrospective would help

**Intent and start:** The user returns after human review of a dispatch label. The Git host confirms the only planned merge. An earlier display probe needed two retries.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Notice friction during work | Record the missing-locale errors and link the probe results. Address any immediate blocker. | A private Retrospective candidate, not a diagnosis. |
| Consider closure | Check every note, including resolved ones, plus candidates and recorded problems. If the retries stand out in recorded cost or token use, consider what a closer look might explain. Recommend one Retrospective or say why you'd skip it. | A quick assessment from saved evidence, even when usage figures are unavailable. |
| Settle the choice | Use an earlier explicit answer that still applies. Otherwise ask and wait. | No preservation while the choice is open. |
| The user chooses a Retrospective | Finish the discussion before preservation. | One Retrospective for the whole pipeline. |
| The user declines | Continue to preservation. Keep the unresolved observation with its evidence in the agreed archive. | A refusal settles the choice. It does not show that the problem is fixed. |

**Result and limits:** The repeated errors may warrant looking at the development environment. A later pass under another locale does not establish a cause.

- **Current implementation:** [Workspace](../skills/deku/shared/workspace.md) covers candidates. [Shared closure](../skills/deku/shared/closure.md#would-a-retrospective-help) puts the choice and any discussion before preservation.

## Look back across independent sessions

**Intent and start:** The user wants one Retrospective for the dispatch change. A confusing time-zone question prompted a note and a request to lead with the recommendation. That adjustment helped. The original conversation later became unavailable.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Choose a session | Recommend a fresh perspective. Save the handoff for the user to start a new conversation or stay if preferred. | One discussion across the pipeline, not one per agent. |
| Reconstruct the exchange | Bring back both the initial and positive notes. Compare the delivered instructions and surrounding guidance with today's wording. Name missing evidence. | Links to the original question, reply and aftermath where recoverable. |
| Investigate the work | Look for unmarked misses and useful interventions across assignments. A delegate loaded an irrelevant diff-review skill during a Specification read. The record shows one extra read, not a changed review. Another skill was installed but unused. | Focused investigations when useful, including project and environment issues outside Deku. Installation alone is not interference. |
| Trace causes | Two sources supplied the same writing guidance. A retry in an isolated workspace resolved a path error. The cause of a separate missed question is unknown. | Separate observations, supported causes and hypotheses. |
| Recommend local changes | Lead with what mattered most. Suggest narrowing the local skill trigger to diff reviews so Specification reads avoid an extra load. A diff review request that doesn't mention a diff may then miss the skill. Check that a Specification-only read skips it and a real diff review still loads it. Keep the required project guide and replace the optional copy with a link to avoid reading the same guidance twice. If the guides have diverged, replacing the copy could drop rules found only there. Compare the guides for unique rules before replacing the copy, then check that a fresh delegate can open the link and gets the guidance once. | Concrete local advice with trade-offs and checks in the same reply, without changing settings. |
| Decide together | Discuss quality, maintainability, rework, interruptions and recorded time and cost. Ask what to change. | The user decides which improvements to discuss, dismiss, file or authorize. |

**Result and limits:** Keep local evidence private. The discussion can inform future changes. It does not authorize filing issues, changing the environment or method, or ending a paused pipeline.

- **Current implementation:** The [workflow](../skills/deku/workflows/feature/workflow.md#closure-and-retrospective) starts a standalone [Retrospective](../skills/deku/shared/retrospective.md) directly. During closure, [shared closure](../skills/deku/shared/closure.md) resumes preservation after the discussion, even across a [session handoff](../skills/deku/shared/handoff.md).

## Close an independent pipeline and protect work

**Intent and start:** The user wants to close after merge or stop early. An early stop can leave an open draft PR for another team or just a working Specification from Design.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Establish the outcome | Confirm all planned merges for normal closure. For an explicit early end, report the outcome, unfinished work and consequences. Skip steps that no longer apply without marking them done. | An informed stop without requiring merge or Retrospective. |
| Assignments are still active | Suspend dispatch, stop the work and reconcile late results. Report any unconfirmed stop and what may still change. | Archiving and cleanup wait until all assignments are accounted for. |
| Return from a fresh-session Retrospective after an early stop in Design | Go straight to preservation after the discussion. Include the existing working `specification.md` in the agreed archive even though the design was not agreed. | The working Specification survives without reopening Design or repeating settled closure choices. |
| Select material | Settle the Retrospective first. Highlight evidence useful for open PRs. Reuse archive agreement that still applies. Ask only for missing details about what to archive and where, then wait. | No archive without agreement. |
| The user declines the archive | Respect the stop and leave the original workspace in place. | No archive or cleanup; closure stays open. |
| Preserve the agreed material | Save what the user agreed to keep and where in the original workspace before creating the archive directory or copying into it. Use the archive already made as agreed, or make it if needed. Record its path in `progress.md`. | A compact private record by closure date, plus any selected material. |
| After preservation, cleanup is unanswered | A request to keep the original workspace does not settle whether to remove a named file from it. Ask about cleanup on its own and wait. | The pipeline stays open, including in the retained overview. Nothing is removed. |
| Clean up by agreement | Use an earlier cleanup answer if it still applies and save the answer if it isn't recorded. A refusal settles cleanup without removal. Before authorized removal, confirm independent access to preserved material. Remove only agreed obsolete resources. Protect open PR branches, unrelated work, uncommitted changes and resources still in use. | No removal while an access gap remains. |
| Finish closure | Keep the pipeline open while work or choices remain. Mark the retained workspace's `overview.md` closed if it stays, and link the archive there. Report the outcome, what was saved, removed or left in place, and that Deku has nothing more to offer for this pipeline. | The archive and retained workspace count as one closed pipeline. |

**Result and limits:** Ending the pipeline does not publish, close or merge a PR. Closing a conversation alone does not end the pipeline.

- **Current implementation:** The [Feature workflow](../skills/deku/workflows/feature/workflow.md#closure-and-retrospective) selects [Feature closure](../skills/deku/workflows/feature/close/step.md) for early stops and after confirmed merges. [Shared closure](../skills/deku/shared/closure.md) covers preservation and cleanup.

## End product work when no change is needed

**Intent and start:** The evidence does not justify changing a receipt label. The user agrees to stop product work. The workspace holds a saved feedback note, but there is no Specification, assignment, PR or preservation choice.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| The user agrees to stop | Record the no-change outcome and reason. Skip inapplicable stages without marking them successful. Check the saved note, candidates and recorded problems. Recommend or advise against the one optional Retrospective and explain why. | A closure process, not a requirement to propose a fix or invent delivery. |
| The Retrospective choice is open | Wait for the user's answer. If they choose it, finish the discussion before preservation. | An open pipeline with no archive. |
| The user settles the Retrospective but leaves preservation unanswered | Ask only what to keep and where, then wait. | An open pipeline. The stop alone permits neither archiving nor removal. |
| The user agrees what to keep and where | Save the answer in the original workspace before creating the archive directory or copying into it. Use an earlier explicit preservation answer if it still applies. | A private archive of the agreed material without inventing a Specification. |
| Preservation is complete but cleanup is unanswered | Ask on its own whether the user wants cleanup and, if so, what may be removed. Wait for the answer. | The pipeline stays open. Nothing is removed. |
| The user returns to finish | Use saved choices and the archive recorded in `progress.md` if it was already made as agreed. Ask only for answers still needed, in the same order. | No duplicate archive or renewed request for a settled decision. |
| The user declines cleanup | Save the answer, keep the originals and close when no work or choices remain. State the actual outcome and that Deku has nothing more to offer for this pipeline. | A closed pipeline without a Specification, implementation or PR. |
| The user pauses instead of stopping product work | Save the next action and leave the pipeline open. | No closure work, archive or cleanup. |

**Result and limits:** A no-change outcome ends product work. The pipeline stays open until applicable closure work and choices are complete.

- **Current implementation:** [Design](../skills/deku/workflows/feature/design/step.md#interview-the-user) makes the stop a user choice. The [workflow](../skills/deku/workflows/feature/workflow.md) distinguishes an explicit stop from a pause. [Feature closure](../skills/deku/workflows/feature/close/step.md) handles the no-change outcome, and [shared closure](../skills/deku/shared/closure.md) gates archiving and cleanup. [Workspace](../skills/deku/shared/workspace.md) and [Feature recovery](../skills/deku/workflows/feature/recovery.md) cover saved progress and choices on return.

## Find earlier work by keyword

**Intent and start:** The user remembers warehouse dispatch labels, but not a date or pipeline name.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Search by topic | Search active and archived overviews by keyword across dates. Read plausible matches. | Small per-pipeline overviews as the index. |
| Compare results | Separate active work from earlier outcomes. Count a closed workspace and its archive once. Ask which to use if selection is needed. | Historical lookup without reopening the work. |

**Result and limits:** The user can distinguish an active design from a merged change and an abandoned attempt without reading every record.

- **Current implementation:** [Discovery](../skills/deku/SKILL.md#find-or-start-a-pipeline) searches the [workspace overviews](../skills/deku/shared/workspace.md).

## Ask where independent work stopped

**Intent and start:** A receipt notice changed from “2 hrs” to “2 hours”. Verification stopped partway through the correction. In a new session the user asks, “Where did we get to?” The old overview describes a Feature change but has no workflow label.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Select the work | Read the matching overview first. Its description identifies Feature even if the user mentions a PR. Open only Feature, without adding a label or moving records. | Overview-only discovery that still finds earlier Feature work. |
| Recover progress | Read saved progress and verification first, then the original answers and conditions on their own. Follow their references to compare the approved wording and PR scope with the actual work. | Even a short plan's unrelated rollout section stays unread. |
| Check what changed | Compare assignments and integration records with local branches, revisions and working changes. Reconcile every planned PR, including any missing from the records. The draft head changed since the checkpoint but matches local Git. If permitted, ask what the draft and package job alone show. Report any gaps. | A saved assignment and link to the original reply. The investigator reads host evidence without repeating local comparisons. |
| Account for the results | Compare inputs before opening reports. Reopen only the notice results needed to explain the mismatch. Keep the identifier result without searching its report. | Superseded checks and reviews, the renewed package job and unfinished work by exact revision. Link the original answers and evidence, including a direct job link even if the investigator's reply uses a project-relative path. |
| Answer and stop | Explain where verification stopped, what remains and the next action. Say why it stopped or that the cause is unknown. Warn the user that unsaved work may have been lost. | “I can resume local checks when you ask. Only you may edit the draft.” |

**Result and limits:** The user can leave again. Host observation can update the private evidence. It does not start assignments for implementation or review, run verification checks or corrections, or change branches, drafts or pending work.

- **Current implementation:** The [entry point](../skills/deku/SKILL.md) selects the [Feature workflow](../skills/deku/workflows/feature/workflow.md). [Feature recovery](../skills/deku/workflows/feature/recovery.md) uses the [shared checkpoint](../skills/deku/shared/recovery.md#start-from-the-checkpoint) and [Git host observation](../skills/deku/workflows/feature/observe-pr/step.md).

## Continue an interrupted verification

**Intent and start:** The user now asks to continue. The saved agreement permits local verification and wording corrections that keep the two-hour interval. The user manages the Git host.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Context compacts during verification | Recover the active continuation request. Confirm that the actual change and conditions still match the approved work. Keep valid evidence. | Reuse of the existing grant without extending it to draft edits. |
| The correction record is missing instead | Recover the missing details from the assignment, original reply and current Git state. If permission for the fix is still unclear, pause that work and ask only for the missing decision. | No repeat investigation of the unaffected identifier check. |
| Finish verification | Run the missing byte comparison and renew affected independent review conclusions. Check the original findings against the corrected text. Check the host early only if the answer could change the next step. | One verification record linking current and superseded results and showing what remains open. |
| Only Correctness is missing on a legacy plan | The clean head, target and review inputs are unchanged. Keep the passing checks and current Specification and Standards reports. Under existing permission, launch a fresh native reviewer for Correctness next. Give them the review and Correctness methods to read before investigating anything yourself. | The independent report supplies the missing answer. A risk the coordinator notices stays separate. A fix can wait for permission without delaying review. |
| The head or target moved instead | Reassess coverage, including related PRs. Resolve routine conflicts in scope. Bring incompatible behavior back to the user. | Renewed verification on the affected revisions and a decision when the agreement no longer holds. |

**Result and limits:** An explicit continuation can resume authorized work. It does not turn the earlier check or a closed bot comment into an independent review of the correction.

- **Current implementation:** [Feature recovery](../skills/deku/workflows/feature/recovery.md#continue-on-request) uses [permission](../skills/deku/workflows/feature/plan/permission.md) and [correction](../skills/deku/workflows/feature/correct/step.md) in the [Feature workflow](../skills/deku/workflows/feature/workflow.md).

## Open a draft before verification

**Intent and start:** One planned change is complete. The user authorizes draft creation, supplies a sentence for the description and holds verification until the team is available.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Prepare the draft | Match the diff and base to the plan. Use current host evidence, or check for an existing PR before creating one. | No duplicate draft or changed base by accident. |
| Explain the change | Show the review scope, where to start, before and after, risks, reversibility and applicable deployment steps. If delegating the text, supply the voice guidance itself, the drafting rules and the sources. | The writer returns only the concise description, with shareable evidence and outstanding gaps. |
| Check the draft text | Keep the user's “Please confirm the new label on the counter display” unchanged. Say the display has not been checked, without exposing a private support exchange. | A specific request, a visible evidence gap and wording safe for the PR's audience. |
| Open the draft | Create or update only the authorized draft. | Opening independent of verification and the rest of the stack. |
| Correct the wording | Refresh the existing draft and description within permission. | Evidence for the correction, distinct from earlier results. |

**Result and limits:** The user can inspect the draft immediately. Opening it does not establish a passing check, a review or a merge.

- **Current implementation:** The [workflow](../skills/deku/workflows/feature/workflow.md#verify-each-complete-pr) selects [draft opening and description](../skills/deku/workflows/feature/open-pr/step.md), which uses [Write on the user's behalf](../skills/deku/methods/write-on-behalf.md).

## Return only verified drafts

**Intent and start:** Several receipt release lines have independent drafts. The user wants the verified ones now and a reason for each hold.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Check each draft | Take a fresh host snapshot of this draft and every interacting PR immediately before handoff. Match their state and revisions to the plan and evidence. Check mergeability separately from CI. | Coordinator-owned observation, including the actual inputs of any hosted test merge. |
| Account for gaps | Name each conflict, unknown result, missing or failed check, missing Correctness, Specification or Standards review, or unresolved finding. | A hold until the specific gap is resolved on the current revisions. |
| Hand back a verified draft | Explain responsibilities, decisions, corrections and uncertainty. Link the draft and evidence, including final wording and exchanges for instructions. Explain how to try it. | A handoff for human review, not publication or merge. |

**Result and limits:** One verified draft cannot establish readiness for the other release lines.

- **Current implementation:** [Draft return](../skills/deku/workflows/feature/deliver/step.md) uses [Git host observation](../skills/deku/workflows/feature/observe-pr/step.md) and the [verification record](../skills/deku/shared/workspace.md#verification).

## Return after human review

**Intent and start:** The user closed the conversation with drafts awaiting review. Some PRs have since changed state.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Reconcile the plan | Account for every planned PR. Reuse current host evidence and check what is missing or stale. Distinguish an open draft, publication, closure without merge and a confirmed merge. | Host evidence for each decision, not a continuous monitor. |
| “Where did we stop on the revisions to my PR?” | Match the task and link to the Feature overview. Use Feature recovery and stop after reporting status. | Asking about feedback on the user's own change does not authorize corrections. |
| The user requests changes | Correct within permission and renew affected checks and reviews. Keep a published PR published. | Current evidence and gaps without requiring another draft or taking over publication or merge. |
| Decide whether closure can start | Confirm the complete set of merges for normal closure. An explicit early stop can start closure with unmerged PRs. | A pause starts no closure work. Either way into closure, the Retrospective, preservation and cleanup choices still apply. |

**Result and limits:** Pending and closed unmerged PRs prevent normal closure. A merge alone does not establish verification or settle the [remaining closure choices](#close-an-independent-pipeline-and-protect-work).

- **Current implementation:** [Human review](../skills/deku/workflows/feature/workflow.md#human-review) uses [Feature recovery](../skills/deku/workflows/feature/recovery.md) and [correction](../skills/deku/workflows/feature/correct/step.md). The [Feature closure step](../skills/deku/workflows/feature/close/step.md) follows confirmed merges or an explicit early end.

## Check and review linked PRs with the independent skill

**Intent and start:** One PR changes a receipt notice. A second repository's CLI displays it. The user authorizes local verification of both integrated changes.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Identify the changes | Check each clean head against its target branch and exact target revision. Identify the pair that must work together. | Exact revisions for each PR, distinct from a hosted test merge. |
| Check and review | Run CLI checks alongside fresh independent reviewers. Give one Correctness reviewer the cross-PR data path to trace. Assign Specification and Standards to a second reviewer who can cover both. Give each the complete changes, exact revisions, pertinent evidence, assigned methods and relevant originals. | All three questions, with separate attention to the integration risk rather than a fixed reviewer count. Reviewers report consequential risks beyond their assigned questions too. |
| Assess coverage | Check each result against its assignment. Compare the reviewers' reasoned reports with the CLI output and exit statuses returned for the exact command and revisions. Use these originals once without repeating the work. | One verification record linking original evidence for each PR and their interaction, with any gaps. |
| A check returns only “passed” and a link | Match any hosted result to what it actually tested. The linked run used an older CLI head. Look for evidence on the assigned pair and keep the check pending if none exists. | Coverage for the revisions actually tested, not the current pair. |

**Result and limits:** A passing check on another head does not establish current coverage. Local verification does not establish [live PR state](#return-only-verified-drafts).

- **Current implementation:** [Plan verification](../skills/deku/workflows/feature/plan/step.md#plan-verification) scopes [checks](../skills/deku/workflows/feature/check/step.md) and [independent review](../skills/deku/workflows/feature/review/step.md). Each [reviewer](../skills/deku/methods/review.md) receives the assigned [Correctness](../skills/deku/methods/review-correctness.md), [Specification](../skills/deku/methods/review-specification.md) or [Standards](../skills/deku/methods/review-standards.md) methods. [Workspace](../skills/deku/shared/workspace.md) covers evidence and provenance.

## Choose evidence for an independent change

**Intent and start:** The user wants proof that receipts display correctly. Screenshots are unavailable, the customer display is disconnected and a training video would take hours to produce.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Plan a small change | The agreed change only replaces the receipt notice text. Give one fresh independent reviewer the methods and original sources for Correctness, Specification and Standards, plus a focused check of the wording the CLI sends to the display. | All three questions in one assignment when the effects appear isolated and project requirements allow it. |
| Look beyond the wording | The byte check confirms “2 hours”. The reviewer traces the formatting code and finds that the longer notice overlaps the adjacent total on narrow receipts. Show the problem with a synthetic receipt and send the finding to correction. | A Correctness regression outside the wording requirement. Meeting the stated requirement does not make the change safe. |
| Show the result | Keep the CLI output, the review findings and the evidence from any recheck. Explain what only the physical display can establish. | An explicit gap where required behavior is still unverified. |
| Consider a video | Explain its additional value and ask before spending the extra effort. | Optional demonstrations separate from required verification. |

**Result and limits:** A correct output stream alone does not establish that the screen shows the entire receipt.

- **Current implementation:** The [plan](../skills/deku/workflows/feature/plan/step.md#plan-verification) sets the scope, [check assignments](../skills/deku/workflows/feature/check/step.md) reach the [check method](../skills/deku/methods/check.md), and a [Correctness finding](../skills/deku/methods/review-correctness.md) goes to [correction](../skills/deku/workflows/feature/correct/step.md).

## Distinguish skipped, missing and completed independent reviews

**Intent and start:** The user asks whether a small CLI change is verified. One independent reviewer would normally cover Correctness, Specification and Standards. In one run the user skips Standards for this PR. In another, the reviewer has not responded.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Skip Standards coverage | Explain the consequence, record the user's decision and scope, and continue Correctness, Specification and the other authorized work. | A run-specific exception, not a change to repository requirements or a verified draft. |
| Receive no report | Identify which questions lack independent evidence and what prevents getting it. Preserve partial work. | No inferred waiver or successful review. |
| Receive a request for changes | Keep the completed report, account for each question it covers and assess its findings. | A correction decision rather than another missing response. |

**Result and limits:** Neither a waiver nor silence supplies an independent result. Even with all three reviews complete, an unresolved finding prevents verification.

- **Current implementation:** The [entry point](../skills/deku/SKILL.md#working-together) covers exceptions. [Review](../skills/deku/workflows/feature/review/step.md) distinguishes results and gaps.

## Correct independent findings and renew affected evidence

**Intent and start:** Reviewers flag an abbreviated time unit and a filename the CLI reads as standard input. A bot also suggests removing quotes from the path. The user has authorized local, in-scope corrections.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Decide | Assess each finding against the change and evidence. Keep the response and rationale, including rejected advice. | The coordinator owns the decision even when it delegates investigation. |
| Correct and recheck | Delegate the related corrections and wait for both to integrate before rechecking each original failure. Close on conclusive evidence, return narrow questions to the reviewer or get fresh independent judgment for broad changes. | A focused recheck of the batch. A fix report alone cannot close a finding. |
| A shared input changes | Trace effects on both PRs, even when only the Specification changed. Keep superseded results, explain each reuse in the verification record, and renew affected or obtain missing checks and review results. | Coverage tied to what changed, with any outstanding required question still assigned even if it was absent from the saved plan. |

**Result and limits:** Routine corrections need no new approval within scope. The user learns what changed and why.

- **Current implementation:** [Correction](../skills/deku/workflows/feature/correct/step.md) uses [implementation and integration](../skills/deku/workflows/feature/implement/step.md) and returns to the affected verification work.

## Stop a stalled independent correction for a decision

**Intent and start:** The importer aborted during intake when a file was missing. The approved CLI contract for a missing file is a nonzero exit status and empty stdout. The importer should show a fallback label.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Recheck the fixes | After the missing-file mapping fix lands, retry with a synthetic missing CSV file. Check the CLI and importer against their expected behavior. | Evidence that the importer finding persists. |
| Bring back the decision | Pause the stalled importer work. In the synthetic check, the CLI still exits nonzero with empty stdout, as approved. The importer should show a fallback label but still aborts after the retry. Ask whether to handle fallback in the importer or reopen the CLI contract to return a label. Recommend handling it in the importer to preserve the approved CLI behavior. | An unverified handoff for affected work, not permission to change the agreement. |

**Result and limits:** The finding stays open. The stall does not change the CLI contract or its approval.

- **Current implementation:** [Correction](../skills/deku/workflows/feature/correct/step.md) uses [Explain the finding](../skills/deku/workflows/feature/implement/changes.md#explain-the-finding) when work stalls.

## Start an independent design from an incident

**Intent and start:** A user invokes the [independent skill](../skills/deku/SKILL.md) with a rough request and a support exchange. A receipt preview exposed a member identifier. Private reconciliation still needs that column.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Find the work | Search overviews by repository and request. Once the scope is clear, ask the user to choose only if several pipelines still fit this change. Create a private workspace for new work. | The user-invoked entry point and the Feature workflow, independent of the MCP routes. |
| Investigate the incident | Identify which workflow generated the preview. Read the exchange and delivered instructions where available, note what is missing and compare with the current workflow, instructions and observed previews. | One brief workflow and model introduction, then design guidance and a method for asking questions. |
| An older workflow exposed the identifier | The original instructions are unavailable. The current rule and observed public previews omit the identifier. Note the missing original and skip looking for another preview from the retired workflow: it would not change the recommendation. Recommend stopping product work. Ask whether to stop as the next choice, even if it is the first. | A decision for the user, without a proposed fix, wording, plan or request for permission. |
| The current workflow may still expose it | The current rule requires four columns but the available previews do not show what happens for a public audience. Generate a public preview with a synthetic receipt. If it exposes the identifier, explain why the current output differs from the intended public preview. Ask the next design question without an extra approval round. | A focused check when its result could change the recommendation, then design for the confirmed gap. |
| Decide together when work is needed | Compare omitting the column with leaving it blank. Explain which difference to inspect and why. Ask separately what to do when the audience is unknown. Wait for those answers before proposing the exact wording. For a new request to show the receipt date, discuss the intended display without asking for an incident report. | Rounds of independent choices, small illustrations and a working Specification, including observable checks. |
| Review wording for the public preview | Show the proposed wording and compare the replies below for the same input. Ask whether the wording matches the agreed behavior. | A concrete difference to review without authorizing an edit. |
| Change the method for this run | Explain the consequences of an explicit exception. Record its scope and what remains unchecked. | Advice for this pipeline, not new defaults, permission or evidence of skipped work. |

Check the previews below because the public reply must omit the member identifier column, not leave it blank.

**Input:** “Show a public preview for a May 7 receipt for a mug ($12), member ID DEMO-17.”

| Current reply (observed in this scenario) | Intended reply (illustrative) |
| --- | --- |
| Date: May 7; Item: mug; Total: $12; Member ID: DEMO-17 | Date: May 7; Item: mug; Total: $12 |

**Result and limits:** A recommendation to stop product work does not close the pipeline. If the user agrees to stop, [start early closure](#end-product-work-when-no-change-is-needed). Evidence that does not justify a change does not prove the old problem cannot recur. The private records distinguish decisions, open questions and evidence. To investigate a confusing question later, follow the exchange to the actual guidance and its revision or preserved wording. A reference alone does not establish that the agent read it.

- **Current implementation:** The [entry point](../skills/deku/SKILL.md) selects the [workflow](../skills/deku/workflows/feature/workflow.md). [Design](../skills/deku/workflows/feature/design/step.md) selects [questions](../skills/deku/methods/ask-questions.md); [Workspace](../skills/deku/shared/workspace.md) covers records and provenance. The agent performs the work, without server enforcement.

## Agree on an independent design and stop

**Intent and start:** The user has settled the export behavior and proposed checks and wants to close the conversation without starting implementation.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Check the written design | Give a fresh reader the Specification and repository access without briefing it on the answers. Resolve gaps and take consequential choices back to the user. | An independent reader's method, distinct from a recommendation to change sessions. |
| Seek agreement | Public receipt exports omit the member-ID column. Private exports keep it for reconciliation. Explain the review change: leaving the column blank triggered a warning for the public consumer. Link the Specification and present the whole design, including scope, acceptance conditions, engineering choices, assumptions, delegated decisions and checks. Ask for design agreement. Only if one PR looks likely, explain why and ask separately about permission to implement once the plan is approved or delegated. | One agreement on the presented version. Otherwise the execution question waits for a proposed PR split. |
| Record the answer | Preserve the actual answer, its conditions and the version it covers. Link a submitted form to its call; an interrupted form settles nothing. | Separate records of agreement and any explicit execution permission. |
| Leave or stay | Save the next action. Recommend a fresh session for planning and give a request to copy. Let the user continue here instead. | A voluntary handoff. No fresh planning conversation is required. |

**Result and limits:** The user can leave with nothing running. Neither agreement nor a change of session grants execution permission.

- **Current implementation:** [Design agreement](../skills/deku/workflows/feature/design/step.md#agree-on-the-design), [fresh reader](../skills/deku/methods/read-specification.md), [workspace evidence](../skills/deku/shared/workspace.md) and [session handoff](../skills/deku/shared/handoff.md) guide the agent.

## Plan an independent change here or in a new session

**Intent and start:** The design for renaming a packing label is agreed. The user wants a plan for `parcels` without retelling the discussion.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Find the agreement | Search active overviews by repository and request. If both a wording change and a printer change fit, show names and progress and wait for a choice. | A searchable index and a route to the selected workflow. |
| Continue here instead | Use the same saved Specification, decisions and permissions. | A voluntary session change, not a second design interview. |
| Show the review scope | Design settled the change from `Package` to `Parcel` on the packing label. Propose one PR against `main` to update the packing label template. Check that the packing label says `Parcel` and the receipt label stays unchanged. Explain dependencies and distinguish human review order from implementation, merge and deployment. | Guidance for the fewest reviewable PRs, including nested groups across repositories. |
| Explain the handoff | After release, the supervisor must recycle the printer and print a test label. Explain who restores the last good release if that fails. | Instructions for manual and irreversible steps, including limits on recovery and unattended work. |

**Result and limits:** The user can consider the whole plan before deciding whether to start. Including the printer operation in the plan does not authorize it.

- **Current implementation:** The [entry point](../skills/deku/SKILL.md) selects the [workflow](../skills/deku/workflows/feature/workflow.md). [Planning](../skills/deku/workflows/feature/plan/step.md) uses the agreed records.

## Authorize independent work within limits

**Intent and start:** The user wants to approve the packing label plan, delegate the split conditionally or start work. The Specification and its agreed checks are unchanged.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Approve just the plan | Save the actual reply against the proposed plan. Leave execution undecided. | Separate decisions, even for one expected PR. |
| Approve and start together | Record both decisions and their limits from one reply. | A check against the design revision, assumptions, PR plan and original answers before dispatch. |
| Delegate the split | Check that the plan fits the delegated scope and that execution is authorized separately. Reuse both decisions on return. | No repeat approval for a change of session. |
| An answer is missing, interrupted or out of scope | Recover evidence or ask only for the missing decision. Hold affected work. | Neither a submitted proposal nor an interrupted form is permission. |

**Result and limits:** Only work covered by both decisions can start. Authorization does not supply a missing worker or waive a check.

- **Current implementation:** [Plan agreement and execution permission](../skills/deku/workflows/feature/plan/permission.md) applies during planning and again before [assignment](../skills/deku/workflows/feature/implement/step.md).

## Hand off one independent Internal ticket

**Intent and start:** The user delegated a single PR against `main` touching only `pack.sh` and authorized local implementation and verification under that condition. A new session can use native agents.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Resume | Check the original answers, current base and prerequisites. Give a worker the ticket, applicable originals, limits, method and check ownership. | The worker reads Workspace before starting. |
| Receive the worker's result | The worker saves the result before replying. The first private reply describes the `pack.sh` change, gives exact starting and resulting revisions and other inputs, and links the evidence. | The reply flags both gaps: the archive omits an empty directory and the restore check is unfinished. |
| Inspect the result | Check the source change, artifact and evidence yourself. Return the ticket and confirm the correction and restore check before integration. | A worker result separate from integration. |
| Integrate locally | Have a fresh agent integrate into a private working branch and verify the result. Check the actual target and evidence before marking the ticket integrated. | A separate integration method and instructions for tracing dispatches and returns. |

**Result and limits:** The coordinator owns the handoff. Confirmed local integration is not PR verification, publication or merge into the protected base.

- **Current implementation:** [Coordination](../skills/deku/workflows/feature/implement/step.md) selects [assignment preparation](../skills/deku/workflows/feature/implement/assignments.md), [implementation](../skills/deku/methods/implement.md) and [integration confirmation](../skills/deku/workflows/feature/implement/integration.md). [Workspace](../skills/deku/shared/workspace.md) covers the evidence chain.

## Coordinate independent work and release dependencies

**Intent and start:** A user wants two team labels reviewed together, then a scoreboard layout that depends on both. The labels have different maintainers. The user authorizes local work and leaves assignment decisions to the coordinator.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Plan the change | Map both independent label tickets to the first PR and the dependent layout ticket to the second. | An Internal-ticket graph separate from human review order. |
| Dispatch | Refine the tickets against the integrated base. Run both workers in parallel with separate checkouts and checks. | Agent-owned sizing within each PR, with room for investigation, review and correction. |
| Integrate | Inspect each source and its evidence. Assign a fresh integrator for each change, one at a time into the labels branch. Check what actually landed. | Separate assignment and integration status, exact source and target revisions and a method for resolving or escalating conflicts. |
| Release layout work | Verify both labels together and supply the confirmed revision. If PR branches still need construction, delegate each to a fresh agent and check the planned diffs and bases. | Review boundaries that survive integration on a shared working branch. |
| Labels come from different repositories instead | Integrate independent targets concurrently. Track each repository's PR, branches and revision pair. Verify the exact combination before releasing the dependent work. | A missing or incompatible change keeps the dependency open even when both workers report success. |

**Result and limits:** The coordinator can release the layout ticket on verified prerequisites. This is not a verified PR or a user merge.

- **Current implementation:** [Planning](../skills/deku/workflows/feature/plan/step.md#map-internal-tickets-for-execution), [dispatch](../skills/deku/workflows/feature/implement/step.md), [confirmation](../skills/deku/workflows/feature/implement/integration.md) and the [integrator's method](../skills/deku/methods/integrate.md) guide the agents.

## Hand off with a disputed integration

**Intent and start:** The home label worker reports integration, but its source change exists only on the worker branch. The current conversation has little room for the next assignment.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Reconcile the report | Check the source, artifact, evidence and target. Record that the label passed its own check but is absent from the target. | A dependency gate based on actual integration. |
| Recommend a fresh session | Save the graph, evidence and pending work. Explain why a fresh context would help and give the user a request to copy. | A voluntary handoff without a fixed threshold. |
| The user stays | Delegate just the home integration as requested. Confirm the result and retain the other pauses. | Continuing authority and coordination in the same session. |

**Result and limits:** The home label can be confirmed without releasing layout work. The other label and combined check are still missing.

- **Current implementation:** [Coordination](../skills/deku/workflows/feature/implement/step.md) uses [Session handoff](../skills/deku/shared/handoff.md) and [integration confirmation](../skills/deku/workflows/feature/implement/integration.md).

## Adjust the PR split within delegation

**Intent and start:** The launch desk asks to move a format comment into the layout PR. In another variant, maintainers request separate label PRs. The user delegated the larger split and authorized work under it only for different maintainers.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Move the comment | Confirm the reviewer, behavior boundaries, order, delivery strategy and permission are unchanged. Record and explain the move. | A decision based on review and delivery impact, not line count. |
| Different maintainers | Verify ownership, update the plan and prepare independent label assignments under the existing grant. | Separate checks of delegation and execution permission. |
| Same maintainer | Hold affected work. Present the revised review boundaries and ask for plan agreement and renewed permission. | The original grant stops at its condition. |
| User agrees only to the revised plan | Keep the assignments paused. Ask for the missing execution decision. | No repeat approval of the unchanged Specification. |

**Result and limits:** The agent can resize tickets without changing the user's review agreement. Renewed permission still respects timing limits.

- **Current implementation:** [PR split adjustments](../skills/deku/workflows/feature/implement/changes.md#the-design-still-holds) use the [permission check](../skills/deku/workflows/feature/plan/permission.md).

## Revisit a failed design assumption

**Intent and start:** An itinerary interviewer resumes with “Should we keep both?” The approved design assumes saved comparisons contain the destinations. A check of the opening question is independent.

| Moment | User agent | Deku supplies |
| --- | --- | --- |
| Reproduce the report | Run the opening check while investigating saved comparisons and the resumed exchange. | Independent checks continue while affected work waits. |
| The alternatives are missing | The original report was “Should we keep both?” In a separate synthetic test, expect the resumed exchange to compare Lyon and Ghent. Neither name is recoverable from the saved comparison. Compare retaining more context for future saves with narrowing the promise for incomplete old saves and offering to restart. Recommend narrowing the promise: new fields cannot recover missing names. | A decision based on the test and its limits. The opening check is unaffected. |
| The user chooses unchanged storage | Revise the affected behavior and checks. Bring the revised design and any changed plan back for agreement and ask for execution permission. | One reply can settle all three decisions. |

**Result and limits:** The original permission does not cover changed behavior. Keep the independent result and identify exactly what may resume.

- **Current implementation:** [Design changes](../skills/deku/workflows/feature/implement/changes.md#the-design-changes) call for [question guidance](../skills/deku/methods/ask-questions.md) and [Specification agreement](../skills/deku/workflows/feature/design/step.md#agree-on-the-design).

## Route by task and group related PRs

**Illustrative input:** `/skill:deku` followed only by links to `receipts#81`, `display#12` and `labels#9`. The first two depend on the same receipt format; the third changes an unrelated label. One PR Review overview matches the receipt stack and another matches `labels#9`. An active Feature overview also mentions `receipts#81`.

| User request or choice | Expected response |
| --- | --- |
| Supply the bare links | The descriptions and dependency links group `receipts#81` with `display#12` and leave `labels#9` on its own. Propose those groups without opening diffs or source. Recommend including `exports#5`: checking another reader adds work but could catch a format mismatch. Keep it as context until the user agrees. |
| Confirm the two stacks as proposed | Resume each stack's own workspace and link the user's confirming reply in each. If two PR Review overviews fit the receipt stack, wait for the user's choice before opening either workspace. Proceed with `labels#9`. |
| “Address the review feedback on `receipts#81` instead” | Select Feature and its matching overview. The PR Review decisions grant no authority to edit the code. |
| “Where did we get to on the review of `receipts#81`?” | Select its PR Review workspace by task. Observe and report, including what is unknown. Do not start a smoke check, dispatch reviewers or change pending work. |

[Workflow selection](../skills/deku/SKILL.md#select-the-workflow) and [scope confirmation](../skills/deku/workflows/pr-review/scope/step.md) keep the tasks distinct.

## Choose review depth after the briefing

**Illustrative alternatives:** The user confirmed the receipt and display stack. Its two PRs must agree on the receipt format.

| Smoke evidence | Expected response |
| --- | --- |
| The display PR calls a reader that neither PR implements | Explain the blocker and hold deeper review. If the user chooses smoke only, discuss the blocker and invite manual feedback without dispatching reviewers or asking about automatic findings. The user can consider posting, wait for a fix or finish without posting. |
| During smoke-only discussion, a test could show whether the reader is missing at runtime | Explain the proposed test and ask permission before running PR code. |
| The reader exists, but the only concern is old receipts during rollout | Agree to focus on backward compatibility and leave other behavior out. Keep the applicable axes: Correctness checks the reader, Specification checks rollout requirements and Standards checks the repository's compatibility conventions. Carry these axes and the agreed behavior exclusions to Discussion. A missing Standards result remains a gap; excluded behavior needs no waiver. |
| The main path is intact and a CI job failed because a runner disk filled | Explain the failed job and the limit it leaves. Start one reviewer for each of Correctness, Specification and Standards across the stack without asking again. Give each the exact head and target inputs. Ask before running PR code if a check could materially improve confidence. |
| The exact target revision of `receipts#81` is unavailable | Hold review of that PR and any cross-PR work that needs it. Dispatch only separable work on `display#12` with exact pins and readable required originals. Keep valid earlier evidence. Report the missing work within scope, not as an exclusion or a complete stack review. |

[Briefing](../skills/deku/workflows/pr-review/brief/step.md) sets depth. [Execution permission](../skills/deku/workflows/pr-review/workflow.md#execution-permission) and [Discussion](../skills/deku/workflows/pr-review/discuss/step.md) apply at every depth.

## Show independent findings when the user is ready

**Illustrative exchange:** The user wants to read the display diff first. The reviewer's private completion report includes a Correctness finding while the user is still reading.

| User request or choice | Expected response |
| --- | --- |
| “Where did we stop?” after a session handoff | Use the new status request. Read saved progress and verification first, then check the user's original choices against the current stack. Report the smoke result, review progress and gaps. Keep the Correctness finding private while manual review is open. Stop after answering. |
| Context compacts during that status request. The host snapshot shows a newer receipt head but lacks its diff | Stay in [read-only recovery](../skills/deku/workflows/pr-review/recovery.md#reconcile-the-stack). Record the observed head and changed coverage in verification. Update progress and the overview. Report which results cover the old pair and which interactions need another review. Keep the finding private. “I need the new diff to refresh the smoke check. I can read PR diffs and existing check results. I can't run code or post or edit reviews. I'll resume only when you ask.” |
| “Walk me through the receipt reader.” | Follow the source path and answer without exposing the held finding or loading Discussion. Silence about disclosure is not a skip. |
| “Show me the Correctness result now; I'm still looking at the rest.” | Share the available result covered by the request. Keep manual review open. |
| “I'm done. I left one comment on the PR, and my question here was private.” | Show the remaining independent findings without asking again. Account for the published comment without reposting it and keep the private question out of the proposal. |
| “I'll skip my own review.” | If the user skips instead, share the available independent findings without another confirmation. |

[Manual review and disclosure](../skills/deku/workflows/pr-review/review/step.md#manual-review-and-disclosure) govern what can be shown.

## Authorize only part of a review

**Illustrative proposal:** On `receipts#81`, use Request changes with the summary “Keep reading receipts written before this rollout.” On `display#12`, use Comment with a new inline note. The host can only submit the second note together with an existing pending comment. The assigned Standards report is missing.

| User request or choice | Expected response |
| --- | --- |
| “That finding looks right.” | Agreement with a finding posts nothing. Explain what confidence is missing without the Standards result. |
| “Waive Standards for this stack.” | Record the waiver, without treating it as coverage or permission to post. |
| “Submit only the Request changes review on `receipts#81` as shown.” | Save the exact shown text, destination and verdict with the scoped reply, using durable originals or private exact copies. Even in this session, take the exclusive claim before reading progress and verification for preflight. After preflight, submit only that review and confirm it on the host. Leave `display#12` untouched. |
| “Add the note on `display#12` to my pending review, but don't post the old comment.” | Account for the full bundle, then add only the authorized note if the operation leaves it pending. Hold if an existing comment is inaccessible. If later asked to post just the new note, stop if the host would also publish the old one. |
| Two sessions read the same pending version before adding the one authorized note | Require the host to match that version in the write or guarantee at most one addition across sessions without overwriting text. Otherwise leave the review unchanged. |
| The user edits a pending comment after authorizing a replacement | Keep the user's newer text. Show what changed and seek fresh authorization if they still want the edit. Even if a fresh read matches, hold if the write could overwrite a later change. |
| “Submit both pending comments on `display#12` as shown.” | Bind submission to the exact authorized bundle and inline locations. If the host can only submit whatever is pending at call time, hold even if a fresh read matches what the user approved. |

[Pending edits](../skills/deku/workflows/pr-review/publish/pending.md) and [publication](../skills/deku/workflows/pr-review/publish/step.md) have separate permissions.

## Review a stack with different audiences

**Illustrative case:** `receipts#81` is public and the related support PR is private. A private support note identifies a test store and supplies a recipe for reproducing a receipt failure. The public diff is enough to explain why old receipt files will no longer open. The user's pending public comment includes an internal link whose sharing status is unknown.

- Draft the public finding from the public diff without naming the store or linking internal material. Give any fresh writer the exact PR and comment location, the public audience, the shareability decision and the applicable guidance and sources. Check the private PR's audience separately.
- Show the pending comment to the user privately without changing it. Hold the public submission until the audience issue is resolved and the exact text to post is authorized. An independent authorized submission on the private PR can proceed if it passes its own checks.

[Drafting for each audience](../skills/deku/workflows/pr-review/discuss/proposal.md#write-for-each-pr) and [pending review](../skills/deku/workflows/pr-review/publish/pending.md) apply even when both PRs share a finding.

## Recover a partial submission and follow up later

**Illustrative alternatives:** The user authorized separate reviews on both receipt PRs. `receipts#81` is confirmed posted. The evidence below describes different ways the second submission can be held, not a guarantee of host behavior.

| User request or host evidence | Expected response |
| --- | --- |
| “What posted?” | Reconcile with the host without claiming publication or sending anything. Link the confirmed Request changes review on `receipts#81`. Report what remains unsent or unknown on `display#12`. |
| Two sessions try to continue publication before either records the next attempt | Only the session that takes the exclusive local claim can proceed to preflight and send. The other holds. An abandoned claim can be recovered only after ownership is resolved, and the next owner still reconciles every unresolved attempt before sending. |
| On return before the first attempt for `display#12`, only the proposal version and approval reply survive | The current pending text does not establish what the user saw. Show the exact proposal again and get fresh authorization before attempting submission. |
| “The connection dropped. Check what happened first.” An attempt for `display#12` was recorded before the call. There is no response or visible post | Reconcile the attempt and stop. The record cannot show whether the call ran or is still in flight. Leave its outcome unknown. Do not retry on absence alone. |
| “Resume submission.” The new `receipts#81` head removes the reader `display#12` needs | Under the exclusive claim, reconcile from the checkpoint. Refresh the affected smoke check and share the result immediately. Pause before sending reviewers back. Discuss reporting the blocker, waiting for a fix or proceeding. Hold the affected submission for fresh authorization. |
| Before the second attempt, a changed receipt contract invalidates the evidence behind the authorized `display#12` comment, even though its proposed text and location are unchanged | Hold the second submission. Renew the affected review evidence and conclusions across both PRs, record any remaining gap and update the proposal before asking for fresh authorization. Keep the first confirmed outcome; never repeat it. |
| “Check the author's fix against the original findings.” | Reuse unaffected results and reassess the changed path. Report which findings remain. Follow-up does not resume submission, even if some permission still applies. |
| “That's enough. Close the review without posting the rest.” | Record the outcome and remaining pending work, and follow the private closure choices. Leave the host unchanged. No merge is needed. |

[Recovery](../skills/deku/workflows/pr-review/recovery.md) separates observation and renewal from [publication](../skills/deku/workflows/pr-review/publish/step.md). [Closure](../skills/deku/workflows/pr-review/close/step.md) leaves the decision with the user.
