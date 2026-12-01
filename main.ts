import fs from'node:fs';
const R=c=>({e:c}),E=v=>v?.e,
Y='#VALUE!',N='#NUM!',A='#N/A',D='#DIV/0!',
fin=x=>isFinite(x)?x:R(N),
NRE=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
TRE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|([<>][=>]?|[-+*/^&=(),%]))/y;
const constOf=s=>s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const co=s=>[s.charCodeAt(0)&31,+s.slice(1)];
function tok(s){const o=[];let a=0;
while(a<s.length){TRE.lastIndex=a;const m=TRE.exec(s);if(!m)break;a=TRE.lastIndex;
o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[2,m[3].replace(/\$/g,'')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}return o}
const LV=['=<><><=>=','&','+-','*/','^',[]];
function parse(s){const t=tok(s);let i=0;
const is=v=>t[i]&&t[i][0]==4&&t[i][1]==v,
pri=()=>{const k=t[i++];if(!k)return[3,''];
if(k[0]<2)return[0,k[1]];
if(k[0]==2){const p=k[1].split(':'),a=co(p[0]);if(!p[1])return[1,a[0],a[1]];const b=co(p[1]);
return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(k[0]==3){if(is('(')){i++;const a=[];while(!is(')')){a.push(pr(0));if(!is(','))break;i++}i++;return[4,k[1],a]}
if(k[1]=='TRUE'||k[1]=='FALSE')return[0,k[1]=='TRUE'];return[3,k[1]]}
if(k[1]=='('){const e=pr(0);i++;return e}return[3,k[1]]},
un=()=>is('-')||is('+')?[6,t[i++][1],un()]:pri(),
pc=()=>{let a=un();while(is('%'))a=[7,a],i++;return a},
pr=d=>{let a=d>4?pc():pr(d+1);while(t[i]&&t[i][0]==4&&LV[d].includes(t[i][1]))a=[5,t[i++][1],a,pr(d+1)];return a};
return pr(0)}
let AT=new Map(),CI=new Set(),DP=new Map(),M;
function toN(v){if(typeof v=='number')return v;if(v===null)return 0;if(E(v))return v;
if(typeof v=='boolean')return+v;return(M=NRE.exec(v))?+M[1]/(M[2]?100:1):R(Y)}
const toT=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':+v.toPrecision(15)+'';
function toB(v){if(typeof v=='boolean')return v;if(E(v))return v;if(v===null)return false;
if(typeof v=='number')return!!v;const u=v.toUpperCase();return u=='TRUE'||u=='FALSE'?u=='TRUE':R(Y)}
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function ord(a,b){if(a===null||b===null){if(a==b)return 0;
const k=v=>typeof v=='number'?0:typeof v=='string'?'':false;
a=a===null?k(b):a,b=b===null?k(a):b}
const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;
if(x==1)a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:a>b?1:0}
const rect=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const cells=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
function look(v,l,t){let f=-1,k=-1;for(const x of l){k++;
if(x===null||E(x)||rk(x)!=rk(v))continue;const o=ord(x,v);
if(t==0){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
const wh=v=>E(v)?v:Math.trunc(v),
ia=a=>wh(toN(ev(a))),
dd=(y,m,d)=>new Date(0).setUTCFullYear(y,m-1,d)/864e5;
function side(a,l){if(a.length>2||!a.length)return R(Y);const t=toT(ev(a[0]));if(E(t))return t;
const n=a.length==2?ia(a[1]):1;if(E(n))return n;if(n<0)return R(Y);
return l?t.slice(0,n):n==0?'':t.slice(-n)}
function part(a,k){if(a.length!=1)return R(Y);let n=toN(ev(a[0]));if(E(n))return n;
if((n=Math.floor(n))<61||n>2958465)return R(N);
const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
function collect(n,s){const k=n[0];
if(k<3){if(k==1){const x=AT.get(n[2]*32+n[1]);if(x&&x.f)s.add(x.key)}else for(const g of AT.values())if(g.f&&g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g.key)}
else if(k==5){collect(n[2],s);collect(n[3],s)}
else if(k==4){for(const a of n[2])collect(a,s)}
else if(k>5)collect(n[k==7?1:2],s)}
const cyc=v=>{const seen=new Set([v]),st=[...DP.get(v)];
while(st.length){const u=st.pop();if(u==v)return 1;if(!seen.has(u)){seen.add(u);st.push(...DP.get(u))}}return 0};
const F=(l,h,f)=>a=>a.length<l||a.length>h?R(Y):f(a);
const nums=a=>{const o=[];for(const x of a){const q=rect(x);if(q){for(const v of cells(q)){if(E(v))return v;
if(typeof v=='number')o.push(v)}}else{const v=toN(ev(x));if(E(v))return v;o.push(v)}}return o};
const FN={
SUM:a=>{const x=nums(a);return E(x)?x:fin(x.reduce((p,q)=>p+q,0))},
AVERAGE:a=>{const x=nums(a);if(E(x))return x;return x.length?fin(x.reduce((p,q)=>p+q,0)/x.length):R(D)},
MIN:a=>{const x=nums(a);return E(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return E(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);
if(q){for(const v of cells(q))if(typeof v=='number')n++}else{const v=ev(x),t=typeof v;
if(t=='number'||t=='boolean'||t=='string'&&NRE.test(v))n++}}return n},
IF:F(2,3,a=>{const c=toB(ev(a[0]));return E(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false}),
VLOOKUP:F(3,4,a=>{const v=ev(a[0]);if(E(v))return v;if(v===null)return R(A);
const q=rect(a[1]);if(!q)return R(Y);const c=ia(a[2]);if(E(c))return c;
const p=a.length==4?toB(ev(a[3])):true;if(E(p))return p;if(c<1)return R(Y);
if(c>q[3]-q[1]+1)return R('#REF!');const k=look(v,cells([2,q[1],q[2],q[1],q[4]]),p?1:0);
return k<0?R(A):val(q[1]+c-1,q[2]+k)}),
INDEX:F(2,3,a=>{const q=rect(a[0]);if(!q)return R(Y);
let r=ia(a[1]);if(E(r))return r;let c=1;
if(a.length==3){c=ia(a[2]);if(E(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}
if(r<1||c<1)return R(Y);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R('#REF!');
return val(q[1]+c-1,q[2]+r-1)}),
MATCH:F(2,3,a=>{const v=ev(a[0]);if(E(v))return v;if(v===null)return R(A);
const q=rect(a[1]);if(!q)return R(Y);let t=1;
if(a.length==3){t=ia(a[2]);if(E(t))return t;t=Math.sign(t)}
if(q[2]!=q[4]&&q[1]!=q[3])return R(A);const k=look(v,cells(q),t);return k<0?R(A):k+1}),
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cells(q):[ev(x)]){const t=toT(v);
if(E(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:F(1,1,a=>{const t=toT(ev(a[0]));return E(t)?t:t.length}),
DATE:F(3,3,a=>{const p=a.map(ia),e=p.find(E);if(e)return e;
if(p[0]<1900||p[0]>9999)return R(N);const s=dd(p[0],p[1],1)+p[2]-1+25569;
return s!==s||s<61||s>2958465?R(N):s}),
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){const k=n[0];
if(k<2)return k?val(n[1],n[2]):n[1];
if(k==2||k==3)return R(k==2?Y:'#NAME?');
if(k==4){const f=FN[n[1]];return f?f(n[2]):R('#NAME?')}
if(k==6){const v=ev(n[2]);if(n[1]=='+')return v;const x=toN(v);return E(x)?x:-x||0}
if(k==7){const x=toN(ev(n[1]));return E(x)?x:x/100}
return bi(n[1],ev(n[2]),ev(n[3]))}
function bi(o,a,b){
if(o=='&'){const s=toT(a);if(E(s))return s;const t=toT(b);return E(t)?t:s+t}
if('=<><><=>='.includes(o)){if(E(a))return a;if(E(b))return b;const d=ord(a,b);
return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
const x=toN(a);if(E(x))return x;const y=toN(b);if(E(y))return y;
if(o!='^')return o=='/'&&y==0?R(D):fin(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y);
if(x==0&&y==0)return R(N);if(x==0&&y<0)return R(D);
const p=Math.pow(x,y);return p!=p?R(N):fin(p)}
const val=(c,r)=>{const x=AT.get(r*32+c);if(!x)return null;if(!x.f)return x.v;
if(CI.has(x.key))return R('#CIRC!');if(x.v===undefined&&(x.v=ev(x.ast))===null)x.v=0;return x.v};
const fmt=v=>E(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):String(v||0);
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I)){
const at=new Map();
for(const L of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!L)continue;const t=L.indexOf('\t'),ct=L.slice(t+1),c=L.charCodeAt(0)&31,r=+L.slice(1,t),f=ct[0]=='=';
at.set(r*32+c,{key:r*32+c,c,r,f,ref:L.slice(0,t),ast:f?parse(ct.slice(1)):null,v:f?void 0:constOf(ct)})}
AT=at;const Fs=[...at.values()].filter(x=>x.f);DP=new Map();
for(const x of Fs){const s=new Set();collect(x.ast,s);DP.set(x.key,s)}
CI=new Set(Fs.filter(x=>cyc(x.key)).map(x=>x.key));
const d=O+'/'+id;fs.mkdirSync(d,{recursive:!0});
let o='';for(const x of at.values())if(x.f)o+=x.ref+'\t'+fmt(val(x.c,x.r))+'\n';
fs.writeFileSync(d+'/values.txt',o)}
