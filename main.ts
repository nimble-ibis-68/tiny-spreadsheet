import fs from'node:fs';
const R=c=>({e:c}),E=v=>v?.e,B=v=>v?'TRUE':'FALSE',
Y='#VALUE!',N='#NUM!',A='#N/A',D='#DIV/0!',
fin=x=>isFinite(x)?x:R(N),
NRE=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
TRE=/(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|([<>][=>]?|[^\w\s"$]))/g;
const constOf=s=>s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const co=s=>[s.charCodeAt(0)&31,+s.slice(1)];
const LV=['<=<>=','&','+-','*/','^',[]];
function parse(s){const t=[...s.matchAll(TRE)];let i=0;
const is=v=>t[i]?.[5]==v,
pri=()=>{if(is('-')|is('+'))return[6,t[i++][5],pri()];let k=t[i++],e;if(!k)return[3,''];
if(k[1])return[0,+k[1]];
if(k[2])return[0,k[2].slice(1,-1).replace(/""/g,'"')];
if(k[3]){const p=k[3].replace(/\$/g,'').split(':'),a=co(p[0]);if(!p[1])return[1,a[0],a[1]];const b=co(p[1]);
return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(k[4]){const w=k[4];if(is('(')){i++;const a=[];for(;!is(')');i++)if(a.push(pr(0)),!is(','))break;i++;return[4,w,a]}
return[w=='TRUE'||w=='FALSE'?0:3,w=='TRUE']}
if(k[5]=='(')return(e=pr(0),i++,e);return[3,k[5]]},
pr=d=>{let a=d>4?pri():pr(d+1);while(d>4&&is('%'))a=[7,a],i++;while(LV[d].includes(t[i]?.[5]))a=[5,t[i++][5],a,pr(d+1)];return a};
return pr(0)}
let AT=new Map(),CI=new Set(),M,DS;
function toN(v){if(v==null)return 0;if(E(v))return v;if(typeof v!='string')return+v;
return(M=NRE.exec(v))?+M[1]*(M[2]?.01:1):R(Y)}
const toT=v=>typeof v=='string'?v:v==null?'':E(v)?v:typeof v=='boolean'?B(v):+v.toPrecision(15)+'';
function toB(v){if(E(v))return v;if(typeof v!='string')return!!v;
const u=v.toUpperCase();return({TRUE:true,FALSE:false})[u]??R(Y)}
const K=v=>({number:0,string:'',boolean:false})[typeof v];
function ord(a,b){const x=typeof a,y=typeof b;if(x!=y)return x=='boolean'||y=='number'?1:-1;
if(x=='string')a=a.toLowerCase(),b=b.toLowerCase();
return(a>b)-(a<b)}
const rect=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const cells=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const ia=a=>{const v=toN(ev(a));return E(v)?v:v-v%1};
function side(a,l){if(a.length>2|!a.length)return R(Y);let t;if(E(t=toT(ev(a[0]))))return t;
const n=a[1]?ia(a[1]):1;if(E(n))return n;if(n<0)return R(Y);
return l?t.slice(0,n):t.slice(-n||1/0)}
function part(a,k){if(a.length^1)return R(Y);let n=toN(ev(a[0]));if(E(n))return n;
if(n=n-n%1,n<61|n>2958465)return R(N);
return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k]}
function collect(n){const k=n[0];
if(k==1){const x=AT.get(n[2]*32+n[1]);x?.[3]&&DS.add(x[0])}
else if(k==2)for(const g of AT.values())g[3]&&g[1]>=n[1]&&g[1]<=n[3]&&g[2]>=n[2]&&g[2]<=n[4]&&DS.add(g[0]);
else if(k==5)collect(n[2]),collect(n[3]);
else if(k==4)for(const a of n[2])collect(a);
else if(k>5)collect(n[8-k])}
const cyc=v=>{const seen=new Set([v]),st=[v];
while(st.length){const u=st.pop();DS=new Set();collect(AT.get(u)[5]);
for(const w of DS){if(w==v)return 1;if(!seen.has(w))seen.add(w),st.push(w)}}return 0};
const S=x=>x.reduce((p,q)=>p+q,0),
G=f=>a=>{const x=nums(a);return E(x)?x:f(x)},
F=(l,h,f)=>a=>a.length<l|a.length>h?R(Y):f(a);
const nums=a=>{const o=[];for(const x of a){const q=rect(x);if(q){for(const v of cells(q)){if(E(v))return v;
typeof v=='number'&&o.push(v)}}else{const v=toN(ev(x));if(E(v))return v;o.push(v)}}return o};
const FN={
SUM:G(x=>fin(S(x))),
AVERAGE:G(x=>x.length?fin(S(x)/x.length):R(D)),
MIN:G(x=>x.length?Math.min(...x):0),
MAX:G(x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);
if(q){for(const v of cells(q))typeof v=='number'&&n++}else{const v=ev(x),t=typeof v;
t!='object'&&(t!='string'||NRE.test(v))&&n++}}return n},
IF:F(2,3,a=>{let c;return E(c=toB(ev(a[0])))?c:c?ev(a[1]):a[2]?ev(a[2]):false}),
VLOOKUP:F(3,4,a=>{const v=ev(a[0]);if(E(v))return v;if(v==null)return R(A);
const q=rect(a[1]);if(!q)return R(Y);const c=ia(a[2]);if(E(c))return c;
let p;if(a[3]&&E(p=toB(ev(a[3]))))return p;if(c<1)return R(Y);
if(c>q[3]-q[1]+1)return R('#REF!');const m=FN.MATCH([a[0],[2,q[1],q[2],q[1],q[4]],a[3]||[0,true]]);if(E(m))return m;
return FN.INDEX([a[1],[0,m],[0,c]])}),
INDEX:F(2,3,a=>{const q=rect(a[0]);if(!q)return R(Y);
let r=ia(a[1]),c=1;if(E(r))return r;
c=a[2]?ia(a[2]):1;if(E(c))return c;if(!a[2]&q[2]==q[4]&q[3]>q[1]){c=r;r=1}
if(r<1|c<1)return R(Y);if(r>q[4]-q[2]+1|c>q[3]-q[1]+1)return R('#REF!');
return val(q[1]+c-1,q[2]+r-1)}),
MATCH:F(2,3,a=>{const v=ev(a[0]);if(E(v))return v;if(v==null)return R(A);
const q=rect(a[1]);if(!q)return R(Y);let t=a[2]?ia(a[2]):1;if(E(t))return t;t=Math.sign(t);
if(q[2]!=q[4]&q[1]!=q[3])return R(A);let f=-1,k=-1;for(const x of cells(q)){k++;
if(x==null||E(x)||typeof x!=typeof v)continue;const o=ord(x,v);
if(!t){if(!o)return k+1}else if(o*t<=0)f=k;else break}return f<0?R(A):f+1}),
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(let v of q?cells(q):[ev(x)]){if(E(v=toT(v)))return v;s+=v}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:F(1,1,a=>{let t;return E(t=toT(ev(a[0])))?t:t.length}),
DATE:F(3,3,a=>{const p=a.map(ia),e=p.find(E);if(e)return e;
if(p[0]<1900|p[0]>9999)return R(N);const s=Date.UTC(p[0],p[1]-1,1)/864e5+p[2]-1+25569;
return s!==s|s<61|s>2958465?R(N):s}),
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){const k=n[0];
if(k<2)return k?val(n[1],n[2]):n[1];
if(k==2|k==3)return R(k==2?Y:'#NAME?');
if(k==4){const f=FN[n[1]];return f?f(n[2]):R('#NAME?')}
if(k==6){const v=ev(n[2]),x=toN(v);return n[1]=='+'?v:E(x)?x:-x||0}
if(k==7){let x;return E(x=toN(ev(n[1])))?x:x/100}
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o=='&')return(s=>E(s)?s:(t=>E(t)?t:s+t)(toT(b)))(toT(a))
if(LV[0].includes(o)){if(E(a))return a;if(E(b))return b;const d=ord(a??K(b),b??K(a));
return o=='='?!d:o=='<>'?!!d:o=='<'?d<0:o=='>'?d>0:o=='<='?d<1:d>=0}
const x=toN(a);if(E(x))return x;const y=toN(b);if(E(y))return y;
if(o!='^')return o=='/'&&y==0?R(D):fin({'+':x+y,'-':x-y,'*':x*y,'/':x/y}[o]);
if(!x)return y<0?R(D):y?0:R(N);
const p=x**y;return p!=p?R(N):fin(p)}
const val=(c,r)=>{const x=AT.get(r*32+c);if(!x)return null;if(!x[3])return x[5];
if(CI.has(x[0]))return R('#CIRC!');x[6]??=ev(x[5])??0;return x[6]};
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of fs.readdirSync(I)){
const at=new Map(),Fs=[];
for(const L of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!L)continue;const p=L.split('\t'),ct=p[1],c=p[0].charCodeAt(0)&31,r=+p[0].slice(1),f=ct[0]=='=',k=r*32+c;
const x=[k,c,r,f,p[0],f?parse(ct.slice(1)):constOf(ct)];at.set(k,x);if(f)Fs.push(x)}
AT=at;
CI=new Set;for(const x of Fs)cyc(x[0])&&CI.add(x[0]);
fs.mkdirSync(O+'/'+id,{recursive:!0});
let o='',v;for(const x of Fs)o+=x[4]+'\t'+(E(v=val(x[1],x[2]))?v.e:typeof v=='boolean'?B(v):typeof v=='string'?JSON.stringify(v):v||0)+'\n';
fs.writeFileSync(O+'/'+id+'/values.txt',o)}
