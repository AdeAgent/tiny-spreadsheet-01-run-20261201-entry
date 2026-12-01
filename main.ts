import*as f from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const[V1,V2,V3,V4,V5,V6,V7]='#VALUE!|#DIV/0!|#REF!|#NAME?|#N/A|#NUM!|#CIRC!'.split('|').map(c=>({e:c}));
const K=v=>v?.e!==undefined,fin=x=>isFinite(x)?x:V6,wh=v=>K(v)?v:Math.trunc(v),W=v=>wh(N(v));
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:K(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:V1)(NR.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':K(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const TF={TRUE:true,FALSE:false};
const B=v=>typeof v=='boolean'?v:K(v)?v:v===null?false:typeof v=='number'?v!==0:TF[v.toUpperCase()]??V1;
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const C=(a,b)=>{if(a===null)a=Z(b);if(b===null)b=Z(a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function J(s){const t=[];for(const m of s.matchAll(TR))t.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);let i=0;const op=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v,S=[];
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const E=p=>{let a;if(op('-')||op('+'))a=['n',t[i++][1],E(6)];else{const k=t[i++]||[];
if('ns'.includes(k[0]))a=['l',k[1]];
else if(k[0]=='r'){const x=k[1].split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),[u,v]=x;a=x[1]?['g',Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1])]:['r',u[0],u[1]];S.push(a);}
else if(k[0]=='w'){if(op('(')){i++;const b=[];while(!op(')')){b.push(E(1));if(!op(','))break;i++;}if(!op(')'))throw 0;i++;a=['f',k[1],b];}else a=k[1]=='TRUE'||k[1]=='FALSE'?['l',k[1]=='TRUE']:['x',k[1]];}
else if(k[1]=='('){a=E(1);if(!op(')'))throw 0;i++;}
else throw 0;}
while(op('%')){i++;a=['p',a];}
while(t[i]&&t[i][0]=='o'&&PR[t[i][1]]>=p)a=['b',t[i++][1],a,E(PR[t[i-1][1]]+1)];
return a;};
return[E(1),S];}
const Y=v=>K(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v);
function run(text){const at=[],A=text.split('\n').filter(l=>l).map(l=>{const p=l.split('\t'),q=p[0],v=p[1],c={q,c:q.charCodeAt(0)&31,r:+q.slice(1)};c.f=v[0]=='=';c.v=c.f?undefined:TF[v]??(/^-?\d+(\.\d+)?$/.test(v)?+v:v[0]=="'"?v.slice(1):v);if(c.f)[c.a,c.n]=J(v.slice(1));at[c.r<<5|c.c]=c;return c;});
const fs=A.filter(c=>c.f);
for(const c of fs){const d=[];for(const n of c.n){if(n[0]=='r'){const g=at[n[2]<<5|n[1]];g&&g.f&&d.push(g);}else for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])d.push(g);}c.d=d;}
const ci=new Set();for(const f of fs){const s=new Set([f]),t=[...f.d];while(t.length){const w=t.pop();if(w===f){ci.add(f);break;}if(s.has(w))continue;s.add(w);t.push(...w.d);}}
const rc=a=>a[0]=='r'?[a[1],a[2],a[1],a[2]]:a.slice(1);
const V=(c,r)=>{const x=at[r<<5|c];if(!x||!x.f)return x?x.v:null;if(ci.has(x))return V7;if(x.v!==undefined)return x.v;let v;try{v=ev(x.a);}catch{v=V1;}return x.v=v===null?0:v;};
const CO=a=>{const q=rc(a),o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o;};
const IR=a=>a[0]=='r'||a[0]=='g';
const AG=(a,f)=>{const o=[];for(const x of a)for(const v of IR(x)?CO(x):[N(ev(x))]){if(K(v))return v;typeof v=='number'&&o.push(v);}return f(o);};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||K(x)||R(x)-R(v))continue;const o=C(x,v);if(!t){if(!o)return k;continue;}if(t>0?o<=0:o>=0)f=k;else break;}return f;};
const SD=(a,l)=>{const t=T(ev(a[0]));if(K(t))return t;const n=a[1]?W(ev(a[1])):1;if(K(n))return n;if(n<0)return V1;return l?t.slice(0,n):t.slice(t.length-n);};
const PT=(a,k)=>{let n=N(ev(a[0]));if(K(n))return n;if((n=Math.floor(n))<61||n>2958465)return V6;const d=new Date(n*864e5-2209161600000);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const FN={SUM:a=>AG(a,x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>AG(a,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):V2),
MIN:a=>AG(a,x=>x.length?Math.min(...x):0),
MAX:a=>AG(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a)for(const v of IR(x)?CO(x):[ev(x)])n+=typeof v=='number'||!IR(x)&&(typeof v=='boolean'||typeof v=='string'&&!K(N(v)))?1:0;return n;},
IF:a=>{const c=B(ev(a[0]));if(K(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);if(K(v))return v;if(v===null)return V5;if(!IR(a[1]))return V1;const c=W(ev(a[2]));if(K(c))return c;const p=a[3]?B(ev(a[3])):true;if(K(p))return p;const q=rc(a[1]);if(c<1)return V1;if(c>q[2]-q[0]+1)return V3;const k=LK(v,CO(['g',q[0],q[1],q[0],q[3]]),p?1:0);return k<0?V5:V(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(!IR(a[0]))return V1;const q=rc(a[0]),w=q[1]==q[3]&&q[2]>q[0];let r=W(ev(a[1]));if(K(r))return r;let c=a[2]?W(ev(a[2])):w?r:1;if(K(c))return c;if(!a[2]&&w)r=1;if(r<1||c<1)return V1;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return V3;return V(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(K(v))return v;if(v===null)return V5;if(!IR(a[1]))return V1;let t=1;if(a[2]){t=W(ev(a[2]));if(K(t))return t;t=Math.sign(t);}const q=rc(a[1]);if(q[1]!==q[3]&&q[0]!==q[2])return V5;const k=LK(v,CO(a[1]),t);return k<0?V5:k+1;},
CONCAT:a=>{let s='';for(const n of a)for(const v of IR(n)?CO(n):[ev(n)]){const t=T(v);if(K(t))return t;s+=t;}return s;},
LEFT:a=>SD(a,true),
RIGHT:a=>SD(a,false),
LEN:a=>{const t=T(ev(a[0]));return K(t)?t:t.length;},
DATE:a=>{if(!a[2]||a[3])return V1;const p=a.map(n=>W(ev(n)));if(p.some(K))return p.find(K);const[y,m,d]=p;if(y<1900||y>9999)return V6;const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;return s>=61&&s<=2958465?s:V6;},
YEAR:a=>PT(a,0),
MONTH:a=>PT(a,1),
DAY:a=>PT(a,2)};
function ev(n){switch(n[0]){
case 'l':return n[1];
case 'r':return V(n[1],n[2]);
case 'g':return V1;
case 'x':return V4;
case 'n':{const v=ev(n[2]),x=N(v);return n[1]==='+'?v:K(x)?x:-x;}
case 'p':{const x=N(ev(n[1]));return K(x)?x:x/100;}
case 'f':{const f=FN[n[1]];return typeof f=='function'?f(n[2]):V4;}
case 'b':{const a=ev(n[2]);
if(n[1]==='&'){const s=T(a);if(K(s))return s;const t=T(ev(n[3]));return K(t)?t:s+t;}
if(!'^+-*/'.includes(n[1])){if(K(a))return a;const b=ev(n[3]);if(K(b))return b;const o=C(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[n[1]];}
const x=N(a);if(K(x))return x;const y=N(ev(n[3]));if(K(y))return y;
if(n[1]!=='^'){if(n[1]==='/')return y===0?V2:fin(x/y);return n[1]==='+'?fin(x+y):n[1]==='-'?fin(x-y):fin(x*y);}
if(x===0&&y===0)return V6;if(x===0&&y<0)return V2;
const p=x**y;return p!==p?V6:fin(p);}}}
return fs.map(c=>c.q+'\t'+Y(V(c.c,c.r))+'\n').join('');}
for(const id of f.readdirSync(I)){f.mkdirSync(O+'/'+id);f.writeFileSync(O+'/'+id+'/values.txt',run(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
