from urllib.request import urlopen
import json
from pathlib import Path
base='http://127.0.0.1:3000'
def get(path, types):
    with urlopen(base+path, timeout=10) as r:
        assert r.status==200, path
        assert r.headers.get_content_type() in types, (path, r.headers.get_content_type())
        return r.read().decode('utf-8')
index=get('/llms.txt', {'text/plain'})
slugs=json.loads(Path('content/docs/meta.json').read_text(encoding='utf-8'))['pages']
for slug in slugs:
    path='/docs.md' if slug=='index' else '/docs/'+slug+'.md'
    assert '('+path+')' in index, path
    md=get(path, {'text/markdown','text/plain'})
    assert md.startswith('# '), path
    assert 'Diagram />' not in md, path
assert 'To ensure that artificial general intelligence benefits all people of Iran.' in get('/docs/mission.md', {'text/markdown','text/plain'})
assert get('/.well-known/unipedia-docs.txt', {'text/plain'}).startswith('unipedia-docs:')
print('Verified', len(slugs), 'Markdown exports and publisher proof')
