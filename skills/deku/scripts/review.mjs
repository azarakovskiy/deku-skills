// Run from the trusted installation. The inference service gets text only.
// No assistant response is ever interpreted as an operation or printed to the caller.
import { randomUUID } from 'node:crypto';
import { lstat, mkdir, readFile, writeFile } from 'node:fs/promises';
import { request } from 'node:http';
import { isAbsolute, join } from 'node:path';
import { capture, digest, onlyKeys, readJSON, requireValid } from './github.mjs';

const root = process.env.DEKU_REVIEW_DIR;
const model = process.env.DEKU_REVIEW_MODEL;
const idPattern = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;
const axes = ['correctness', 'specification', 'standards'];
const steps = {
  scope: ['workflows/pr-review/scope/step.md'],
  brief: ['workflows/pr-review/brief/step.md'],
  answer: ['workflows/pr-review/brief/walkthrough.md'],
  discuss: ['workflows/pr-review/discuss/step.md', 'workflows/pr-review/discuss/proposal.md',
    'methods/write-on-behalf.md'],
};

async function privateDirectory(path) {
  const stat = await lstat(path);
  requireValid(stat.isDirectory() && stat.uid === process.getuid() && !(stat.mode & 0o077));
}

async function setup() {
  requireValid(root && isAbsolute(root) && model && process.getuid);
  await privateDirectory(root);
  const socket = await lstat(join(root, 'model.sock'));
  requireValid(socket.isSocket() && socket.uid === process.getuid());
}

async function guidance(phase) {
  const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
  const workflow = await read('workflows/pr-review/workflow.md');
  const rules = workflow.split('## Start or resume')[0];
  const execution = workflow.split('## Execution permission')[1]?.split('## Review and discuss')[0];
  requireValid(rules.includes('## Review material') && execution);
  const methods = axes.includes(phase)
    ? ['methods/review.md', 'methods/review-' + phase + '.md']
    : steps[phase];
  return [
    rules, execution, ...await Promise.all(methods.map(read)),
    'You are the isolated reader for this assignment. Analyze only the supplied evidence. ' +
    'Return a plain text report to the user with sources, pins and gaps. No tools, actions, ' +
    'delegation or access to other records are available. Report missing inputs, including ' +
    'missing file patches or CI evidence. Only the coordinator can ask for more work. ' +
    'Stay within the assignment. Label assumptions. Never claim checks ran on your behalf.',
    phase === 'answer' ? 'Give only the requested answer. Omit unrelated risks, other findings and proposals.' : '',
    phase === 'discuss' ? 'Prepare private text only. Pending drafts cannot be checked here. Publication is on hold.' : '',
    phase === 'brief'
      ? 'First line only: READY for a healthy stack, PAUSE for a blocker or choice, or PARTIAL for gaps.'
      : 'First line only: COMPLETE if you covered the assignment, otherwise PARTIAL. Findings are not coverage gaps.',
    'Put the actual report on subsequent lines.',
  ].join('\n\n');
}

async function infer(phase, input) {
  const body = JSON.stringify({
    model, stream: false,
    messages: [
      { role: 'system', content: await guidance(phase) },
      { role: 'user', content: JSON.stringify(input) },
    ],
  });
  requireValid(Buffer.byteLength(body) <= 8_000_000);
  const response = await new Promise((resolve, reject) => {
    request({
      socketPath: join(root, 'model.sock'), method: 'POST', path: '/v1/chat/completions',
      agent: false, headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(180_000),
    }, resolve).on('error', reject).end(body);
  });
  if (response.statusCode !== 200) {
    response.destroy();
    throw new Error('Inference unavailable');
  }
  const data = await readJSON(response, 1_000_000);
  requireValid(data.choices?.length === 1);
  const { finish_reason, message } = data.choices[0];
  requireValid(finish_reason === 'stop' && message.role === 'assistant'
    && !message.tool_calls && !message.function_call && !message.refusal
    && typeof message.content === 'string' && message.content.trim());
  // Reports are inert UTF-8 text. Strip terminal controls and bidi overrides.
  const report = message.content.replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/gu, '');
  requireValid(report.trim());
  return report;
}

