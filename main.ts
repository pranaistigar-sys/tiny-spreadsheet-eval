import fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const isE=v=>typeof v?.e==='string';
const fi=x=>isFinite(x)?x:v1;
const V=['#VALUE!','#NUM!','#DIV/0!','#N/A','#REF!','#NAME?','#CIRC!'].map(e=>({e}));
const[v0,v1,v2,v3,v4,v5,v6]=V;
function tk(s){const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,o=[];let a=0;while(a<s.length){R.lastIndex=a;const m=R.exec(s);if(!m)throw 0;a=R.lastIndex;const x=m[1]??m[2]??m[3]??m[4]??m[5];if(x==null)break;const g=m.indexOf(x,1);o.push([[0,0,0,1,2,3][g],g===1?+x:g===2?x.slice(1,-1).replaceAll('""','"'):g===3?x.replaceAll('$',''):g===4?x.toUpperCase():x])}return o}
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ps(s){const t=tk(s);let i=0;const is=v=>t[i]&&t[i][0]===3&&t[i][1]===v,ex=v=>{if(!is(v))throw 0;i++};
const pr=()=>{const x=t[i++];if(x[0]===0)return[0,x[1]];if(x[0]===1){const q=x[1].split(':'),G=z=>[z.charCodeAt(0)&31,+z.slice(1)],a=G(q[0]),b=G(q[1]||q[0]);return[q[1]?2:1,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}if(x[0]===2){if(is('(')){i++;const g=[];while(!is(')')){g.push(e2(1));if(!is(','))break;i++}ex(')');return[4,x[1],g]}if(['TRUE','FALSE'].includes(x[1]))return[0,x[1]==='TRUE'];return[6,x[1]]}const e=e2(1);ex(')');return e};
const un=()=>{if(is('-')||is('+'))return[3,t[i++][1],un()];let a=pr();while(is('%')){i++;a=[7,a]}return a};
const e2=p=>{let a=un();while(t[i]&&t[i][0]===3&&P[t[i][1]]>=p){const o=t[i++][1];a=[5,o,a,e2(P[o]+1)]}return a};
return e2(1)}
const cv=(v,k)=>{if(isE(v))return v;const T=typeof v;if(!k){if(T==='number')return v;if(v===null)return 0;if(T==='boolean')return+v;const m=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/.exec(v.trim());return m?m[2]?+m[1]/100:+m[1]:v0}if(k===1){if(T==='string')return v;if(v===null)return'';if(T==='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+(+v.toPrecision(15))}if(T==='boolean')return v;if(v===null)return false;if(T==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:v0};
const rk=v=>'numberstringboolean'.indexOf(typeof v)/6|0;
const z=(a,b)=>a===null?{number:0,string:'',boolean:false}[typeof b]:a;
const ord=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
function wb(text){
const M=[];
for(const l of text.split('\n')){if(l==='')continue;const p=l.split('\t'),f=p[0],s=p[1],x={c:f.charCodeAt(0)&31,r:+f.slice(1),f};
if(s[0]==='=')x.a=ps(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[x.r*32+x.c]=x}
const Fs=M.filter(x=>x&&x.a);
const gv=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.v!==undefined)return x.v;x.v=v6;const y=ev(x.a)??0;return x.v=y};
const rc=t=>t[0]>0&&t[0]<3?t.slice(1):null;
const cl=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
const ns=a=>{const o=[];for(const t of a){const q=rc(t);for(const v of q?cl(q):[cv(ev(t),0)]){if(isE(v))return v;if(+v===v)o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>isE(v)?v:Math.trunc(v);
const wn=(a,i)=>wh(cv(ev(a[i]),0));
const sd=(a,lf)=>{const t=cv(ev(a[0]),1);if(isE(t))return t;const m=a.length>1?wn(a,1):1;if(isE(m))return m;if(m<0)return v0;return lf?t.slice(0,m):m===0?'':t.slice(-m)};
const pt=(a,k)=>{let m=cv(ev(a[0]),0);if(isE(m))return m;m|=0;if(!(m>=61&&m<=2958465))return v1;const g=new Date((m-25569)*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]};
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const ag=(a,f)=>{const x=ns(a);return isE(x)?x:f(x)};
const F={
SUM:a=>ag(a,x=>fi(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>ag(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):v2),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const t of a){const q=rc(t);if(q)for(const v of cl(q))n+=+v===v;else{const v=ev(t);n+=v!==null&&!isE(cv(v,0))}}return n},
IF:a=>{const c=cv(ev(a[0]),2);if(isE(c))return c;if(c)return ev(a[1]);return a.length>2?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return v3;const q=rc(a[1]);if(!q)return v0;const c=wn(a,2);if(isE(c))return c;const p=a.length>3?cv(ev(a[3]),2):true;if(isE(p))return p;if(c<1)return v0;if(c>q[2]-q[0]+1)return v4;const k=lk(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?v3:gv(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rc(a[0]);if(!q)return v0;let r=wn(a,1);if(isE(r))return r;let c=1;if(a.length>2){c=wn(a,2);if(isE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return v0;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return v4;return gv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return v3;const q=rc(a[1]);if(!q)return v0;let t=1;if(a.length>2){t=wn(a,2);if(isE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return v3;const k=lk(v,cl(q),t);return k<0?v3:k+1},
CONCAT:a=>{let s='';for(const t of a){const q=rc(t);for(const v of q?cl(q):[ev(t)]){const x=cv(v,1);if(isE(x))return x;s+=x}}return s},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),LEN:a=>{const t=cv(ev(a[0]),1);return isE(t)?t:t.length},
DATE:a=>{const p=a.map((_,i)=>wn(a,i));for(const x of p)if(isE(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return v1;const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return v1;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){if(isE(a))return a;if(isE(b))return b;if(op==='&')return cv(a,1)+cv(b,1);if('<>=<='.includes(op)){const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}const x=cv(a,0),y=cv(b,0);if(isE(x))return x;if(isE(y))return y;if(op==='/')return y===0?v2:fi(x/y);if(op!=='^')return fi(op==='+'?x+y:op==='-'?x-y:x*y);if(x===0)return y===0?v1:y<0?v2:0;const p=x**y;return p!==p?v1:fi(p)}
function ev(n){switch(n[0]){case 0:return n[1];case 1:return gv(n[1],n[2]);case 2:return v0;case 6:return v5;case 3:{const v=ev(n[2]);if(n[1]==='+')return v;const x=cv(v,0);return isE(x)?x:-x||0}case 7:{const x=cv(ev(n[1]),0);return isE(x)?x:x/100}case 4:{if(!Object.hasOwn(F,n[1]))return v5;const r=AR[n[1]];if(r&&(n[2].length<(r/10|0)||n[2].length>r%10))return v0;return F[n[1]](n[2])}case 5:return bn(n[1],ev(n[2]),ev(n[3]))}}
const fm=v=>isE(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v==='string'?JSON.stringify(v):''+(v||0);
return Fs.map(x=>x.f+'\t'+fm(gv(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
