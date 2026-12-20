import fs from'fs';
const D=(b,k=255)=>{let n=b.length,g=0,p=b.indexOf(10)+1,d=0,s=[];if(b[n-1]==10&&b[n-2]==10)n--;while((k+1)*12<n)k=k*2+1;let T=new Int32Array(k+1);
while(p<n){let e=b.indexOf(10,p);e<0&&(e=n);let l=e-p,h=5381^l,i=p;
for(;i<e-3;i+=4)h=h*33^(b[i]|b[i+1]<<8|b[i+2]<<16|b[i+3]<<24);for(;i<e;i++)h=h*33^b[i];
h=(h^h>>>16)*65599|1;let x=h<<1&k;
for(;;){if(!T[x]){if(++d>k*.35)return D(b,k*2+1);T[x]=h;T[x+1]=p;break}
if(T[x]==h){let q=T[x+1],j=0;while(j<l&&b[q+j]==b[p+j])j++;
if(j==l&&(q+l>=n||b[q+l]==10)){g<p&&s.push(b.slice(g,p));g=e+1;break}}x=x+2&k}p=e+1}
g<n&&(s.push(b.slice(g,n)),b[n-1]!=10&&s.push(Buffer.from('\n')));return Buffer.concat(s)};
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,f=[];
try{f=fs.readdirSync(I)}catch{}
if(f.length){try{fs.mkdirSync(O)}catch{}for(let x of f)/\.in$/.test(x)&&fs.writeFileSync(O+'/'+x.slice(0,-2)+'out',D(fs.readFileSync(I+'/'+x)))}else{let b=fs.readFileSync(0);if(b.length)fs.writeSync(1,D(b))}
