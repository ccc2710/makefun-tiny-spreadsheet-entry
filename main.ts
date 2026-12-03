import*as f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',Y=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),q=v=>v!==null&&typeof v==='object'&&v.e,z=x=>Number.isFinite(x)?x:E('#NUM!');
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|([A-Z][1-9]\d{0,2}(?::[A-Z][1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){s=s.replaceAll('$','');let k=[],m,i=0;RX.lastIndex=0;while(RX.lastIndex<s.length&&(m=RX.exec(s)))k.push(m);
const o=v=>k[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(k[i]&&x.includes(k[i][5]))a=['b',k[i++][5],a,n()];return a};
const p=()=>{let t=k[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1)];
if(t[3]){let y=t[3].split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]),a=y[0],b=y[1]||a;return y[1]?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]]}
if(t[4]){let w=t[4].toUpperCase();if(o('(')){i++;let a=[];if(!o(')')){a.push(c());while(o(',')){i++;a.push(c())}}i++;return['f',w,a]}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w]}
let e=c();i++;return e};
const u=()=>o('-')?(i++,['n',u()]):o('+')?(i++,u()):p();
const g=()=>{let a=u();while(o('%')){i++;a=['p',a]}return a};
const c=b(b(b(b(b(g,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return c()}
function W(t){let C=new Map(),Q=[];
for(let m of t.matchAll(/([A-Z])(\d+)\t(.*)/g)){let r=m[1]+m[2],s=m[3],y={c:m[1].charCodeAt(0)-64,r:+m[2]};
if(s[0]==='='){y.a=P(s.slice(1));Q.push([r,y.c,y.r])}else y.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(y.r*32+y.c,y)}
let F=[...C.values()].filter(x=>x.a);
const n=(a,o)=>{let k=a[0];if(k==='r')o.push([a[1],a[2],a[1],a[2]]);else if(k==='g')o.push(a.slice(1));else if(k==='n'||k==='p')n(a[1],o);else if(k==='b'){n(a[2],o);n(a[3],o)}else if(k==='f')for(let z of a[2])n(z,o)};
let Y=new Set(),S=new Set();
const d=(f,g)=>{let o=[];n(g.a,o);for(let q of o)for(let h of F)if(h.c>=q[0]&&h.c<=q[2]&&h.r>=q[1]&&h.r<=q[3]){if(h===f)return 1;if(!S.has(h)){S.add(h);if(d(f,h))return 1}}return 0};
for(let x of F){S.clear();S.add(x);if(d(x,x))Y.add(x)}
const G=(c,r)=>{let x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return E('#CIRC!');x.v??=V(x.a)??0;return x.v};
return{get:G,ord:Q}}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;const N=v=>typeof v==='number'?v:v===null?0:q(v)?v:typeof v==='boolean'?+v:(m=NT.exec(v))?+m[1]/(m[2]?100:1):E('#VALUE!');
const T=v=>typeof v==='string'?v:v===null?'':q(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v==='boolean'?v:q(v)?v:v===null?false:typeof v==='number'?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()])??E('#VALUE!');
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const S=(v,t)=>v??({number:0,string:''}[typeof t]??false);const O=(a,b)=>{a=S(a,b);b=S(b,a);let x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
let G;
const A=(o,l,r)=>{if(o==='&'){let a=T(l),b=T(r);return q(a)?a:q(b)?b:a+b}if('=<>'.includes(o[0])){if(q(l))return l;if(q(r))return r;let x=O(l,r);return{'=':x===0,'<>':x!==0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o]}let a=N(l),b=N(r);if(q(a))return a;if(q(b))return b;if(o==='/')return b===0?E('#DIV/0!'):z(a/b);if(o==='^'){if(a===0)return b===0?E('#NUM!'):b<0?E('#DIV/0!'):0;let p=a**b;return p!==p?E('#NUM!'):z(p)}return{'+':z(a+b),'-':z(a-b),'*':z(a*b)}[o]};
const V=n=>{let k=n[0];if(k==='l')return n[1];if(k==='r')return G(n[1],n[2]);if(k==='g'||k==='m')return E({g:'#VALUE!',m:'#NAME?'}[k]);if(k==='n'||k==='p'){let x=N(V(n[1]));return q(x)?x:k==='n'?-x:x/100}if(k==='b')return A(n[1],V(n[2]),V(n[3]));let h=H[n[1]];return h?h(n[2]):E('#NAME?')};
const L=a=>{if(a[0]!=='g')return[V(a)];let o=[];for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++)o.push(G(c,r));return o};
const U=a=>{let o=[];for(let x of a)for(let v of L(x)){if(q(v))return v;let n=x[0]==='g'?typeof v==='number'?v:NaN:N(v);if(q(n))return n;if(n===n)o.push(n)}return o};
const w=v=>{let n=N(v);return q(n)?n:Math.trunc(n)};
const K=(v,l,t)=>{let b=-1;for(let i=0;i<l.length;i++){let x=l[i];if(x==null||q(x)||R(v)-R(x))continue;let o=O(v,x);if(t===0){if(o===0)return i}else{if(t===1?o<0:o>0)break;b=i}}return b===-1?E('#N/A'):b};
const D=(a,k)=>{let n=N(V(a[0]));if(q(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');let t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const s=(a,l)=>{let t=T(V(a[0]));if(q(t))return t;let n=a[1]?w(V(a[1])):1;if(q(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)};
const g=(a,h)=>{let x=U(a);return q(x)?x:h(x)};
const H={SUM:a=>g(a,x=>z(x.reduce((s,y)=>s+y,0))),AVERAGE:a=>g(a,x=>x.length?z(x.reduce((s,y)=>s+y,0)/x.length):E('#DIV/0!')),MIN:a=>g(a,x=>x.length?Math.min(...x):0),MAX:a=>g(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(let x of a)for(let v of L(x)){if(x[0]==='g'){if(typeof v==='number')n++}else if(v!==null&&!q(v)&&!q(N(v)))n++}return n},IF:a=>{let c=B(V(a[0]));if(q(c))return c;return c?V(a[1]):a[2]?V(a[2]):false},VLOOKUP:a=>{let v=V(a[0]);if(q(v))return v;if(v===null)return E('#N/A');let t=a[1];if(t[0]!=='g')return E('#VALUE!');let c=w(V(a[2]));if(q(c))return c;let p=a[3]?B(V(a[3])):true;if(q(p))return p;if(c<1)return E('#VALUE!');if(c>t[3]-t[1]+1)return E('#REF!');let k=K(v,L(['g',t[1],t[2],t[1],t[4]]),p?1:0);if(q(k))return k;return G(t[1]+c-1,t[2]+k)},INDEX:a=>{let t=a[0];if(t[0]!=='g')return E('#VALUE!');let r=w(V(a[1]));if(q(r))return r;let c=1;if(a[2]){c=w(V(a[2]));if(q(c))return c}else if(t[2]===t[4]&&t[3]>t[1]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>t[4]-t[2]+1||c>t[3]-t[1]+1)return E('#REF!');return G(t[1]+c-1,t[2]+r-1)},MATCH:a=>{let v=V(a[0]);if(q(v))return v;if(v===null)return E('#N/A');let t=a[1];if(t[0]!=='g')return E('#VALUE!');let y=1;if(a[2]){y=w(V(a[2]));if(q(y))return y;y=Math.sign(y)}if(t[2]!==t[4]&&t[1]!==t[3])return E('#N/A');let k=K(v,L(t),y);return q(k)?k:k+1},CONCAT:a=>{let s='';for(let x of a)for(let v of L(x)){let t=T(v);if(q(t))return t;s+=t}return s},LEFT:a=>s(a,true),RIGHT:a=>s(a,false),LEN:a=>{let t=T(V(a[0]));return q(t)?t:t.length},DATE:a=>{let[y,m,d]=a.map(x=>w(V(x)));if(q(y))return y;if(q(m))return m;if(q(d))return d;if(y<1900||y>9999)return E('#NUM!');let o=y*12+m-1,u=Math.floor(o/12),n=Date.UTC(u,o-u*12,1)/864e5+d-1+25569;return n<61||n>2958465?E('#NUM!'):n},YEAR:a=>D(a,0),MONTH:a=>D(a,1),DAY:a=>D(a,2)};
const M=v=>q(v)?v.e:v===null?'0':typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?'"'+v+'"':String(v);
for(let id of f.readdirSync(I).sort()){try{let b=W(f.readFileSync(I+'/'+id+'/workbook.txt','utf8'));G=b.get;let l=[];for(let x of b.ord)l.push(x[0]+'\t'+M(G(x[1],x[2])));f.mkdirSync(Y+'/'+id,{recursive:true});f.writeFileSync(Y+'/'+id+'/values.txt',l.join('\n')+'\n')}catch{}}
