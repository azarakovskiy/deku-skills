# Checks

## Check safety

Pass these safety instructions to every delegate who might set up or run a check.

If setup or a check could reach real data, installations or services instead of test resources, or you’re unsure, follow [Isolation](isolation.md#isolation) before the first risky action.

Expected probe denials aren’t incidents. On unexpected access, even a blocked attempt, stop the check and immediately alert the coordinator, or the user if you’re coordinating. Follow [Incident handling](isolation.md#incident-handling).

Coordinators: tell the user promptly about incidents, including those reported by delegates. Explain what happened and what’s unknown without sharing sensitive details. Report reruns separately.

## Assigned verification

Set up the checks and fixtures. Use logs to diagnose failures. Retry only when permitted. Run assigned rechecks.

Run the assigned checks and demonstrate the agreed behavior through the chosen interfaces on the assigned revisions.

Choose evidence that shows the user the change works as agreed. Consider the risk and how hard mistakes are to spot. A focused check may suffice for a small correction. For a substantial feature, demonstrate the important scenarios, failure cases and interactions.

Prefer direct observations from verification itself. Keep actual exchanges for instructions, failing and passing cases for behavior, or screenshots for visual changes. If a format is unavailable, use another that demonstrates the result. If the behavior can't be verified, report the gap.

Before spending substantial extra effort on an optional demonstration such as a video, have the coordinator explain its value and ask whether the user wants it. Continue required verification.

Compare the steps and results with what was required. Report each mismatch as a failure, even if the output looks right or other checks pass. Show what you expected, what happened and a link to the evidence.

From your first report, briefly show what you observed and what it means. Make the result clear without setup files or full logs.
