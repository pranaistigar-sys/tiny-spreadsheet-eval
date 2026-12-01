import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const fl=Math.floor,TR=Math.trunc;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const isE=v=>v!==null&&typeof v==='object'&&typeof v.e==='string';
const fi=x=>Number.isFinite(x)?x:{e:'#NUM!'};
function tk(s){const o=[];let a=0;R.lastIndex=0;while(a<s.length){if(/^\s*$/.test(s.slice(a)))break;R.lastIndex=a;const m=R.exec(s);if(!m)throw new Error('tok');a=R.lastIndex;if(m[1]!==undefined)o.push([0,+m[1]]);else if(m[2]!==undefined)o.push([0,m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!==undefined)o.push([1,m[3].replaceAll('$','')]);else if(m[4]!==undefined)o.push([2,m[4].toUpperCase()]);else o.push([3,m[5]])}return o}
function ps(s){const t=tk(s);let i=0;const is=v=>t[i]!==undefined&&t[i][0]===3&&t[i][1]===v,ex=v=>{if(!is(v))throw new Error('ex');i++};
const bn=(n,o)=>()=>{let a=n();while(t[i]!==undefined&&t[i][0]===3&&o.includes(t[i][1])){const p=t[i++][1];a=[5,p,a,n()]}return a};
const pr=()=>{const x=t[i++];if(x===undefined)throw new Error('end');
if(x[0]===0)return[0,x[1]];
if(x[0]===1){const q=x[1].split(':'),A=z=>[z.charCodeAt(0)-64,+z.slice(1)],a=A(q[0]);if(q[1]===undefined)return[1,a[0],a[1]];const b=A(q[1]);return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[0]===2){if(is('(')){i++;const g=[];if(!is(')')){g.push(cm());while(is(',')){i++;g.push(cm())}}ex(')');return[4,x[1],g]}if(x[1]==='TRUE')return[0,true];if(x[1]==='FALSE')return[0,false];return[6,x[1]]}
if(x[1]!=='(')throw new Error('un');const e=cm();ex(')');return e};
const un=()=>is('-')||is('+')?[3,t[i++][1],un()]:pr();
const pc=()=>{let a=un();while(is('%')){i++;a=[7,a]}return a};
const pw=bn(pc,['^']),pd=bn(pw,['*','/']),sm=bn(pd,['+','-']),cc=bn(sm,['&']),cm=bn(cc,['=','<>','<','>','<=','>=']);
const y=cm();if(t[i]!==undefined)throw new Error('trail');return y}
const dfc=(y,m,d)=>{y-=m<=2?1:0;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const cfd=z=>{z+=719468;const e=fl(z/146097),d=z-e*146097,o=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),y=d-(365*o+fl(o/4)-fl(o/100)),p=fl((5*y+2)/153),m=p+(p<10?3:-9);return[o+e*400+(m<=2?1:0),m,y-fl((153*p+2)/5)+1]};
const EP=dfc(1899,12,30);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(isE(v))return v;if(typeof v==='boolean')return v?1:0;const m=NT.exec(v);if(m===null)return{e:'#VALUE!'};return m[2]==='%'?+m[1]/100:+m[1]};
const nT=n=>n===0?'0':String(Number(n.toPrecision(15)));
const toT=v=>{if(typeof v==='string')return v;if(v===null)return'';if(isE(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return nT(v)};
const toB=v=>{if(typeof v==='boolean')return v;if(isE(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();if(u==='TRUE')return true;if(u==='FALSE')return false;return{e:'#VALUE!'}};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const ord=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;else b=typeof a==='number'?0:typeof a==='string'?'':false}
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return Number(a)<Number(b)?-1:Number(a)>Number(b)?1:0};
const smT=(a,b)=>a!==null&&b!==null&&!isE(a)&&!isE(b)&&rk(a)===rk(b);
function wb(text){
const M=new Map(),od=[];
for(const l of text.split('\n')){if(l==='')continue;const b=l.indexOf('\t'),f=l.slice(0,b),c=f.charCodeAt(0)-64,r=+f.slice(1),s=l.slice(b+1),x={c,r};
if(s[0]==='='){x.a=ps(s.slice(1));od.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x)}
const Fs=[...M.values()].filter(x=>x.a!==undefined);
const nm=(t,s,g)=>{const k=t[0];if(k===1)s.push(t);else if(k===2)g.push(t);else if(k===5){nm(t[2],s,g);nm(t[3],s,g)}else if(k===3)nm(t[2],s,g);else if(k===7)nm(t[1],s,g);else if(k===4)for(const a of t[2])nm(a,s,g)};
const dp=new Map();
for(const f of Fs){const s=[],g=[];nm(f.a,s,g);const o=new Set();
for(const q of s){const y=M.get(q[2]*32+q[1]);if(y!==undefined&&y.a!==undefined)o.add(y)}
for(const q of g)for(const y of Fs)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])o.add(y);
dp.set(f,[...o])}
const circ=new Set();let n=0;const ix=new Map(),lo=new Map(),st=[],on=new Set();
const vs=v=>{ix.set(v,n);lo.set(v,n);n++;st.push(v);on.add(v);
for(const w of dp.get(v)){if(!ix.has(w)){vs(w);lo.set(v,Math.min(lo.get(v),lo.get(w)))}else if(on.has(w))lo.set(v,Math.min(lo.get(v),ix.get(w)))}
if(lo.get(v)===ix.get(v)){const cp=[];let w;do{w=st.pop();on.delete(w);cp.push(w)}while(w!==v);if(cp.length>1||dp.get(v).includes(v))for(const x of cp)circ.add(x)}};
for(const f of Fs)if(!ix.has(f))vs(f);
const gv=(c,r)=>{const x=M.get(r*32+c);if(x===undefined)return null;if(x.a===undefined)return x.v;if(circ.has(x))return{e:'#CIRC!'};if(x.v===undefined)x.v=rs(ev(x.a));return x.v};
const rs=v=>v===null?0:v===undefined?{e:'#VALUE!'}:v;
const rc=t=>t[0]===2?[t[1],t[2],t[3],t[4]]:t[0]===1?[t[1],t[2],t[1],t[2]]:null;
const cl=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
const ns=a=>{const o=[];for(const t of a){const q=rc(t);if(q!==null){for(const v of cl(q)){if(isE(v))return v;if(typeof v==='number')o.push(v)}}else{const v=toN(ev(t));if(isE(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!smT(x,v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>isE(v)?v:TR(v);
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,lf)=>{if(!cn(a,1,2))return{e:'#VALUE!'};const t=toT(ev(a[0]));if(isE(t))return t;const m=a.length===2?wh(toN(ev(a[1]))):1;if(isE(m))return m;if(m<0)return{e:'#VALUE!'};return lf?t.slice(0,m):m===0?'':t.slice(-m)};
const pt=(a,k)=>{if(!cn(a,1,1))return{e:'#VALUE!'};let m=toN(ev(a[0]));if(isE(m))return m;m=fl(m);if(m<61||m>2958465)return{e:'#NUM!'};return cfd(m+EP)[k]};
const F={
SUM:a=>{const x=ns(a);if(isE(x))return x;let s=0;for(const v of x)s+=v;return fi(s)},
AVERAGE:a=>{const x=ns(a);if(isE(x))return x;if(x.length===0)return{e:'#DIV/0!'};let s=0;for(const v of x)s+=v;return fi(s/x.length)},
MIN:a=>{const x=ns(a);if(isE(x))return x;let m=x.length===0?0:x[0];for(const v of x)if(v<m)m=v;return m},
MAX:a=>{const x=ns(a);if(isE(x))return x;let m=x.length===0?0:x[0];for(const v of x)if(v>m)m=v;return m},
COUNT:a=>{let n=0;for(const t of a){const q=rc(t);if(q!==null){for(const v of cl(q))if(typeof v==='number')n++;continue}const v=ev(t);if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&!isE(toN(v))))n++}return n},
IF:a=>{if(!cn(a,2,3))return{e:'#VALUE!'};const c=toB(ev(a[0]));if(isE(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!cn(a,3,4))return{e:'#VALUE!'};const v=ev(a[0]);if(isE(v))return v;if(v===null)return{e:'#N/A'};const q=rc(a[1]);if(q===null)return{e:'#VALUE!'};const c=wh(toN(ev(a[2])));if(isE(c))return c;const p=a.length===4?toB(ev(a[3])):true;if(isE(p))return p;if(c<1)return{e:'#VALUE!'};if(c>q[2]-q[0]+1)return{e:'#REF!'};const k=lk(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return{e:'#N/A'};return gv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!cn(a,2,3))return{e:'#VALUE!'};const q=rc(a[0]);if(q===null)return{e:'#VALUE!'};let r=wh(toN(ev(a[1])));if(isE(r))return r;let c=1;if(a.length===3){c=wh(toN(ev(a[2])));if(isE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return{e:'#VALUE!'};if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return{e:'#REF!'};return gv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!cn(a,2,3))return{e:'#VALUE!'};const v=ev(a[0]);if(isE(v))return v;if(v===null)return{e:'#N/A'};const q=rc(a[1]);if(q===null)return{e:'#VALUE!'};let t=1;if(a.length===3){t=wh(toN(ev(a[2])));if(isE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return{e:'#N/A'};const k=lk(v,cl(q),t);return k<0?{e:'#N/A'}:k+1},
CONCAT:a=>{let s='';for(const t of a){const q=rc(t);for(const v of q!==null?cl(q):[ev(t)]){const x=toT(v);if(isE(x))return x;s+=x}}return s},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(!cn(a,1,1))return{e:'#VALUE!'};const t=toT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(!cn(a,3,3))return{e:'#VALUE!'};const p=[];for(const t of a){const x=wh(toN(ev(t)));if(isE(x))return x;p.push(x)}const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return{e:'#NUM!'};const o=y*12+(m-1),w=fl(o/12),s=dfc(w,o-w*12+1,1)+(d-1)-EP;if(s<61||s>2958465)return{e:'#NUM!'};return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){
if(op==='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t}
if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
if(op==='+')return fi(x+y);if(op==='-')return fi(x-y);if(op==='*')return fi(x*y);
if(op==='/')return y===0?{e:'#DIV/0!'}:fi(x/y);
if(x===0&&y===0)return{e:'#NUM!'};if(x===0&&y<0)return{e:'#DIV/0!'};
const p=Math.pow(x,y);return Number.isNaN(p)?{e:'#NUM!'}:fi(p)}
function ev(n){switch(n[0]){
case 0:return n[1];
case 1:return gv(n[1],n[2]);
case 2:return{e:'#VALUE!'};
case 6:return{e:'#NAME?'};
case 3:{const v=ev(n[2]);if(n[1]==='+')return v;const x=toN(v);return isE(x)?x:x===0?0:-x}
case 7:{const x=toN(ev(n[1]));return isE(x)?x:x/100}
case 4:return Object.hasOwn(F,n[1])?F[n[1]](n[2]):{e:'#NAME?'}
case 5:return bn(n[1],ev(n[2]),ev(n[3]))}
throw new Error('node')}
const fm=v=>isE(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v);
return od.map(x=>String.fromCharCode(64+x.c)+x.r+'\t'+fm(gv(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I).sort()){mkdirSync(join(O,id),{recursive:true});writeFileSync(join(O,id,'values.txt'),wb(readFileSync(join(I,id,'workbook.txt'),'utf8')))}