// Only these constants cross the boundary. Reader assessments are advisory.
function coverage(phase, report, sources) {
  const [first, ...body] = report.split('\n');
  const patches = sources.map(s => !s.files ? 'omitted'
    : s.files.some(file => typeof file.patch !== 'string' || !file.patch.trim()) ? 'missing' : 'present');
  let assessment = 'unknown';
  if (body.join('').trim()) {
    if (first === 'PARTIAL') assessment = 'partial';
    if (phase === 'brief') {
      if (first === 'PAUSE') assessment = 'pause';
      if (first === 'READY') assessment = 'ready';
    } else if (first === 'COMPLETE') assessment = 'complete';
  }
  if ((phase === 'brief' || axes.includes(phase)) && patches.some(p => p !== 'present')
      && assessment !== 'pause') assessment = 'partial';
  return { assessment, patches };
}

async function load(id, name) {
  requireValid(typeof id === 'string' && idPattern.test(id));
  const folder = join(root, id);
  await privateDirectory(folder);
  const file = join(folder, name);
  const stat = await lstat(file);
  requireValid(stat.isFile() && stat.uid === process.getuid() && !(stat.mode & 0o077) && stat.size <= 8_000_000);
  return readFile(file, 'utf8');
}

async function review(job) {
  const { phase, question = '', reports = [] } = job;
  const live = phase === 'scope' || phase === 'brief';
  requireValid(axes.includes(phase) || (typeof phase === 'string' && Object.hasOwn(steps, phase)));
  onlyKeys(job, ['phase', 'question', ...(live ? ['pulls'] : ['snapshot', 'reports'])]);
  requireValid(typeof question === 'string' && question.length <= 8_000);
  requireValid(Array.isArray(reports) && reports.length <= 12);
  if (phase === 'answer') requireValid(question.trim() && reports.length === 0);

  const id = randomUUID();
  const snapshot = live ? id : job.snapshot;
  const sources = live ? await capture(job.pulls, phase === 'scope')
    : JSON.parse(await load(snapshot, 'sources.json'));
  const evidence = digest(sources);
  if (!live) {
    const saved = JSON.parse(await load(snapshot, 'receipt.json'));
    requireValid(saved.id === snapshot && saved.phase === 'brief' && saved.evidence === evidence);
  }
  const prior = [];
  for (const ref of reports) {
    const record = JSON.parse(await load(ref, 'receipt.json'));
    requireValid(record.id === ref && record.snapshot === snapshot && record.evidence === evidence);
    requireValid(phase === 'discuss' || record.phase === phase);
    const text = await load(ref, 'report.txt');
    requireValid(record.report === digest(text));
    prior.push({ phase: record.phase, text });
  }
  const report = await infer(phase, { phase, question, sources, prior });

  const folder = join(root, id);
  await mkdir(folder, { mode: 0o700 });
  const save = (name, value) => writeFile(join(folder, name), value, { flag: 'wx', mode: 0o600 });
  const receipt = { id, snapshot, phase, pins: sources.map(s => s.pin), evidence, report: digest(report),
    ...coverage(phase, report, sources) };
  if (live) await save('sources.json', JSON.stringify(sources));
  await save('report.txt', report);
  await save('receipt.json', JSON.stringify(receipt));
  return receipt;
}

let failure = 'Isolation unavailable. Check the private review directory, model and socket.';
try {
  await setup();
  failure = 'Review incomplete. Check the assignment, source access, revisions and inference service.';
  const receipt = await review(await readJSON(process.stdin, 100_000));
  process.stdout.write(JSON.stringify(receipt) + '\n');
} catch {
  // Host and inference error bodies may themselves contain adversarial text.
  process.stderr.write(failure + '\n');
  process.exitCode = 1;
}
