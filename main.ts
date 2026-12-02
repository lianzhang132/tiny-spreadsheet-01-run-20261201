import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
import{join as j}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D='#DIV/0!',V='#VALUE!',R='#REF!',N='#NAME?',A='#N/A',U='#NUM!',C='#CIRC!';
const X=v=>S1(v)&&v[0]=='#',G=v=>v&&typeof v=='object'&&'R'in v;
const Z=v=>{if(X(v))throw v;return v;};
const F=Number.isFinite,T=Math.trunc,D0=Date.UTC(1899,11,30);
const N1=v=>typeof v=='number',S1=v=>typeof v=='string',B1=v=>typeof v=='boolean',tp=v=>N1(v)?0:S1(v)?1:2;
let B=new Map(),M=new Map(),SK=new Set();
function co(v,k){
 if(G(v))v=un(v);
 if(X(v))return v;
 if(k==0){
  if(N1(v))return v;
  if(B1(v))return+v;
  if(v==null)return 0;
  if(S1(v)){let t=v.trim(),d=1;if(t.endsWith('%')){t=t.slice(0,-1);d=100;}if(!/^[+-]?\d*\.?\d+(e[+-]?\d+)?$/i.test(t))return V;return Number(t)/d;}
 }else if(k==1){
  if(S1(v))return v;
  if(v==null)return'';
  if(B1(v))return v?'TRUE':'FALSE';
  if(N1(v))return String(+v.toPrecision(15));
 }else{
  if(B1(v))return v;
  if(N1(v))return v!==0;
  if(v==null)return false;
  if(S1(v)){const l=v.toLowerCase();return l=='true'?true:l=='false'?false:V;}
 }
 return V;
}
function un(v){if(!G(v))return v;const a=v.R;return a[0]==a[2]&&a[1]==a[3]?val([a[0],a[1]]):V;}
function cp(op,a,b){
 a=Z(un(a));b=Z(un(b));
 if(a==null&&b==null)return op=='='||op=='<='||op=='>=';
 if(a==null)a=B1(b)?false:N1(b)?0:'';
 if(b==null)b=B1(a)?false:N1(a)?0:'';
 const q=tp(a),w=tp(b);
 if(q!=w){const d=q-w;return op=='='?false:op=='<>'?true:op=='<'?d<0:op=='>'?d>0:op=='<='?d<=0:d>=0;}
 let c;
 if(S1(a)){const x=a.toLowerCase(),y=b.toLowerCase();c=x<y?-1:x>y?1:0;}
 else c=a<b?-1:a>b?1:0;
 return op=='='?c==0:op=='<>'?c!=0:op=='<'?c<0:op=='>'?c>0:op=='<='?c<=0:c>=0;
}
function op(o,a,b){
 a=Z(un(a));b=Z(un(b));
 if(o=='&'){a=Z(co(a,1));b=Z(co(b,1));return a+b;}
 a=Z(co(a,0));b=Z(co(b,0));
 if(o=='^'){if(a===0&&b===0)return U;if(a===0&&b<0)return D;const r=Math.pow(a,b);return F(r)?r:U;}
 let r;
 if(o=='+')r=a+b;else if(o=='-')r=a-b;else if(o=='*')r=a*b;else{if(b===0)return D;r=a/b;}
 return F(r)?r:U;
}
function ps(s){return pr({s:s,i:0},0);}
const OP=[['<=','>=','<>','=','<','>'],['&'],['+','-'],['*','/'],['^']];
function pr(t,l){
 if(l>4)return pS(t);
 let x=pr(t,l+1);
 for(;;){
  const o=OP[l].find(q=>t.s.startsWith(q,t.i));
  if(!o)return x;
  t.i+=o.length;const y=pr(t,l+1);
  x=l?op(o,x,y):cp(o,x,y);
 }
}
function pS(t){
 if(t.s[t.i]=='-'){t.i++;return -Z(co(un(pS(t)),0));}
 let n=pP(t);
 while(t.s[t.i]=='%'){t.i++;n=Z(co(un(n),0))/100;}
 return n;
}
function pP(t){
 const ch=t.s[t.i];
 if(ch=='('){t.i++;const e=pr(t,0);if(t.s[t.i]==')')t.i++;return e;}
 if(ch=='"'){t.i++;let s='';while(t.i<t.s.length&&t.s[t.i]!='"')s+=t.s[t.i++];t.i++;return s;}
 if(ch>='0'&&ch<='9'){const m=/^\d+(\.\d+)?/.exec(t.s.slice(t.i));t.i+=m[0].length;return+m[0];}
 if(ch=='$'||ch>='A'&&ch<='Z'||ch>='a'&&ch<='z'){
  const m=/^\$?([A-Za-z]+)\$?(\d*)/.exec(t.s.slice(t.i)),w=m[1].toUpperCase(),d=m[2];
  t.i+=m[0].length;
  if(d&&w.length==1){
   const c=w.charCodeAt(0)-65,r=+d;
   if(t.s[t.i]==':'){t.i++;const n=/^\$?([A-Za-z])\$?(\d+)/.exec(t.s.slice(t.i));t.i+=n[0].length;const b=[n[1].toUpperCase().charCodeAt(0)-65,+n[2]];return{R:[Math.min(c,b[0]),Math.min(r,b[1]),Math.max(c,b[0]),Math.max(r,b[1])]};}
   return{R:[c,r,c,r]};
  }
  if(t.s[t.i]=='('){t.i++;const a=[];for(;t.s[t.i]&&t.s[t.i]!=')';t.i+=t.s[t.i]==','?1:0)a.push(pr(t,0));t.i++;return cl(w,a);}
  if(!d&&(w=='TRUE'||w=='FALSE'))return w=='TRUE';
  return N;
 }
 return N;
}
function rc(a){const o=[];for(let r=a[1];r<=a[3];r++)for(let c=a[0];c<=a[2];c++)o.push([c,r]);return o;}
function lk(v,ls,ty){
 let b=-1;
 for(let i=0;i<ls.length;i++){
  const c=ls[i];
  if(c==null||X(c)||tp(c)!=tp(v))continue;
  const g=S1(v)?(c.toLowerCase()<v.toLowerCase()?-1:c.toLowerCase()>v.toLowerCase()?1:0):c<v?-1:c>v?1:0;
  if(!ty){if(!g)return i;}
  else if(g>0)break;else b=i;
 }
 return b;
}
function ea(a,f){for(const x of a){if(G(x))for(const c of rc(x.R))f(val(c),1);else f(x,0);}}
function ag(fn,a){
 if(!a.length)return V;
 let s=0,k=0,mn=Infinity,mx=-Infinity;
 ea(a,(x,r)=>{const v=Z(r?x:co(x,0));if(N1(v)){s+=v;k++;if(v<mn)mn=v;if(v>mx)mx=v;}});
 return[F(s)?s:U,k?s/k:D,k?mn:0,k?mx:0][fn];
}
function lu(a,m){
 if(a.length<2||a.length>(m?3:4))return V;
 if(m==1){
  const t=a[0];if(!G(t))return V;
  const q=t.R,w=q[2]-q[0]+1,h=q[3]-q[1]+1;
  let r=T(Z(co(a[1],0))),c=1;
  if(a.length==2){if(h==1&&w>1){c=r;r=1;}}
  else c=T(Z(co(a[2],0)));
  if(r<1||c<1)return V;
  if(r>h||c>w)return R;
  return val([q[0]+c-1,q[1]+r-1]);
 }
 let v=Z(un(a[0]));if(v==null)return A;
 const t=a[1];if(!G(t))return V;
 const q=t.R,w=q[2]-q[0]+1,h=q[3]-q[1]+1;
 if(m==0){
  let c=T(Z(co(a[2],0)));
  let ap=true;if(a.length==4)ap=Z(co(a[3],2));
  if(c<1)return V;if(c>w)return R;
  const col=[];for(let r=0;r<h;r++)col.push(val([q[0],q[1]+r]));
  const i=lk(v,col,ap?1:0);if(i<0)return A;
  return val([q[0]+c-1,q[1]+i]);
 }
 let ty=1;if(a.length==3)ty=Math.sign(T(Z(co(a[2],0))));
 if(h>1&&w>1)return A;
 const i=lk(v,rc(q).map(val),ty);return i<0?A:i+1;
}
function lr(w,a){
 if(a.length<1||a.length>2)return V;
 const t=Z(co(a[0],1));
 let n=1;if(a.length==2)n=T(Z(co(a[1],0)));
 if(n<0)return V;
 return w==0?t.slice(0,n):n==0?'':t.slice(-n);
}
function ym(w,a){
 if(a.length!=1)return V;
 const s=Z(co(a[0],0)),f=T(s);
 if(f<61||f>2958465)return U;
 const t=new Date(D0+f*864e5);
 return w==0?t.getUTCFullYear():w==1?t.getUTCMonth()+1:t.getUTCDate();
}
const FN={
 SUM:a=>ag(0,a),AVERAGE:a=>ag(1,a),MIN:a=>ag(2,a),MAX:a=>ag(3,a),
 COUNT:a=>{if(!a.length)return V;let k=0;ea(a,(x,r)=>{if(r){if(N1(x))k++;}else if(N1(x)||B1(x))k++;else if(S1(x)&&!X(co(x,0)))k++;});return k;},
 IF:a=>{if(a.length<2||a.length>3)return V;const c=Z(co(a[0],2));return c?a[1]:a.length>2?a[2]:false;},
 VLOOKUP:a=>lu(a,0),INDEX:a=>lu(a,1),MATCH:a=>lu(a,2),
 CONCAT:a=>{if(!a.length)return V;let s='';ea(a,x=>{s+=Z(co(x,1));});return s;},
 LEFT:a=>lr(0,a),RIGHT:a=>lr(1,a),
 LEN:a=>{if(a.length!=1)return V;const t=Z(co(a[0],1));return t.length;},
 DATE:a=>{if(a.length!=3)return V;const y=Z(co(a[0],0)),m=Z(co(a[1],0)),d=Z(co(a[2],0)),s=Math.round((Date.UTC(T(y),T(m)-1,T(d))-D0)/864e5);return !F(s)||s<61||s>2958465?U:s;},
 YEAR:a=>ym(0,a),MONTH:a=>ym(1,a),DAY:a=>ym(2,a)};
