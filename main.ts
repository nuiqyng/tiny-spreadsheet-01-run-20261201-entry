import*as f from'node:fs';
let E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output';
let[DIV,VAL,REF,NAM,NA,NUM,CIR]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
let e=v=>v&&v.e;
let N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean';
let K=(c,r)=>String.fromCharCode(65+c)+(r+1);
let NR=/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;
let tn=v=>{if(N(v))return v;if(v==null)return 0;if(B(v))return+v;if(e(v))return v;let s=v.trim(),d=1;if(s.endsWith('%')){d=.01;s=s.slice(0,-1)}return NR.test(s)?+s*d:VAL};
let tt=v=>S(v)?v:v===null?'':B(v)?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
let tb=v=>{if(B(v))return v;if(v==null)return false;if(N(v))return v!==0;if(e(v))return v;return{true:1,false:0}[v.toLowerCase()]??VAL};
let g=v=>N(v)?0:S(v)?1:2,z=[0,'',false];
let cm=(a,b)=>{if(a==null)a=z[g(b)];if(b==null)b=z[g(a)];let x=g(a),y=g(b);if(x!=y)return(y<x)*2-1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
let EP=Date.UTC(1899,11,30);
let C,M,Y,Q,G;
let V=(c,r)=>{let k=K(c,r);if(M.has(k))return M.get(k);let l=C.get(k),v;if(l==null)v=null;else if(Q.has(k)){if(Y.has(k))v=CIR;else try{v=ev(l)}catch(o){v=o.e?o:VAL}}else v=l;M.set(k,v);return v};
let R=a=>{let o=[];for(let i=0,n=a[3]*a[4];i<n;i++)o.push(V(a[1]+i%a[3],a[2]+(i/a[3]|0)));return o};
let J=x=>Array.isArray(x)&&(x[0]=='r'||x[0]=='R');
let lk=(v,s,t)=>{let b=-1;for(let i=0;i<s.length;i++){let c=s[i];if(c===null||e(c)||g(c)!==g(v))continue;let d=cm(c,v);if(!t){if(!d)return i}else if(t>0?d<=0:d>=0)b=i;else break}return b};
let w=(x,c)=>{let v=c(ev(x));if(e(v))throw v;return v};
let nv=x=>w(x,tn),tv=x=>w(x,tt),bv=x=>w(x,tb);
let iv=x=>Math.trunc(w(x,tn));
let ab=(x,f)=>{let r=f(nv(x[1]),nv(x[2]));if(e(r))throw r;return r};
let ag=(a,m)=>{let s=0,c=0,A=Infinity,B=-Infinity;let p=v=>{if(N(v)){s+=v;c++;A=v<A?v:A;B=v>B?v:B}};for(let x of a){for(let v of J(x)?R(x):[nv(x)]){if(e(v))return v;p(v)}}return m<2?(!isFinite(s)?NUM:m==0?s:c?s/c:DIV):c?(m==2?A:B):0};
let cn=a=>{let c=0;for(let x of a){if(J(x)){for(let v of R(x))if(N(v))c++}else{try{let v=ev(x);if(N(v)||B(v)||S(v)&&!e(tn(v)))c++}catch(_){}}}return c};
let F=x=>{let n=x[0],a=x.slice(1);
 let i=['SUM','AVERAGE','MIN','MAX','COUNT'].indexOf(n);
 if(i>=0)return i==4?cn(a):ag(a,i);
 if(n=='IF'){let q=bv(a[0]);return q?ev(a[1]):a.length==3?ev(a[2]):false}
 if(n=='VLOOKUP'){let v=ev(a[0]);if(v===null)return NA;let t=a[1];if(!J(t))return VAL;let q=iv(a[2]);let ap=a.length>3?bv(a[3]):true;if(q<1)return VAL;if(q>t[3])return REF;let i=lk(v,R(['R',t[1],t[2],1,t[4]]),+ap);return i<0?NA:V(t[1]+q-1,t[2]+i)}
 if(n=='INDEX'){let t=a[0];if(!J(t))return VAL;let q=iv(a[1]);let r,o;if(a.length==2){r=q;o=1;if(t[4]==1&&t[3]>1)r=1,o=q}else{r=q;o=iv(a[2])}if(r<1||o<1)return VAL;if(r>t[4]||o>t[3])return REF;return V(t[1]+o-1,t[2]+r-1)}
 if(n=='MATCH'){let v=ev(a[0]);if(v===null)return NA;let t=a[1];if(!J(t))return VAL;let y=iv(a.length>2?a[2]:1);if(t[4]>1&&t[3]>1)return NA;let i=lk(v,R(t),Math.sign(y));return i<0?NA:i+1}
 if(n=='CONCAT'){let s='';for(let x of a){for(let v of J(x)?R(x):[ev(x)]){if(e(v))return v;s+=tt(v)}}return s}
 if(n=='LEN'||n=='LEFT'||n=='RIGHT'){let s=tv(a[0]);if(n=='LEN')return s.length;let q=iv(a.length>1?a[1]:1);if(q<0)return VAL;return n=='LEFT'?s.slice(0,q):q==0?'':s.slice(-q)}
 if(n=='DATE'){let v=a.map(iv);if(v[0]<1900||v[0]>9999)return NUM;let s=(Date.UTC(v[0],v[1]-1,v[2])-EP)/864e5;return s>=61&&s<=2958465?s:NUM}
 if(n=='YEAR'||n=='MONTH'||n=='DAY'){let q=nv(a[0]);let s=Math.floor(q);if(!(s>=61&&s<=2958465))return NUM;let t=new Date(EP+s*864e5);return n=='YEAR'?t.getUTCFullYear():n=='MONTH'?t.getUTCMonth()+1:t.getUTCDate()}
 return NAM;
};
let ev=x=>{
 if(x===undefined)return VAL;
 if(!Array.isArray(x)){if(e(x))throw x;return x}
 let k=x[0];
 if(k=='r'){let v=V(x[1],x[2]);if(e(v))throw v;return v}
 if(k=='R')throw VAL;
 if(k[0]=='u')return k=='u-'?-nv(x[1])||0:ev(x[1]);
 if(k=='%')return nv(x[1])/100;
 if(k=='&')return tv(x[1])+tv(x[2]);
 if(k=='^')return ab(x,(p,q)=>{if(p===0){if(q===0)return NUM;if(q<0)return DIV}let r=Math.pow(p,q);return r!==r||!isFinite(r)?NUM:r===0?0:r});
 if(k=='+'||k=='-'||k=='*'||k=='/')return ab(x,(p,q)=>{let r=k=='+'?p+q:k=='-'?p-q:k=='*'?p*q:q===0?DIV:p/q;return e(r)?r:isFinite(r)?r===0?0:r:NUM});
 if(k[0]=='='||k[0]=='<'||k[0]=='>'){let c=cm(ev(x[1]),ev(x[2]));return{'=':!c,'<>':!!c,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[k]}
 let r=F(x);if(e(r))throw r;return r;
};
let P=f=>{
 G=[];
 let p=0,L=f.length;
 let ws=()=>{while(p<L&&f[p]==' ')p++};
 let rf=()=>{let m=/^\$?([A-Za-z])\$?(\d+)/.exec(f.slice(p));if(!m||m[2]<1)return null;p+=m[0].length;return[(m[1].charCodeAt(0)|32)-97,m[2]-1]};
 let pr=()=>{
  let m=/^\d+(\.\d*)?|^\.\d+/.exec(f.slice(p));if(m){p+=m[0].length;return+m[0]}
  if(f[p]=='"'){let q=/^"((?:[^"]|"")*)"/.exec(f.slice(p));p+=q[0].length;return q[1].replace(/""/g,'"')}
  if(f[p]=='('){p++;let q=ex(1);ws();if(f[p]==')')p++;return q}
  let r=rf();
  if(r){let s=p;ws();if(f[p]==':'){p++;ws();let q=rf();if(q){let a=Math.min(r[0],q[0]),b=Math.max(r[0],q[0]),c=Math.min(r[1],q[1]),d=Math.max(r[1],q[1]);for(let y=c;y<=d;y++)for(let x=a;x<=b;x++)G.push(K(x,y));return['R',a,c,b-a+1,d-c+1]}p=s}G.push(K(r[0],r[1]));return['r',r[0],r[1],1,1]}
  let w='';while(p<L&&/[A-Za-z0-9]/.test(f[p]))w+=f[p++].toUpperCase();
  if(!w){p++;return null}
  ws();
  if(f[p]=='('){p++;let a=[];for(;;){ws();if(f[p]==')'){p++;break}a.push(f[p]==','?null:ex(1));if(f[p]==',')p++;else if(f[p]==')'){p++;break}}return[w,...a]}
  return w=='TRUE'?true:w=='FALSE'?false:NAM};
 let ex=m=>{let l;ws();let o0=f[p];if(o0=='-'||o0=='+'){p++;l=['u'+o0,ex(7)]}else l=pr();for(;;){ws();let o=f[p],q=0;
  if(o=='%'&&m<7){p++;l=['%',l];continue}
  if((o=='<'||o=='>')&&'=>'.includes(f[p+1]))o+=f[p+1],q=1;
  else{let i='=<>&+-*/^'.indexOf(o);if(i<0)break;q=+'111233445'[i]}
  if(q<m)break;p+=o.length;l=[o,l,ex(q+1)]}return l};
 return ex(1);
};
let ct=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
let fm=v=>v==null?'0':N(v)?v+'':S(v)?JSON.stringify(v):B(v)?v?'TRUE':'FALSE':v.e;
for(let id of f.readdirSync(I)){
 C=new Map();M=new Map();
 let fl=[],H=new Map();
 for(let ln of f.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
  if(!ln)continue;
  let[r,s]=ln.split('\t');
  if(s[0]=='='){C.set(r,P(s.slice(1)));fl.push(r);H.set(r,G)}else C.set(r,ct(s));
 }
 Q=new Set(fl);
 Y=new Set();
 for(let k of fl){let s=new Set,q=[k];while(q.length){let x=q.pop();for(let y of H.get(x)||[]){if(y===k)Y.add(k);if(!s.has(y)){s.add(y);q.push(y)}}}}
 f.mkdirSync(O+'/'+id,{recursive:true});
 f.writeFileSync(O+'/'+id+'/values.txt',fl.map(k=>k+'\t'+fm(V(k.charCodeAt(0)-65,k.slice(1)-1))+'\n').join(''));
}
