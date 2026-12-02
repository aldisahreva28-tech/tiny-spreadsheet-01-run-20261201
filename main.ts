import fs from'node:fs';
const V={e:'#VALUE!'},A={e:'#N/A'},U={e:'#NUM!'},D={e:'#DIV/0!'},Y={e:'#REF!'},C={e:'#CIRC!'},H={e:'#NAME?'};
const isE=v=>typeof v?.e=='string',N=v=>v===+v,S=v=>v===String(v),B=v=>v===!!v;
const fin=x=>isFinite(x)?x:U;
const EM=Date.UTC(1899,11,30);
let val,F;
const TR=/\d+(\.\d+)?|"([^"]|"")*"|\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?(?![A-Za-z0-9_.(])|[A-Za-z_][\w.]*|[<>=]+|[^\w\s".]/g;
const tk=s=>s.match(TR).map(t=>/^\d/.test(t)?['n',+t]:t[0]=='"'?['s',t]:/^\$?[A-Z]\$?[1-9]/.test(t)?['r',t.replaceAll('$','')]:/^[A-Za-z_]/.test(t)?['w',t.toUpperCase()]:['o',t]);
const cv=s=>[s.charCodeAt(0)&31,+s.slice(1)];
const tn=(v,m=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))=>N(v)?v:v==null?0:isE(v)?v:B(v)?v?1:0:m?m[5]?+m[1]/100:+m[1]:V;
const tt=v=>S(v)?v:v==null?'':isE(v)?v:B(v)?v?'TRUE':'FALSE':v==0?'0':`${+v.toPrecision(15)}`;
const tb=v=>B(v)||isE(v)?v:v==null?false:N(v)?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:V;
const rk=v=>N(v)?0:S(v)?1:2;
const bl=(v,t)=>v==null?(N(t)?0:S(t)?'':false):v;
const od=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const ct=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const cn=(a,l,h)=>a.length<l||a.length>h;
function bn(o,a,b){if(o=='&')return(s=>isE(s)?s:(t=>isE(t)?t:s+t)(tt(b)))(tt(a));
if('<=>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const d=od(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
const x=tn(a);if(isE(x))return x;const y=tn(b);if(isE(y))return y;const p=x**y;
return o=='+'?fin(x+y):o=='-'?fin(x-y):o=='*'?fin(x*y):o=='/'?y==0?D:fin(x/y):x==0?y==0?U:y<0?D:0:p!=p?U:fin(p)}
const SG=(o,c)=>()=>{const x=tn(c());return o=='+'?c():isE(x)?x:-x||0};
const PC=c=>()=>{const x=tn(c());return isE(x)?x:x/100};
function pa(s,refs){const t=tk(s);let i=0;const op=v=>t[i]&&t[i][1]==v;
const pr=()=>{const x=t[i++];if(!x)throw 0;if(x[0]=='n')return()=>x[1];if(x[0]=='s')return()=>x[1].slice(1,-1).replace(/""/g,'"');
if(x[0]=='r'){const p=x[1].split(':'),a=cv(p[0]),b=cv(p[1]||p[0]),s=p.length==1,q=s?[a[0],a[1],a[0],a[1]]:[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],f=()=>s?val(a[0],a[1]):V;refs.push(f.q=q);return f}
if(x[0]=='w'){if(op('(')){i++;const g=[];while(!op(')')){g.push(pe(0));if(op(','))i++}i++;return()=>Object.hasOwn(F,x[1])?F[x[1]](g):H}return x[1]=='TRUE'?()=>true:x[1]=='FALSE'?()=>false:()=>H}
if(x[1]=='('){const e=pe(0);if(!op(')'))throw 0;i++;return e}throw 0};
const un=()=>op('-')||op('+')?SG(t[i++][1],un()):pr();
const pe=m=>{let a=un();while(op('%')){i++;a=PC(a)}for(let x,p;(x=t[i])&&x[0]=='o'&&(p='111233445'['=<>&+-*/^'.indexOf(x[1][0])])>=m;){i++;const o=x[1],l=a,r=pe(+p+1);a=()=>bn(o,l(),r())}return a};
const z=pe(0);if(t[i])throw 0;return z}
function wb(text){const cells=[];for(const m of text.matchAll(/(\w)(\d+)\t(.*)/g))cells.push({f:m[1]+m[2],c:m[1].charCodeAt(0)&31,r:+m[2],s:m[3]});
const at={};for(const x of cells){x.F=x.s[0]=='=';x.a=x.F&&pa(x.s.slice(1),x.q=[]);x.v=x.F?void 0:ct(x.s);at[x.r*32+x.c]=x}
const fs=cells.filter(x=>x.F);
for(const f of fs)f.d=[...new Set(f.q.flatMap(w=>fs.filter(g=>g.c>=w[0]&&g.c<=w[2]&&g.r>=w[1]&&g.r<=w[3])))];
for(const f of fs){const s=[],k=[...f.d];while(k.length){const w=k.pop();if(w==f){f.C=1;break}if(!s.includes(w)){s.push(w);k.push(...w.d)}}}
val=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.F)return x.v;if(x.C)return C;if(x.v===undefined&&(x.v=x.a())===null)x.v=0;return x.v};
const cs=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
const ns=a=>{const o=[];for(const g of a){let q=g.q;if(q){for(const v of cs(q))if(isE(v))return v;else if(N(v))o.push(v)}else if(isE(q=tn(g())))return q;else o.push(q)}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0,x;k<l.length;k++){x=l[k];if(x==null||v==null||isE(x)||isE(v)||rk(x)-rk(v))continue;const o=od(x,v);if(!t){if(!o)return k}else if(t*o<=0)f=k;else break}return f};
const gi=g=>(v=>isE(v)?v:Math.trunc(v))(tn(g()));
const sd=(a,l)=>{if(cn(a,1,2))return V;const t=tt(a[0]());if(isE(t))return t;const n=a.length==2?gi(a[1]):1;return isE(n)||n<0?V:l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(a.length!=1)return V;let n=tn(a[0]());if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date(n*864e5+EM);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ag=(a,f)=>{const x=ns(a);return isE(x)?x:f(x)};
F={
SUM:a=>ag(a,x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0,v;for(const g of a){const q=g.q;if(q){for(const w of cs(q))if(N(w))n++;continue}if(N(v=g())||B(v)||S(v)&&N(tn(v)))n++}return n},
IF:a=>cn(a,2,3)?V:(c=>isE(c)?c:c?a[1]():a.length==3?a[2]():false)(tb(a[0]())),
VLOOKUP:a=>{if(cn(a,3,4))return V;const v=a[0]();if(isE(v))return v;if(v==null)return A;const q=a[1].q;if(!q)return V;const c=gi(a[2]);if(isE(c))return c;const p=a.length==4?tb(a[3]()):true;if(isE(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return Y;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:val(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(cn(a,2,3))return V;const q=a[0].q;if(!q)return V;let r=gi(a[1]);if(isE(r))return r;let c=a.length==3?gi(a[2]):1;if(isE(c))return c;if(a.length<3&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return Y;return val(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(cn(a,2,3))return V;const v=a[0]();if(isE(v))return v;if(v==null)return A;const q=a[1].q;if(!q)return V;let t=a.length==3?gi(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=lk(v,cs(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const g of a){const q=g.q;for(const v of q?cs(q):[g()]){const t=tt(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>a.length==1?(t=>isE(t)?t:t.length)(tt(a[0]())):V,
DATE:a=>{if(cn(a,3,3))return V;const p=a.map(gi),e=p.find(isE);if(e)return e;if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EM)/864e5;return s>=61&&s<=2958465?s:U},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
return fs.map(x=>{const v=val(x.c,x.r);return x.f+'\t'+(isE(v)?v.e:B(v)?v?'TRUE':'FALSE':S(v)?'"'+v+'"':''+v)+'\n'}).join('')}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I)){const p=I+'/'+id,o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(p+'/workbook.txt')+''))}
