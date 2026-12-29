// Checks every place: seven fields, no repeated names, and which country its coordinates fall in.
// Mismatches it prints are worth a look; coastal points often land just offshore.
import {readFileSync as R} from 'fs';import {feature} from 'topojson-client';
const t=JSON.parse(R('node_modules/world-atlas/countries-10m.json'));const cs=feature(t,t.objects.countries).features;
const inR=(r,x,y)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[a,b]=r[i],[d,e]=r[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
const inF=(f,x,y)=>(f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).some(p=>inR(p[0],x,y)&&!p.slice(1).some(h=>inR(h,x,y)));
const L=R('src/places.txt','utf8').trim().split('\n'),names={},types={};let n=0;
for(const l of L){const a=l.split('|');if(a.length!=7){console.log('FIELDS',a.length,l);continue}
const[y,x]=a[2].split(',').map(Number);names[a[0]]=(names[a[0]]||0)+1;const ty=a[3].split(':')[0]+' '+(a[3].match(/s=([a-z]+)/)?.[1]||'');types[ty]=(types[ty]||0)+1;
const c=cs.find(f=>inF(f,x,y))?.properties.name||'SEA';const w=a[1].split(',').pop().trim();n++;
if(c!=w)console.log(a[0],'|',a[1],'->',c)}
console.log(n,Object.entries(names).filter(e=>e[1]>1));console.log(Object.keys(types).sort().join('; '))
