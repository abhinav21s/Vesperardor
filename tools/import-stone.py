"""Fetch only Poly Haven CC0 material maps and a cliff survey. Offline build step."""
import json, pathlib, urllib.request, concurrent.futures
base=pathlib.Path('tools/stone-source')
base.mkdir(exist_ok=True)
def get(url):
    assert url.startswith(('https://dl.polyhaven.org/','https://api.polyhaven.com/'))
    return urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Vesperardor local asset importer'}), timeout=50).read()
def asset(name):
    manifest=json.loads(get('https://api.polyhaven.com/files/'+name))
    if name.startswith('coastal_cliff'):
        data=manifest['gltf']['1k']['gltf']
        print(name,data['url'],data['size'],list(data.get('include',{})),flush=True)
        files={name+'.gltf':data,**data.get('include',{})}
    else:
        files={name+'_'+k+'.jpg':manifest[k]['1k']['jpg'] for k in ['Diffuse','nor_gl','arm']}
    for filename,data in files.items():
        path=base/filename
        assert path.resolve().is_relative_to(base.resolve())
        if path.exists() and path.stat().st_size==data['size']:continue
        path.parent.mkdir(exist_ok=True,parents=True)
        raw=get(data['url'])
        assert len(raw)==data['size']
        path.write_bytes(raw)
        print(filename,len(raw),flush=True)
with concurrent.futures.ThreadPoolExecutor(3) as pool:
    list(pool.map(asset,['rock_face','monastery_stone_floor','byzantine_stone_wall','coastal_cliff_02']))
