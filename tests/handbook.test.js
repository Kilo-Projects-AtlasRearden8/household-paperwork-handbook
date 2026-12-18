import { test, describe } from 'node:test';
import assert from 'node:assert';
import * as fs from 'node:fs';
import * as path from 'node:path';

const root = path.resolve(process.cwd());
const docsDir = path.join(root, 'docs');
const siteDir = path.join(root, 'site');

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

function exists(rel) {
  return fs.existsSync(path.join(root, rel));
}

function htmlLinks(html) {
  const links = [];
  const re = /href="([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) links.push(m[1]);
  return links;
}

function countOpenTags(html, tag) {
  const re = new RegExp(`<${tag}(\\s|>|/)`, 'gi');
  let m;
  let count = 0;
  while ((m = re.exec(html))) count++;
  return count;
}

function countCloseTags(html, tag) {
  const re = new RegExp(`</${tag}>`, 'gi');
  let m;
  let count = 0;
  while ((m = re.exec(html))) count++;
  return count;
}

function wordCount(markdown) {
  return markdown
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

describe('household paperwork handbook', () => {
  test('idea.md exists with a BUILD verdict', () => {
    assert.ok(exists('idea.md'), 'idea.md exists');
    const idea = read('idea.md');
    assert.ok(idea.includes('VERDICT: BUILD'), 'idea.md contains VERDICT: BUILD');
    for (const label of ['Problem:', 'Who:', 'Today:', 'Alternatives:', 'Why this wins:']) {
      assert.ok(idea.includes(label), `idea.md has ${label}`);
    }
  });

  test('docs directory exists with three guides', () => {
    assert.ok(exists('docs/categories.md'), 'docs/categories.md exists');
    assert.ok(exists('docs/retention-schedule.md'), 'docs/retention-schedule.md exists');
    assert.ok(exists('docs/yearly-purge.md'), 'docs/yearly-purge.md exists');
  });

  test('guides are substantive (3000+ words combined)', () => {
    const total =
      wordCount(read('docs/categories.md')) +
      wordCount(read('docs/retention-schedule.md')) +
      wordCount(read('docs/yearly-purge.md'));
    assert.ok(total >= 3000, `combined guide word count is ${total}, expected >= 3000`);
  });

  test('no stubs, TODOs, or placeholder content in docs', () => {
    for (const doc of ['docs/categories.md', 'docs/retention-schedule.md', 'docs/yearly-purge.md']) {
      const content = read(doc);
      assert.ok(!/TODO|FIXME|placeholder|Lorem ipsum|TBD/i.test(content), `${doc} has no placeholder content`);
    }
  });

  test('categories doc builds on the 15-minute weekly habit', () => {
    const content = read('docs/categories.md');
    assert.ok(/15.?minute|fifteen minute/i.test(content), 'categories doc references the 15-minute weekly habit');
  });

  test('site HTML files have balanced structural tags', () => {
    const structural = ['html', 'head', 'body', 'header', 'main', 'footer', 'nav', 'section', 'article'];
    for (const page of ['index.html', 'categories.html', 'retention-schedule.html', 'yearly-purge.html']) {
      const html = read('site/' + page);
      for (const tag of structural) {
        const open = countOpenTags(html, tag);
        const close = countCloseTags(html, tag);
        assert.strictEqual(open, close, `site/${page} has unbalanced <${tag}> tags: ${open} open, ${close} close`);
      }
    }
  });

  test('site HTML files exist', () => {
    assert.ok(exists('site/index.html'), 'site/index.html exists');
    assert.ok(exists('site/categories.html'), 'site/categories.html exists');
    assert.ok(exists('site/retention-schedule.html'), 'site/retention-schedule.html exists');
    assert.ok(exists('site/yearly-purge.html'), 'site/yearly-purge.html exists');
    assert.ok(exists('site/style.css'), 'site/style.css exists');
  });

  test('every local href in site HTML resolves to an existing file', () => {
    for (const page of ['index.html', 'categories.html', 'retention-schedule.html', 'yearly-purge.html']) {
      const html = read('site/' + page);
      const links = htmlLinks(html);
      for (const href of links) {
        if (href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:')) continue;
        const target = path.join(siteDir, href);
        assert.ok(fs.existsSync(target), `site/${page} links to ${href} which does not exist`);
      }
    }
  });

  test('site pages link to each other (working local navigation)', () => {
    const home = read('site/index.html');
    assert.ok(home.includes('href="categories.html"'), 'homepage links to categories');
    assert.ok(home.includes('href="retention-schedule.html"'), 'homepage links to retention schedule');
    assert.ok(home.includes('href="yearly-purge.html"'), 'homepage links to yearly purge');
  });

  test('README has a Usage section with copy-paste commands', () => {
    const readme = read('README.md');
    assert.ok(/^## Usage/m.test(readme), 'README has a Usage section');
    assert.ok(/```bash/.test(readme), 'README usage includes a bash code block');
    assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README credits Asdale Dynamics, LLC');
  });

  test('LICENSE has the exact copyright line', () => {
    const license = read('LICENSE');
    assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE copyright line matches exactly');
  });

  test('no .github/workflows directory', () => {
    assert.ok(!fs.existsSync(path.join(root, '.github', 'workflows')), 'no .github/workflows');
  });

  test('no secrets or API keys in files', () => {
    const secretRe = /(sk-live|sk-test|AKIA|ghp_|AIza|secret\s*=\s*["'][^"']{8,})/i;
    for (const dir of [docsDir, siteDir]) {
      for (const file of fs.readdirSync(dir)) {
        const content = fs.readFileSync(path.join(dir, file), 'utf8');
        assert.ok(!secretRe.test(content), `${dir}/${file} contains no secrets`);
      }
    }
    const rootContent = read('README.md') + read('LICENSE');
    assert.ok(!secretRe.test(rootContent), 'root files contain no secrets');
  });
});
