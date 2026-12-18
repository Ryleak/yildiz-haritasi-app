"""GeoNames şehir dizinini oluşturmak için python data.py. Üretim sırasında gerekmez."""
import json, zipfile, io, urllib.request as http, pathlib
def cache(name,url):
 p=pathlib.Path('.work',name)
 p.parent.mkdir(exist_ok=True)
 if not p.exists():http.urlretrieve(url,p)
 return p
def dump(name,obj):
 pathlib.Path('src',name+'.json').write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':')),encoding='utf8')
def rows(n,key):
 z=zipfile.ZipFile(cache(key+'.zip','https://download.geonames.org/export/dump/'+n+'.zip'))
 return [l.decode().strip().split('\t') for l in z.open(n+'.txt')]
tr=rows('TR','TR')
admin={x[10]:x[1] for x in tr if x[7]=='ADM1'}
cities=rows('cities15000','cities')
cities.extend(x for x in tr if x[6]=='P' and (x[7].startswith('PPLA') or int(x[14])>=2000))
centers=json.loads(pathlib.Path('src/places.json').read_text(encoding='utf8'))
result={}
for r in sorted(cities,key=lambda r:(r[7] not in ['PPLC','PPLA'], -int(r[14]))):
 if r[17] and r[8]:
  name=r[1]
  # Special names commonly used in Turkish
  if r[8]=='TR' and r[7] in ('PPLC','PPLA'): name={'İstanbul':'İstanbul','Istanbul':'İstanbul','Afyonkarahisar':'Afyonkarahisar'}.get(name,name)

  v=[name,r[8],round(float(r[4]),5),round(float(r[5]),5),r[17],admin.get(r[10],'') if r[8]=='TR' else '']
  if name in centers and abs(v[2]-centers[name][0])<.08 and abs(v[3]-centers[name][1])<.08:v[2:4]=centers[name]
  result[r[0]]=v
dump('cities',list(result.values()))
geo=json.loads(cache('land.geojson','https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson').read_text(encoding='utf8'))
dump('coast',''.join('M'+' '.join(f'{x:.2f},{-y:.2f}' for x,y in ring)+'Z' for f in geo['features'] for ring in f['geometry']['coordinates'] if max(y for x,y in ring)>-70))
print(len(result),'cities')
