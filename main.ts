import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
let E=c=>({e:c}),DIV=E('#DIV/0!'),VAL=E('#VALUE!'),REF=E('#REF!'),NAM=E('#NAME?'),NA=E('#N/A'),NUM=E('#NUM!'),CIR=E('#CIRC!');
let e=v=>v&&typeof v=='object';
let K=(c,r)=>String.fromCharCode(65+c)+(r+1);
let NR=/^\s*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?\s*$/;
let tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;if(e(v))return v;if(!NR.test(v))return VAL;let s=v.trim(),d=1;if(s.endsWith('%')){d=.01;s=s.slice(0,-1)}return parseFloat(s)*d};
let tt=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':String(Number(v.toPrecision(15)));
let tb=v=>{if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;if(e(v))return v;let l=v.toLowerCase();return l=='true'?true:l=='false'?false:VAL};
let cm=(a,b)=>{if(e(a))return a;if(e(b))return b;if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;else if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;let x=typeof a=='number'?0:typeof a=='string'?1:2,y=typeof b=='number'?0:typeof b=='string'?1:2;if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
let EP=Date.UTC(1899,11,30);
let ds=(y,m,d)=>(Date.UTC(y,m-1,d)-EP)/864e5;
let yd=s=>{let t=new Date(EP+s*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
let C,M,Y;
let V=(c,r)=>{let k=K(c,r);if(M.has(k))return M.get(k);let l=C.get(k),v;if(l===undefined)v=null;else if(l.f)v=Y.has(k)?CIR:ev(l.f);else v=l;M.set(k,v);return v};
let R=a=>{if(a[0]=='r')return[V(a[1],a[2])];let o=[];for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++)o.push(V(c,r));return o};
let W=t=>t[0]=='r'?1:t[3]-t[1]+1,H=t=>t[0]=='r'?1:t[4]-t[2]+1;
let lk=(v,s,t)=>{let b=-1;for(let i=0;i<s.length;i++){let c=s[i];if(c===null||e(c)||typeof c!==typeof v)continue;let d=cm(c,v);if(t===0){if(d===0)return i}else if(t===1){if(d<=0)b=i;else break}else{if(d>=0)b=i;else break}}return b};
let nv=x=>{let v=ev(x);return e(v)?v:tn(v)};
let tv=x=>{let v=ev(x);return e(v)?v:tt(v)};
let bv=x=>{let v=ev(x);return e(v)?v:tb(v)};
let iv=x=>{let q=nv(x);return e(q)?q:Math.trunc(q)};
let ag=(a,m)=>{if(!a.length)return VAL;let s=0,c=0,A=Infinity,B=-Infinity;let p=v=>{if(typeof v=='number'){s+=v;c++;if(v<A)A=v;if(v>B)B=v}};for(let x of a){if(x[0]=='r'||x[0]=='R'){for(let v of R(x)){if(e(v))return v;p(v)}}else{let q=nv(x);if(e(q))return q;p(q)}}if(m<2){if(!isFinite(s))return NUM;return m==0?s:c?s/c:DIV}return c?(m==2?A:B):0};
let cn=a=>{if(!a.length)return VAL;let c=0;for(let x of a){if(x[0]=='r'||x[0]=='R'){for(let v of R(x))if(typeof v=='number')c++}else{let v=ev(x);if(e(v)||v===null)continue;if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'&&!e(tn(v)))c++}}return c};
let F=(n,a)=>{
 if(n=='SUM')return ag(a,0);
 if(n=='AVERAGE')return ag(a,1);
 if(n=='MIN')return ag(a,2);
 if(n=='MAX')return ag(a,3);
 if(n=='COUNT')return cn(a);
 if(n=='IF'){if(a.length<2||a.length>3)return VAL;let q=bv(a[0]);if(e(q))return q;return q?ev(a[1]):a.length==3?ev(a[2]):false}
 if(n=='VLOOKUP'){if(a.length<3||a.length>4)return VAL;let v=ev(a[0]);if(e(v))return v;if(v===null)return NA;let t=a[1];if(t[0]!='r'&&t[0]!='R')return VAL;let q=iv(a[2]);if(e(q))return q;let ap=true;if(a.length==4){ap=bv(a[3]);if(e(ap))return ap}if(q<1)return VAL;if(q>W(t))return REF;let i=lk(v,R(['R',t[1],t[2],t[1],t[2]+H(t)-1]),ap?1:0);return i<0?NA:V(t[1]+q-1,t[2]+i)}
 if(n=='INDEX'){if(a.length<2||a.length>3)return VAL;let t=a[0];if(t[0]!='r'&&t[0]!='R')return VAL;let r,o;if(a.length==2){let q=iv(a[1]);if(e(q))return q;if(H(t)==1&&W(t)>1){r=1;o=q}else{r=q;o=1}}else{r=iv(a[1]);if(e(r))return r;o=iv(a[2]);if(e(o))return o}if(r<1||o<1)return VAL;if(r>H(t)||o>W(t))return REF;return V(t[1]+o-1,t[2]+r-1)}
 if(n=='MATCH'){if(a.length<2||a.length>3)return VAL;let v=ev(a[0]);if(e(v))return v;if(v===null)return NA;let t=a[1];if(t[0]!='r'&&t[0]!='R')return VAL;let y=1;if(a.length==3){y=iv(a[2]);if(e(y))return y;y=Math.sign(y)}if(H(t)>1&&W(t)>1)return NA;let i=lk(v,R(t),y);return i<0?NA:i+1}
 if(n=='CONCAT'){if(!a.length)return VAL;let s='';for(let x of a){if(x[0]=='r'||x[0]=='R'){for(let v of R(x)){if(e(v))return v;s+=tt(v)}}else{let v=ev(x);if(e(v))return v;s+=tt(v)}}return s}
 if(n=='LEFT'||n=='RIGHT'){if(a.length<1||a.length>2)return VAL;let v=ev(a[0]);if(e(v))return v;let s=tt(v),q=1;if(a.length==2){q=iv(a[1]);if(e(q))return q}if(q<0)return VAL;return n=='LEFT'?s.slice(0,q):q==0?'':s.slice(-q)}
 if(n=='LEN'){if(a.length!=1)return VAL;let v=ev(a[0]);if(e(v))return v;return tt(v).length}
 if(n=='DATE'){if(a.length!=3)return VAL;let y=iv(a[0]);if(e(y))return y;let m=iv(a[1]);if(e(m))return m;let d=iv(a[2]);if(e(d))return d;if(y<1900||y>9999)return NUM;let s=ds(y,m,d);return s>=61&&s<=2958465?s:NUM}
 if(n=='YEAR'||n=='MONTH'||n=='DAY'){if(a.length!=1)return VAL;let q=nv(a[0]);if(e(q))return q;let s=Math.floor(q);if(!(s>=61&&s<=2958465))return NUM;return yd(s)[n=='YEAR'?0:n=='MONTH'?1:2]}
 return NAM;
};
let ev=x=>{
 let k=x[0];
 if(k=='n'||k=='s'||k=='b')return x[1];
 if(k=='z')return null;
 if(k=='N')return NAM;
 if(k=='r')return V(x[1],x[2]);
 if(k=='R')return VAL;
 if(k=='f')return F(x[1],x[2]);
 if(k=='u-'){let q=nv(x[1]);return e(q)?q:q===0?0:-q}
 if(k=='u+')return ev(x[1]);
 if(k=='%'){let q=nv(x[1]);return e(q)?q:q/100}
 if(k=='&'){let a=tv(x[1]);if(e(a))return a;let b=tv(x[2]);return e(b)?b:a+b}
 if(k=='^'){let p=nv(x[1]);if(e(p))return p;let q=nv(x[2]);if(e(q))return q;if(p===0){if(q===0)return NUM;if(q<0)return DIV}let r=Math.pow(p,q);return isNaN(r)||!isFinite(r)?NUM:r===0?0:r}
 if(k=='+'||k=='-'||k=='*'||k=='/'){let p=nv(x[1]);if(e(p))return p;let q=nv(x[2]);if(e(q))return q;let r;if(k=='+')r=p+q;else if(k=='-')r=p-q;else if(k=='*')r=p*q;else{if(q===0)return DIV;r=p/q}return isFinite(r)?r===0?0:r:NUM}
 let a=ev(x[1]);if(e(a))return a;let b=ev(x[2]);if(e(b))return b;let c=cm(a,b);if(k=='=')return c===0;if(k=='<>')return c!==0;if(k=='<')return c<0;if(k=='>')return c>0;if(k=='<=')return c<=0;return c>=0;
};
let P=f=>{
 let p=0,L=f.length;
 let ws=()=>{while(p<L&&f[p]==' ')p++};
 let rf=()=>{let s=p;if(f[p]=='$')p++;let w='';while(p<L&&/[A-Za-z]/.test(f[p]))w+=f[p++].toUpperCase();if(w.length!=1){p=s;return null}if(f[p]=='$')p++;let d='';while(p<L&&f[p]>='0'&&f[p]<='9')d+=f[p++];if(!d.length){p=s;return null}let r=+d;if(r<1||r>999){p=s;return null}return[w.charCodeAt(0)-65,r-1]};
 let pr=()=>{ws();let c=f[p];
  if(c>='0'&&c<='9'||c=='.'&&p+1<L&&f[p+1]>='0'&&f[p+1]<='9'){let s='';while(p<L&&(f[p]>='0'&&f[p]<='9'||f[p]=='.'))s+=f[p++];return['n',parseFloat(s)]}
  if(c=='"'){p++;let s='';while(p<L){if(f[p]=='"'){if(f[p+1]=='"'){s+='"';p+=2}else{p++;break}}else s+=f[p++]}return['s',s]}
  if(c=='('){p++;let q=ex(1);ws();if(f[p]==')')p++;return q}
  let r=rf();
  if(r){let s=p;ws();if(f[p]==':'){p++;ws();let r2=rf();if(r2)return['R',Math.min(r[0],r2[0]),Math.min(r[1],r2[1]),Math.max(r[0],r2[0]),Math.max(r[1],r2[1])];p=s}return['r',r[0],r[1]]}
  let w='';while(p<L&&/[A-Za-z0-9]/.test(f[p]))w+=f[p++].toUpperCase();
  if(!w.length){p++;return['z']}
  ws();
  if(f[p]=='('){p++;let a=[];ws();if(f[p]==')')p++;else for(;;){ws();if(f[p]==','||f[p]==')')a.push(['z']);else a.push(ex(1));ws();if(f[p]==','){p++;continue}if(f[p]==')'){p++;break}break}return['f',w,a]}
  if(w=='TRUE')return['b',true];
  if(w=='FALSE')return['b',false];
  return['N']};
 let un=()=>{ws();if(f[p]=='-'){p++;return['u-',un()]}if(f[p]=='+'){p++;return['u+',un()]}return pr()};
 let ex=m=>{let l=un();for(;;){ws();let o=null,q=0;
  if(f[p]=='%'&&6>=m){p++;l=['%',l];continue}
  if(f[p]=='&')q=2,o='&';
  else if(f[p]=='+'||f[p]=='-')q=3,o=f[p];
  else if(f[p]=='*'||f[p]=='/')q=4,o=f[p];
  else if(f[p]=='^')q=5,o='^';
  else if(f.startsWith('<=',p)||f.startsWith('>=',p)||f.startsWith('<>',p))q=1,o=f.substr(p,2);
  else if(f[p]=='='||f[p]=='<'||f[p]=='>')q=1,o=f[p];
  else break;
  if(q<m)break;
  p+=o.length;
  l=[o,l,ex(q+1)]}
  return l};
 return ex(1);
};
let wk=(x,f)=>{if(Array.isArray(x)){f(x);for(let i=0;i<x.length;i++)wk(x[i],f)}};
let ct=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?parseFloat(c):c;
let fm=v=>v===null?'0':typeof v=='number'?String(v):typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.e;
for(let id of readdirSync(I).sort()){
 C=new Map();M=new Map();
 let fl=[];
 for(let ln of readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
  if(!ln)continue;
  let t=ln.indexOf('\t'),r=ln.slice(0,t),s=ln.slice(t+1);
  if(s[0]=='='){C.set(r,{f:P(s.slice(1))});fl.push(r)}else C.set(r,ct(s));
 }
 let fk=new Set(fl),eg=new Map();
 for(let k of fl){let s=new Set();wk(C.get(k).f,x=>{if(x[0]=='r'){let q=K(x[1],x[2]);if(fk.has(q))s.add(q)}else if(x[0]=='R'){for(let r=x[2];r<=x[4];r++)for(let c=x[1];c<=x[3];c++){let q=K(c,r);if(fk.has(q))s.add(q)}}});eg.set(k,s)}
 Y=new Set();
 for(let k of fl){let sn=new Set(eg.get(k)),st=[...sn],fd=false;while(st.length){let x=st.pop();if(x===k){fd=true;break}for(let y of eg.get(x))if(!sn.has(y)){sn.add(y);st.push(y)}}if(fd)Y.add(k)}
 let o=[];
 for(let k of fl)o.push(k+'\t'+fm(V(k.charCodeAt(0)-65,parseInt(k.slice(1),10)-1))+'\n');
 mkdirSync(O+'/'+id,{recursive:true});
 writeFileSync(O+'/'+id+'/values.txt',o.join(''));
}
