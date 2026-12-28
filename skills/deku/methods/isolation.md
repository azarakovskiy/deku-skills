# Isolation

Before the first risky action, identify what the test must not reach. Use harmless probes through the same access paths to show those resources are unreachable and the test can’t change the source.

Before running the check, confirm the test can use the intended revision and fixtures. Include the proof in your first report.

If proof is missing at either step, stop there. Report the gap and leave the check pending.

## Incident handling

Exclude the run. Record what was attempted, what was read or changed and what’s still unknown. Keep the incident separate from any rerun. Before a permitted retry, follow [Isolation](#isolation).
