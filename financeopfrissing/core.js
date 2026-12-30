// Gedeelde helpers voor alle modules
var M=[];
const f=(x,d=2)=>Number(x).toLocaleString('nl-BE',{minimumFractionDigits:d,maximumFractionDigits:d});
const eur=(x,d=2)=>'€ '+f(x,d);
const pc=(x,d=2)=>f(x,d)+'%';
const R=(a,b,s=1)=>+(Math.round((a+Math.random()*(b-a))/s)*s).toFixed(6);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const N=x=>{const t=1/(1+0.2316419*Math.abs(x)),d=0.3989423*Math.exp(-(x**2)/2),p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return x>0?1-p:p};
const npv=(r,c)=>c.reduce((s,v,t)=>s+v/(1+r)**t,0);
const irr=c=>{let lo=-0.99,hi=1;while(npv(hi,c)>0&&hi<100)hi*=2;if(npv(lo,c)*npv(hi,c)>0)return NaN;for(let i=0;i<200;i++){const m=(lo+hi)/2;(npv(lo,c)*npv(m,c)<=0)?hi=m:lo=m}return (lo+hi)/2};
const bond=(F,c,y,n,m)=>{const K=Math.round(n*m),cp=F*c/m,i=y/m;let P=0,D=0,C=0;for(let t=1;t<=K;t++){const cf=cp+(t===K?F:0),pv=cf/(1+i)**t;P+=pv;D+=t/m*pv;C+=t*(t+1)*pv}return{P,mac:D/P,mod:D/P/(1+i),conv:C/(P*(1+i)**2*m*m)}};
const bs=(S,K,r,s,T)=>{const d1=(Math.log(S/K)+(r+s*s/2)*T)/(s*Math.sqrt(T)),d2=d1-s*Math.sqrt(T),c=S*N(d1)-K*Math.exp(-r*T)*N(d2);return{d1,d2,c,p:c-S+K*Math.exp(-r*T),dc:N(d1)}};
const ann=(r,n)=>(1-(1+r)**-n)/r;
