// scripts/build-site.js
// Builds the folder "site/" that GitHub Pages publishes:
//   site/index.html  -> landing page showing the TESTED COMMIT ID
//   site/report/     -> the Playwright HTML report
// Run only by the deploy job, so it exists only for green runs on main.
const fs = require('fs');
const path = require('path');

const reportDir = path.resolve(process.argv[2] || 'playwright-report');
const siteDir = path.resolve(process.argv[3] || 'site');

if (!fs.existsSync(path.join(reportDir, 'index.html'))) {
  console.error(`No report found at ${reportDir}`);
  process.exit(1);
}

const sha = process.env.GITHUB_SHA || 'local-run';
const shortSha = sha.slice(0, 7);
const repo = process.env.GITHUB_REPOSITORY || 'local/repo';
const server = process.env.GITHUB_SERVER_URL || 'https://github.com';
const runId = process.env.GITHUB_RUN_ID || '';
const commitUrl = `${server}/${repo}/commit/${sha}`;
const runUrl = runId ? `${server}/${repo}/actions/runs/${runId}` : '';
const builtAt = new Date().toISOString();

fs.rmSync(siteDir, { recursive: true, force: true });
fs.mkdirSync(siteDir, { recursive: true });
fs.cpSync(reportDir, path.join(siteDir, 'report'), { recursive: true });

// Plain-text copy of the commit id (easy to check with curl)
fs.writeFileSync(path.join(siteDir, 'commit.txt'), `${sha}\n`);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>SauceDemo Test Report</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body { font-family: system-ui, sans-serif; max-width: 640px; margin: 4rem auto; padding: 0 1rem; color: #1f2937; }
    h1 { margin-bottom: .25rem; }
    .card { border: 1px solid #d1d5db; border-radius: 8px; padding: 1.25rem; margin: 1.5rem 0; }
    code { background: #f3f4f6; padding: .15rem .4rem; border-radius: 4px; font-size: 1.05rem; }
    .btn { display: inline-block; background: #2563eb; color: #fff; padding: .6rem 1.1rem; border-radius: 6px; text-decoration: none; }
    td { padding: .3rem 1rem .3rem 0; vertical-align: top; }
  </style>
</head>
<body>
  <h1>SauceDemo Test Report</h1>
  <p>Published automatically after the main branch passed all 15 tests.</p>
  <div class="card">
    <table>
      <tr><td><strong>Tested commit ID</strong></td><td><code id="commit-id">${sha}</code> (short: <code>${shortSha}</code>)</td></tr>
      <tr><td><strong>Commit</strong></td><td><a href="${commitUrl}">${commitUrl}</a></td></tr>
      ${runUrl ? `<tr><td><strong>Workflow run</strong></td><td><a href="${runUrl}">${runUrl}</a></td></tr>` : ''}
      <tr><td><strong>Built at (UTC)</strong></td><td>${builtAt}</td></tr>
    </table>
  </div>
  <p><a class="btn" href="report/index.html">Open the HTML test report</a></p>
</body>
</html>
`;
fs.writeFileSync(path.join(siteDir, 'index.html'), html);

console.log(`Site built in ${siteDir} for commit ${sha}`);
