// The trusted caller selects every resource. Never follow a URL, ref or path
// supplied in a response, including pagination links and links in comments.
import { createHash } from 'node:crypto';

export function requireValid(condition) {
  if (!condition) throw new Error('Invalid review input or incomplete response');
}

export function onlyKeys(object, keys) {
  requireValid(object && typeof object === 'object' && !Array.isArray(object)
    && Object.keys(object).every(key => keys.includes(key)));
}

export const digest = data => createHash('sha256').update(JSON.stringify(data)).digest('hex');
const positive = value => Number.isSafeInteger(value) && value > 0;
const sha = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const segment = value => typeof value === 'string' && /^[a-zA-Z0-9._-]+$/.test(value)
  && value !== '.' && value !== '..';

export async function readJSON(stream, maxBytes) {
  const chunks = [];
  for await (const chunk of stream) {
    maxBytes -= chunk.length;
    requireValid(maxBytes >= 0);
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function validate(pull, scope) {
  onlyKeys(pull, ['repo', 'number', 'sources', 'issues', 'baseFiles', 'pin']);
  requireValid(typeof pull.repo === 'string' && pull.repo.split('/').length === 2
    && pull.repo.split('/').every(segment) && positive(pull.number));
  const sources = scope ? ['description'] :
    ['description', 'files', 'comments', 'inline', 'reviews', 'checks', 'status'];
  requireValid(Array.isArray(pull.sources) && pull.sources.every(s => sources.includes(s))
    && new Set(pull.sources).size === pull.sources.length);
  const { issues = [], baseFiles = [] } = pull;
  requireValid(Array.isArray(issues) && issues.every(positive) && issues.length <= 10);
  requireValid(Array.isArray(baseFiles) && baseFiles.length <= (scope ? 0 : 10)
    && baseFiles.every(file => typeof file === 'string' && file.split('/').every(segment)));
  if (scope) return requireValid(!Object.hasOwn(pull, 'pin'));
  onlyKeys(pull.pin, ['head', 'base', 'target']);
  requireValid(sha(pull.pin.head) && sha(pull.pin.base) && typeof pull.pin.target === 'string'
    && /^[a-f0-9]{64}$/.test(pull.pin.target));
}

async function github(path, budget) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'deku-review' };
  const token = process.env.DEKU_GITHUB_READ_TOKEN;
  if (token) headers.Authorization = 'Bearer ' + token;
  const response = await fetch('https://api.github.com/repos/' + path, {
    method: 'GET', headers, redirect: 'error', signal: AbortSignal.timeout(30_000),
  });
  requireValid(response.status === 200);
  const data = await readJSON(response.body, budget.remaining);
  budget.remaining -= Buffer.byteLength(JSON.stringify(data));
  return data;
}

function metadata(pr, pull) {
  requireValid(pr.number === pull.number && pr.base.repo.full_name.toLowerCase() === pull.repo.toLowerCase()
    && sha(pr.head.sha) && sha(pr.base.sha) && typeof pr.base.ref === 'string' && pr.base.ref.length > 0);
  // Bind the receipt to the repository, PR and target without returning a branch name as text.
  const pin = { head: pr.head.sha, base: pr.base.sha, target: digest([pull.repo, pull.number, pr.base.ref]) };
  if (pull.pin) requireValid(Object.keys(pin).every(key => pin[key] === pull.pin[key]));
  return pin;
}

async function collect(pull, budget) {
  const { repo, number, sources } = pull;
  const get = path => github(repo + '/' + path, budget);
  const path = 'pulls/' + number;
  const pr = await get(path);
  const pin = metadata(pr, pull);
  const evidence = { repo, number, pin, targetBranch: pr.base.ref, sourceBranch: pr.head.ref, state: pr.state };
  if (sources.includes('description')) Object.assign(evidence, { title: pr.title, body: pr.body });

  const paths = {
    files: path + '/files',
    comments: 'issues/' + number + '/comments',
    inline: path + '/comments',
    reviews: path + '/reviews',
    checks: 'commits/' + pin.head + '/check-runs',
    status: 'commits/' + pin.head + '/status',
  };
  for (const source of sources) {
    if (source === 'description') continue;
    const items = [];
    for (let page = 1; ; page++) {
      const data = await get(paths[source] + '?per_page=100&page=' + page);
      const batch = source === 'checks' ? data.check_runs : source === 'status' ? data.statuses : data;
      requireValid(Array.isArray(batch) && batch.length <= 100);
      items.push(...batch);
      if (batch.length < 100 || items.length === data.total_count || page === 30) {
        if (source === 'checks' || source === 'status') requireValid(data.total_count === items.length);
        else if (source === 'files') requireValid(pr.changed_files === items.length);
        else requireValid(batch.length < 100);
        break;
      }
    }
    evidence[source] = items;
  }
  evidence.issues = [];
  for (const id of pull.issues ?? []) {
    const issue = await get('issues/' + id);
    requireValid(issue.number === id && !issue.pull_request);
    evidence.issues.push({ id, title: issue.title, body: issue.body });
  }
  evidence.baseFiles = [];
  for (const file of pull.baseFiles ?? []) {
    const data = await get('contents/' + file + '?ref=' + pin.base);
    requireValid(data.type === 'file' && data.encoding === 'base64' && data.path === file);
    evidence.baseFiles.push({ file, text: Buffer.from(data.content, 'base64').toString('utf8') });
  }
  const current = await get(path);
  requireValid(digest(metadata(current, pull)) === digest(pin) && pr.updated_at === current.updated_at);
  return evidence;
}

export async function capture(pulls, scope) {
  requireValid(Array.isArray(pulls) && pulls.length > 0 && pulls.length <= 10);
  for (const pull of pulls) validate(pull, scope);
  const evidence = [];
  const budget = { remaining: 8_000_000 };
  for (const pull of pulls) evidence.push(await collect(pull, budget));
  return evidence;
}
