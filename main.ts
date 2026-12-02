import fs from'node:fs';const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;const E=c=>({e:c}),e=v=>v&&v.e,U=E('#VALUE!'),J=E('#N/A'),D=E('#DIV/0!'),Z=E('#NUM!'),T0=-2209161600000;let C,Q,Y,M,K,p,s,q;const k=s=>(s=s.replace(/\$/g,''),((s.charCodeAt(0)|32)-97)*1000+ +s.slice(1));
const n=v=>e(v)?v:typeof v=='number'?v:typeof v=='boolean'?+v:v==null?0:(s=v.trim(),q=s.endsWith('%'),q?s=s.slice(0,-1):0,/^[+-]?[\d.]+([eE][+-]?\d+)?$/.test(s)&&!isNaN(+s)?+s*(q?.01:1):U);
const t=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const o=v=>e(v)||typeof v=='boolean'?v:typeof v=='number'?!!v:v==null?false:((v=v.toLowerCase())=='true'?true:v=='false'?false:U);
function c(a,b){let q=v=>typeof v=='number'?0:typeof v=='string'?1:2;if(a===undefined)a=[0,'',false][q(b)];if(b===undefined)b=[0,'',false][q(a)];let x=q(a),z=q(b);if(x!=z)return x<z?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return x<2?a<b?-1:a>b?1:0:(a?1:0)-(b?1:0)}
const tk=s=>{K=[];s.replace(/"([^"]|"")*"|[A-Za-z_$][\w$]*|\d+\.?\d*|<>|<=|>=|\S/g,w=>{let d=w[0];K.push(d=='"'?['t',w.slice(1,-1).replace(/""/g,'"')]:d>='0'&&d<='9'?['n',+w]:/[A-Za-z_$]/.test(d)?['w',w]:['o',w])});p=0};
const is=x=>K[p]&&K[p][0]=='o'&&K[p][1]==x?K[p]:0;
const P=i=>{let l=i<4?P(i+1):u();for(;;){let t=K[p];if(i>4||!t||!['=<> <= >=','&','+-','*/','^'][i].includes(t[1]))break;p++;l=[t[1],l,P(i+1)]}return l};
function u(){let t=is('-')||is('+');if(t){p++;return t[1]=='-'?['*',['n',-1],u()]:u()}return g()}
function g(){let l=h();while(is('%')){p++;l=['/',l,['n',100]]}return l}
function h(){let t=K[p++];if(!t)return['!',0];if(t[0]=='n'||t[0]=='t')return t;if(t[1]=='('){let x=P(0);p++;return x}if(t[0]=='w'){let w=t[1];if(/^\$?[A-Za-z]\$?\d{1,3}$/.test(w)){let a=k(w);if(a%1000>=1){if(is(':')){p++;return['R',a,k(K[p++][1])]}return['r',a]}}let q=w.toLowerCase();if(q=='true'||q=='false')return['b',q=='true'];if(is('(')){p++;let a=[];while(!is(')')){a.push(P(0));if(is(','))p++;else break}p++;return['f',w.toUpperCase(),a]}return['!',w]}return['!',0]}
function j(a,f){let A=a[1],B=a[2],x=(A/1000)|0,y=A%1000,u=(B/1000)|0,v=B%1000;for(let r=Math.min(y,v),R=Math.max(y,v);r<=R;r++)for(let s=Math.min(x,u),S=Math.max(x,u);s<=S;s++)f(s*1000+r)}
function r(a,o){if(Array.isArray(a)){if(a[0]=='r'){if(Array.isArray(C[a[1]]))o.push(a[1])}else if(a[0]=='R')j(a,x=>{if(Array.isArray(C[x]))o.push(x)});else a.forEach(x=>r(x,o))}}
const R=a=>{if(a[0]=='r')return{l:[a[1]],w:1,h:1};if(a[0]!='R')return null;let l=[],A=a[1],B=a[2],x=(A/1000)|0,y=(B/1000)|0;j(a,z=>l.push(z));return{l,w:Math.abs(y-x)+1,h:Math.abs(B%1000-A%1000)+1}};
const W=a=>{if(a in M)return M[a];let d=C[a],x=d==null?d:!Array.isArray(d)?d:Y[a]?E('#CIRC!'):v(d);M[a]=x;return x};
const G=a=>{let x=n(v(a));return e(x)?x:Math.trunc(x)};
function L(x,s,t){let b=-1;for(let i=0;i<s.length;i++){let w=s[i];if(w===undefined||e(w)||typeof w!=typeof x)continue;let d=c(w,x);if(!t){if(!d)return i}else{if(d*t>0)break;b=i}}return b}
const D2=a=>{let l=v(a[1]);if(e(l))return l;let r=v(a[2]);if(e(r))return r;return[l,r]};
const E2=(d,g,h)=>{let z=R(d);if(z){for(let k2 of z.l){let y=g(W(k2));if(e(y))return y}}else{let y=(h||g)(v(d));if(e(y))return y}};
const v=a=>{switch(a[0]){case 'n':case 't':case 'b':return a[1];case 'r':return W(a[1]);case 'R':return U;case '+':case '-':case '*':case '/':case '^':{let w=D2(a);if(e(w))return w;let l=n(w[0]);if(e(l))return l;let r=n(w[1]);if(e(r))return r;if(a[0]=='/'&&r==0)return D;if(a[0]=='^'&&l==0&&r<=0)return r==0?Z:D;let x={'+':l+r,'-':l-r,'*':l*r,'/':l/r,'^':Math.pow(l,r)}[a[0]];return a[0]=='^'&&isNaN(x)||!isFinite(x)?Z:x}case '&':{let w=D2(a);if(e(w))return w;return t(w[0])+t(w[1])}case '=':case '<>':case '<':case '>':case '<=':case '>=':{let w=D2(a);if(e(w))return w;let d=c(w[0],w[1]);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[a[0]]}case 'f':return f(a[1],a[2]);default:return E('#NAME?')}};
function f(S,A){
let b={SUM:199,AVERAGE:199,MIN:199,MAX:199,COUNT:199,CONCAT:199,IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11}[S],m,M;
if(b==null)return E('#NAME?');m=b/100|0||b/10|0;M=b>99?99:b%10;if(A.length<m||A.length>M)return U;
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(S)){let s=0,q=0,lo=1/0,hi=-1/0,H=x=>{if(e(x))return x;if(typeof x!='number')return 0;s+=x;if(!isFinite(s))return Z;q++;if(x<lo)lo=x;if(x>hi)hi=x;return 0};for(let d of A){let y=E2(d,H,x=>H(n(x)));if(e(y))return y}return S=='SUM'?s:S=='AVERAGE'?q?s/q:D:S=='MIN'?q?lo:0:q?hi:0}
if(S=='COUNT'){let q=0;for(let d of A){let y=E2(d,x=>{typeof x=='number'&&q++},x=>{if(typeof x=='number'||typeof x=='boolean'||typeof x=='string'&&!e(n(x)))q++});if(e(y))return y}return q}
if(S=='CONCAT'){let q='';for(let d of A){let y=E2(d,x=>{if(e(x))return x;q+=t(x)});if(e(y))return y}return q}
if(S=='IF'){let x=v(A[0]);if(e(x))return x;x=o(x);if(e(x))return x;return x?v(A[1]):A.length>2?v(A[2]):false}
if(S=='VLOOKUP'){let x=v(A[0]);if(e(x))return x;if(x==null)return J;let z=R(A[1]);if(!z)return U;let d=G(A[2]);if(e(d))return d;m=A.length>3?o(v(A[3])):true;if(e(m))return m;if(d<1)return U;if(d>z.w)return E('#REF!');let i=L(x,z.l.filter((_,j)=>!(j%z.w)).map(W),m?1:0);if(i<0)return J;return W(z.l[i*z.w]+(d-1)*1000)}
if(S=='INDEX'){let z=R(A[0]);if(!z)return U;let d=G(A[1]);if(e(d))return d;let q=1;if(A.length>2){q=G(A[2]);if(e(q))return q}else if(z.h==1&&z.w>1){q=d;d=1}if(d<1||q<1)return U;if(d>z.h||q>z.w)return E('#REF!');return W(z.l[(d-1)*z.w+q-1])}
if(S=='MATCH'){let x=v(A[0]);if(e(x))return x;if(x==null)return J;let z=R(A[1]);if(!z)return U;let d=A.length>2?G(A[2]):1;if(e(d))return d;d=d>0?1:d<0?-1:0;if(z.h>1&&z.w>1)return J;let i=L(x,z.l.map(W),d);return i<0?J:i+1}
if(S=='LEFT'||S=='RIGHT'){let x=v(A[0]);if(e(x))return x;x=t(x);let d=A.length>1?G(A[1]):1;if(e(d))return d;if(d<0)return U;return S=='LEFT'?x.slice(0,d):d?x.slice(-d):''}
if(S=='LEN'){let x=v(A[0]);if(e(x))return x;return t(x).length}
if(S=='DATE'){let d=G(A[0]),m=G(A[1]),q=G(A[2]);if(e(d))return d;if(e(m))return m;if(e(q))return q;if(d<1900||d>9999)return Z;let s=(Date.UTC(d,m-1,q)-T0)/864e5;return s<61||s>2958465?Z:s}
if(/^(YEAR|MONTH|DAY)$/.test(S)){let d=G(A[0]);if(e(d))return d;if(d<61||d>2958465)return Z;let w=new Date(T0+d*864e5);return S=='YEAR'?w.getUTCFullYear():S=='MONTH'?w.getUTCMonth()+1:w.getUTCDate()}
}
for(const id of fs.readdirSync(I).sort()){
let ls=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');
C={};Q=[];
for(let ln of ls){if(!ln)continue;let[rf,ct]=ln.split('\t'),a=k(rf);
if(ct[0]=='='){tk(ct.slice(1));C[a]=P(0);Q.push([a,rf])}
else C[a]=ct[0]=="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct)}
let adj={};for(let q of Q){let o=[];r(C[q[0]],o);adj[q[0]]=o}
Y={};for(let q of Q){let a=q[0],s=new Set(adj[a]),st=[...s];for(let u;u=st.pop();){if(u==a){Y[a]=1;break}for(let w of adj[u])if(!s.has(w)){s.add(w);st.push(w)}}}
M={};
let o='';for(let q of Q){let x=W(q[0]);o+=q[1]+'\t'+(x==null?0:e(x)?x.e:x===true?'TRUE':x===false?'FALSE':typeof x=='number'?x:JSON.stringify(x))+'\n'}
let d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',o)}
