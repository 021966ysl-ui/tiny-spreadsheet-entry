import{mkdirSync as md,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';import{join as jn}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=e=>({e}),Z=v=>v&&v.e,EV=[,'#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const NR=/^\s*([+-]?\d*\.?\d+(?:e[+-]?\d+)?)\s*(%?)\s*$/i,EP=Date.UTC(1899,11,30);
const ser=(y,m,d)=>Math.round((Date.UTC(y,m-1,d)-EP)/864e5);
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ps(s){
const re=/\s*(?:(\d+(?:\.\d+)?)|"([^"]*)"|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,t=[];
let i=0,a=0,m;
while(a<s.length){re.lastIndex=a;if(!(m=re.exec(s)))break;a=re.lastIndex;t.push(m[1]!=null?['n',+m[1]]:m[2]!=null?['s',m[2]]:m[3]!=null?['a',m[3].replaceAll('$','')]:m[4]!=null?['w',m[4].toUpperCase()]:['o',m[5]])}
const op=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v,cl=x=>[x.charCodeAt(0)-64,+x.slice(1)];
function p(){const x=t[i++];
if(x[0]=='n'||x[0]=='s')return x;
if(x[0]=='a'){const[u,v]=x[1].split(':').map(cl);return v?['g',...u,...v]:['r',...u]}
if(x[0]=='w'){if(!op('('))return x[1]=='TRUE'?['b',!0]:x[1]=='FALSE'?['b',!1]:['x'];i++;const a=[];if(!op(')')){a.push(e(1));while(op(','))i++,a.push(e(1))}i++;return['f',x[1],a]}
const y=e(1);i++;return y}
function u(){if(op('+')||op('-')){const o=t[i++][1];return['u',o,u()]}return p()}
function c(){let a=u();while(op('%'))i++,a=['p',a];return a}
function e(n){let a=c();while(t[i]&&t[i][0]=='o'&&PR[t[i][1]]>=n){const o=t[i++][1];a=['o',o,a,e(PR[o]+1)]}return a}
return e(1)}
function sv(j){
const cs=new Map,D=[],N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean';
for(const l of j.split('\n')){if(!l)continue;const t=l.indexOf('\t'),ref=l.slice(0,t),s=l.slice(t+1),c=ref.charCodeAt(0)-64,r=+ref.slice(1),J={c,r};
if(s[0]=='='){J.s=s.slice(1);J.ast=ps(J.s);D.push(J);}
else J.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cs.set(r*32+c,J);}
const R=new Map,H=new Set,rx=/\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?/g;
for(const f of D){const o=[];let m;rx.lastIndex=0;while(m=rx.exec(f.s)){let a=m[1].charCodeAt(0)-64,b=+m[2],c=m[3]?m[3].charCodeAt(0)-64:a,d=m[4]?+m[4]:b;if(a>c)[a,c]=[c,a];if(b>d)[b,d]=[d,b];for(const g of D)if(g.c>=a&&g.c<=c&&g.r>=b&&g.r<=d)o.push(g)}R.set(f,o)}
for(const f of D){const U=new Set,st=[...R.get(f)];while(st.length){const w=st.pop();if(w==f){H.add(f);break}if(U.has(w))continue;U.add(w);for(const u of R.get(w))st.push(u)}}
const M=v=>N(v)?v:v==null?0:Z(v)?v:B(v)?+v:(m=>m?m[2]=='%'?+m[1]/100:+m[1]:E(2))(S(v)?NR.exec(v):0),
T=v=>S(v)?v:v==null?'':Z(v)?v:B(v)?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15))),
bol=v=>B(v)||Z(v)?v:v==null?!1:N(v)?v!==0:(u=>u=='TRUE'?!0:u=='FALSE'?!1:E(2))(String(v).toUpperCase()),
rk=v=>N(v)?0:S(v)?1:2,
cmp=(a,b)=>{if(a==null||b==null){if(a==null&&b==null)return 0;const t=a==null?b:a,z=N(t)?0:S(t)?'':!1;a==null?a=z:b=z}
const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0},
F=x=>Number.isFinite(x)?x:E(6),V=v=>Z(v)?v:Math.trunc(v),
G=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(H.has(x))return E(7);if(!('v'in x))x.v=ev(x.ast)??0;return x.v},
X=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:0,
Y=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o},
nums=a=>{const o=[];for(const x of a){const q=X(x);if(q){for(const v of Y(q)){if(Z(v))return v;if(N(v))o.push(v)}}else{const v=M(ev(x));if(Z(v))return v;o.push(v)}}return o},
same=(a,b)=>a!=null&&b!=null&&!Z(a)&&!Z(b)&&rk(a)==rk(b),
L=(v,W,t)=>{let f=-1;for(let k=0;k<W.length;k++){const x=W[k];if(!same(x,v))continue;const o=cmp(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f},
pick=(q,h,C)=>h<1||C<1?E(2):h>q[4]-q[2]+1||C>q[3]-q[1]+1?E(3):G(q[1]+C-1,q[2]+h-1),
K=(a,left)=>{const t=T(ev(a[0]));if(Z(t))return t;const n=a[1]?V(M(ev(a[1]))):1;return Z(n)?n:n<0?E(2):left?t.slice(0,n):n?t.slice(-n):''},
P=(a,k)=>{let n=M(ev(a[0]));if(Z(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(6);const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
Q=(a,k)=>{const xs=nums(a);if(Z(xs))return xs;if(k>1){let m=xs.length?xs[0]:0;for(const x of xs)if(k==2?x<m:x>m)m=x;return m}if(k&&!xs.length)return E(1);let s=0;for(const x of xs)s+=x;return F(k?s/xs.length:s)},
FN={
SUM:a=>Q(a,0),AVERAGE:a=>Q(a,1),MIN:a=>Q(a,2),MAX:a=>Q(a,3),
COUNT(a){let n=0;for(const x of a){const q=X(x);if(q){for(const v of Y(q))if(N(v))n++}else{const v=ev(x);if(N(v)||B(v)||S(v)&&!Z(M(v)))n++}}return n},
IF(a){const c=bol(ev(a[0]));return Z(c)?c:c?ev(a[1]):a[2]?ev(a[2]):!1},
VLOOKUP(a){const v=ev(a[0]);if(Z(v))return v;if(v==null)return E(5);const q=X(a[1]);if(!q)return E(2);const C=V(M(ev(a[2])));if(Z(C))return C;const ap=a[3]?bol(ev(a[3])):!0;if(Z(ap))return ap;if(C<1)return E(2);if(C>q[3]-q[1]+1)return E(3);const k=L(v,Y(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?E(5):G(q[1]+C-1,q[2]+k)},
INDEX(a){const q=X(a[0]);if(!q)return E(2);let h=V(M(ev(a[1])));if(Z(h))return h;let C=1;if(a[2]){C=V(M(ev(a[2])));if(Z(C))return C}else if(q[2]==q[4]&&q[3]>q[1]){C=h;h=1}return pick(q,h,C)},
MATCH(a){const v=ev(a[0]);if(Z(v))return v;if(v==null)return E(5);const q=X(a[1]);if(!q)return E(2);let t=1;if(a[2]){t=V(M(ev(a[2])));if(Z(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return E(5);const k=L(v,Y(q),t);return k<0?E(5):k+1},
CONCAT(a){let s='';for(const x of a){const q=X(x);for(const v of q?Y(q):[ev(x)]){const t=T(v);if(Z(t))return t;s+=t}}return s},
LEFT:a=>K(a,1),RIGHT:a=>K(a,0),
LEN(a){const t=T(ev(a[0]));return Z(t)?t:t.length},
DATE(a){const p=[];for(const x of a){const n=V(M(ev(x)));if(Z(n))return n;p.push(n)}if(p[0]<1900||p[0]>9999)return E(6);const s=ser(...p);return s<61||s>2958465?E(6):s},
YEAR:a=>P(a,0),MONTH:a=>P(a,1),DAY:a=>P(a,2)};
function ev(n){const k=n[0];
if(k=='n'||k=='s'||k=='b')return n[1];
if(k=='r')return G(n[1],n[2]);
if(k=='g'||k=='x')return E(k=='g'?2:4);
if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=M(v);return Z(x)?x:x? -x:0}
if(k=='p'){const x=M(ev(n[1]));return Z(x)?x:x/100}
if(k=='f'){const f=FN[n[1]];return typeof f=='function'?f(n[2]):E(4)}
const a=ev(n[2]);return Z(a)?a:op(n[1],a,ev(n[3]))}
function op(o,a,b){
if(o=='&'){const t=T(b);return Z(t)?t:T(a)+t}
if(PR[o]==1){if(Z(b))return b;const c=cmp(a,b);return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=M(a);if(Z(x))return x;const y=M(b);if(Z(y))return y;
if(o=='+')return F(x+y);if(o=='-')return F(x-y);if(o=='*')return F(x*y);if(o=='/')return y?F(x/y):E(1);
if(!x&&!y)return E(6);if(!x&&y<0)return E(1);const p=x**y;return p==p?F(p):E(6)}
const fmt=v=>Z(v)?EV[v.e]:B(v)?v?'TRUE':'FALSE':S(v)?JSON.stringify(v):v==null||v===0?'0':String(v);
return D.map(c=>String.fromCharCode(64+c.c)+c.r+'\t'+fmt(G(c.c,c.r))+'\n').join('')}
for(const id of rd(I).sort()){md(jn(O,id),{recursive:!0});wf(jn(O,id,'values.txt'),sv(rf(jn(I,id,'workbook.txt'),'utf8')))}
