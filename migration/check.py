"""Check dist/ against routes.csv and the GitBook articles at 51ddf6f. Delete at cutover.

    npm run build
    pip install beautifulsoup4
    python migration/check.py          # routes, links, images, components, exports, wording
    python migration/check.py --live   # also heading anchors against the live GitBook site

Exits 1 on a missing route or export, broken link or image, or leftover markup. Wording
differences are only printed: later edits to the pages show up there too.
"""
import collections
import concurrent.futures
import csv
import difflib
import html
import pathlib
import re
import subprocess
import sys
import urllib.parse
import urllib.request

from bs4 import BeautifulSoup

BASELINE = '51ddf6f'
DIST = pathlib.Path('dist')
LEFTOVERS = ('{%', '%}', 'data-view', '&#x', '.gitbook', ':::', '](', '@assets', '<figure', '**')
MASKED_SCORE = '** / **'  # literal text on the Self Review page

sys.stdout.reconfigure(encoding='utf-8')
rows = list(csv.DictReader(open('migration/routes.csv', encoding='utf-8')))
for row in rows:
    row['path'] = urllib.parse.urlparse(row['Proposed URL']).path

pages = {}
for file in DIST.rglob('index.html'):
    path = '/' + file.parent.relative_to(DIST).as_posix()
    pages['/' if path == '/.' else path] = BeautifulSoup(file.read_text(encoding='utf-8'), 'html.parser')
ids = {path: {e['id'] for e in page.select('[id]')} for path, page in pages.items()}
problems = [('missing route', row['path']) for row in rows if row['path'] not in pages]
counts = collections.Counter()


def words(text):
    text = text.translate({0x2018: "'", 0x2019: "'", 0x202F: ' ', 0xA0: ' '})
    return re.findall(r'\w+', text.lower())


def source_words(name):
    text = subprocess.run(['git', 'show', f'{BASELINE}:{name}'], capture_output=True, check=True)
    text = text.stdout.decode('utf-8').replace('\r\n', '\n')
    text = re.sub(r'^---\n.*?\n---\n', '', text, count=1, flags=re.S)
    text = re.sub(r'<th[ >].*?data-card-target.*?</th>|<td[^>]*><a href[^>]*>.*?</a></td>', '', text)
    text = re.sub(r'^\s*```\w*$|^\s*\d+\.\s', '', text, flags=re.M)
    text = re.sub(r'\{% tab title=.*?%\}|\{%.*?%\}|!\[[^\]]*\]\((<[^>]*>|[^)]*)\)', ' ', text)
    text = re.sub(r'</?(td|tr|th|p|br|figure|img|table|thead|tbody|figcaption|div|strong|a)\b[^>]*>', ' ', text)
    text = html.unescape(re.sub(r'\]\([^)]*\)', ' ', text))
    text = re.sub(r'(?<=\W)_|_(?=\W)|\\', '', text)
    return words(text.replace('[ ]', '').replace('[x]', ''))


for path, page in pages.items():
    if path == '/':
        continue
    content = page.select_one('.sl-markdown-content')
    counts['asides'] += len(content.select('.starlight-aside'))
    counts['step lists'] += len(content.select('ol.sl-steps'))
    counts['steps'] += sum(len(o.find_all('li', recursive=False)) for o in content.select('ol.sl-steps'))
    counts['tab groups'] += len(content.select('starlight-tabs'))
    counts['tabs'] += len(content.select('[role=tabpanel]'))
    counts['card grids'] += len(content.select('.card-grid'))
    counts['images'] += len(content.select('img'))
    counts['images without alt'] += sum(not i.get('alt') for i in content.select('img'))
    counts['videos'] += len(content.select('iframe'))
    counts['descriptions'] += bool(page.select_one('meta[name=description]'))
    for link in page.select('a[href]'):
        if link['href'].startswith(('http', 'mailto:')):
            continue
        target, _, fragment = link['href'].partition('#')
        target = target or path
        if target not in pages or (fragment and fragment not in ids[target]):
            problems.append(('broken link', path, link['href']))
    for element in page.select('img[src], script[src], link[rel~=stylesheet], link[rel~=icon]'):
        url = element.get('src') or element['href']
        if url.startswith('http') or not (DIST / urllib.parse.unquote(url).lstrip('/')).exists():
            problems.append(('missing or remote asset', path, url))
    if content.select_one('starlight-image-zoom-zoomable') and not page.select_one('starlight-image-zoom'):
        problems.append(('screenshot zoom is missing', path))
    text = content.get_text().replace(MASKED_SCORE, '')
    problems += [('leftover markup', path, mark) for mark in LEFTOVERS if mark in text]