function cl(nm,a){const f=FN[nm];return f?f(a):N;}
function val(c){
 const k=c[0]*1000+c[1],x=B.get(k);
 if(!x)return null;
 if(!('t'in x))return x.v;
 if(M.has(k))return M.get(k);
 if(SK.has(k))return C;
 SK.add(k);let v;try{v=un(ps(x.t));}catch(e){v=S1(e)?e:V;}SK.delete(k);M.set(k,v);return v;
}
function fm(v){return v==null?'0':X(v)?v:N1(v)?String(v):S1(v)?'"'+v+'"':v?'TRUE':'FALSE';}
for(const id of b(I).sort()){
 const ls=c(j(I,id,'workbook.txt'),'utf8').split('\n').filter(l=>l);
 B=new Map();M=new Map();SK=new Set();
 const fs=[];
 for(const ln of ls){
  const t=ln.indexOf('\t'),q=ln.slice(0,t),ct=ln.slice(t+1),cc=q.charCodeAt(0)-65,r=+q.slice(1),k=cc*1000+r;
  const v=ct[0]=='='?{t:ct.slice(1)}:ct[0]=="'"?{v:ct.slice(1)}:ct=='TRUE'?{v:true}:ct=='FALSE'?{v:false}:/^-?\d+(\.\d+)?$/.test(ct)?{v:+ct}:{v:ct};
  B.set(k,v);if('t'in v)fs.push(k);
 }
 a(j(O,id),{recursive:true});
 d(j(O,id,'values.txt'),fs.map(k=>{const cc=k/1000|0,r=k%1000;return String.fromCharCode(65+cc)+r+'\t'+fm(val([cc,r]))+'\n';}).join(''));
}