# The sitemap, llms.txt and the Markdown copies each cover every page, and their links work.
SITE = 'https://instructor-help.examind.io'
paths = {row['path'] for row in rows}
sitemap = re.findall(r'<loc>(.*?)</loc>', (DIST / 'sitemap-0.xml').read_text(encoding='utf-8'))
problems += [('sitemap differs', url) for url in {SITE + path for path in paths} ^ set(sitemap)]
exports = {'/v1/readme.md' if path == '/v1' else f'{path}.md': path for path in paths}
index = re.findall(r'\]\((.*?)\)', (DIST / 'v1/llms.txt').read_text(encoding='utf-8'))
if sorted(index) != sorted(SITE + url for url in exports):
    problems.append(('llms.txt differs from the routes', len(index)))
for url, path in exports.items():
    if not (DIST / url[1:]).exists():
        problems.append(('missing Markdown', url))
        continue
    text = (DIST / url[1:]).read_text(encoding='utf-8')
    problems += [('leftover markup', url, mark) for mark in ('{%', '@assets', ':::', '](/') if mark in text]
    for link in re.findall(r'\]\(((?:%s|#)[^)]*)\)' % SITE, text):
        target, _, fragment = link.removeprefix(SITE).partition('#')
        if target and target not in exports and not (DIST / target[1:]).is_file():
            problems.append(('broken Markdown link', url, link))
        elif fragment and fragment not in ids[exports.get(target, path)]:
            problems.append(('broken Markdown anchor', url, link))
counts['Markdown pages'] = len(exports)

print(f'{len(rows)} routes, {len(pages) - 1} pages', dict(counts), sep='\n')

print('\nWording that differs from the baseline:')
for row in rows:
    if row['path'] not in pages:
        continue
    page = pages[row['path']]
    content = BeautifulSoup(str(page.select_one('.sl-markdown-content')), 'html.parser')
    for element in content.select('.starlight-aside__title, .sr-only, [role=tablist], svg, .sl-anchor-link, script, style'):
        element.decompose()
    old = source_words(row['Source'])
    new = words(page.select_one('h1').get_text() + ' ' + content.get_text(' '))
    if ''.join(old) == ''.join(new):
        continue
    for _, a, b, c, d in difflib.SequenceMatcher(None, old, new, autojunk=False).get_opcodes():
        if ''.join(old[a:b]) != ''.join(new[c:d]):
            print(f"  {row['path']}: {' '.join(old[a:b])!r} -> {' '.join(new[c:d])!r}")


def live_anchors(row):
    request = urllib.request.Request(row['GitBook URL'], headers={'User-Agent': 'Mozilla/5.0'})
    page = BeautifulSoup(urllib.request.urlopen(request, timeout=30).read(), 'html.parser')
    return row['path'], [h['id'] for h in page.select('main h2[id], main h3[id], main h4[id]')]


if '--live' in sys.argv:
    print('\nLive anchors with a different ID here:')
    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        for path, anchors in pool.map(live_anchors, rows):
            for anchor in anchors:
                if anchor not in ids.get(path, ()):
                    print(f'  {path}#{anchor}')

print(f'\n{len(problems)} problems')
for problem in problems:
    print(' ', *problem)
sys.exit(bool(problems))
