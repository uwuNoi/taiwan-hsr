import{$t as g,At as b,Ct as E,Dt as nr,Et as i,Ft as a,Gt as o,It as s,Jt as c,Lt as l,Qt as u,Rt as d,Ut as f,Vt as p,Wt as m,Xt as h,Yt as e,Zt as _,_t as v,ct as y,dt as t,en as x,ft as S,gt as C,jt as w,lt as T,mt as n,ot as D,pt as ee,qt as te,st as O,ut,xt as re}from"./main-BFEgXSen.js";var ie=class{ms=new Map;gl;ext;open=[];spare=[];running=!1;constructor(e){this.gl=e.getContext(),this.ext=this.gl.getExtension(`EXT_disjoint_timer_query_webgl2`)}get works(){return this.ms.size>0}get total(){let e=0;for(let t of this.ms.values())e+=t;return e}time(e,t){let{gl:n,ext:r}=this;if(!r||this.running||this.open.length>40)return t();let i=this.spare.pop()??n.createQuery();if(!i)return t();n.beginQuery(r.TIME_ELAPSED_EXT,i),this.running=!0;try{return t()}finally{n.endQuery(r.TIME_ELAPSED_EXT),this.running=!1,this.open.push({name:e,query:i})}}read(){let{gl:e,ext:t,open:n}=this;if(!t||!n.length)return;let r=e.getParameter(t.GPU_DISJOINT_EXT);for(;n.length&&e.getQueryParameter(n[0].query,e.QUERY_RESULT_AVAILABLE);){let{name:t,query:i}=n.shift();if(!r){let n=e.getQueryParameter(i,e.QUERY_RESULT)/1e6,r=this.ms.get(t);this.ms.set(t,r===void 0?n:r+(n-r)*.08)}this.spare.push(i)}}forget(e){e?this.ms.delete(e):this.ms.clear()}dispose(){for(let{query:e}of this.open)this.gl.deleteQuery(e);for(let e of this.spare)this.gl.deleteQuery(e);this.open.length=this.spare.length=0}},k=[{part:.5,march:20,steps:330,sun:!0,bounce:!0,glow:10},{part:.42,march:18,steps:270,sun:!0,bounce:!0,glow:8},{part:.34,march:16,steps:210,sun:!0,bounce:!0,glow:6},{part:.34,march:14,steps:160,sun:!1,bounce:!0,glow:4},{part:.25,march:12,steps:130,sun:!1,bounce:!1,glow:3}],ae=5,oe=9.5,se=18.5,A=27,ce=45,le=1800,ue=400,de=2,et=6,tt=class{level=3;over=!1;stuck=!1;frames=0;sum=0;late=0;age=0;tried=new Map;frame(e,t){if(e<=0||e>5e3)return this.frames=this.sum=0,!1;if(this.age++,this.late=e>ue?this.late+1:0,this.late>=et)return this.stuck=!0,!0;if(this.late>=de&&this.level<k.length-1)return this.to(k.length-1);if(this.late||(this.sum+=e,++this.frames<ce))return!1;let n=this.sum/this.frames;return this.frames=this.sum=0,(t===null?n>A:t>oe||n>A&&t>ae)?this.to(this.level+1):(t===null?n<se:t<ae&&n<A)&&this.level>0&&!(this.age-(this.tried.get(this.level-1)??-1/0)<le)&&this.to(this.level-1)}to(e){if(e>this.level&&this.tried.set(this.level,this.age),e>=k.length){let e=!this.over;return this.over=!0,e}return this.over=!1,this.level=e,!0}hold(){this.frames=this.sum=this.late=0}reset(){this.level=3,this.over=this.stuck=!1,this.frames=this.sum=this.late=this.age=0,this.tried.clear()}},nt=3.2,rt=new n;function*it(e,t){let n=e.geometry.index,[r,i]=function(e,t){let n=e.geometry,r=n.index?n.index.count:t.count;return/\bsetDrawRange\b/.test(String(e.onBeforeRender))?[0,r]:[n.drawRange.start,Math.min(r,n.drawRange.start+n.drawRange.count)]}(e,t),a=new Map,o=rt.setFromBufferAttribute(t),s=Math.max(o.max.x-o.min.x,o.max.y-o.min.y,o.max.z-o.min.z)<18;for(let e=r;e+2<i;e+=3){let r=0;if(!s){let[i,a,o]=n?[n.getX(e),n.getX(e+1),n.getX(e+2)]:[e,e+1,e+2],s=Math.floor((t.getX(i)+t.getX(a)+t.getX(o))/3/12),c=Math.floor((t.getY(i)+t.getY(a)+t.getY(o))/3/12),l=Math.floor((t.getZ(i)+t.getZ(a)+t.getZ(o))/3/12);r=(s&1023)<<20|(c&1023)<<10|l&1023}let i=a.get(r);i?i.push(e):a.set(r,[e]),e%12288==0&&(yield)}let c={cells:[]};for(let e of a.values()){let r=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let i of e)for(let e=0;e<3;e++){let a=n?n.getX(i+e):i+e,o=t.getX(a),s=t.getY(a),c=t.getZ(a);o<r[0]&&(r[0]=o),s<r[1]&&(r[1]=s),c<r[2]&&(r[2]=c),o>r[3]&&(r[3]=o),s>r[4]&&(r[4]=s),c>r[5]&&(r[5]=c)}Number.isFinite(r[0])&&c.cells.push({ids:Uint32Array.from(e),box:r}),yield}return c}function*at(e,t,n,r=900){let{index:i}=e.geometry,a=(e,t)=>i?i.getX(e+t):e+t,o=n.length>r*8?.09:.03,s=[],c=[],l=0;for(let e=0;e<8;e++,o*=1.7){let e=new Map,i=new Set,u=n=>{let r=Math.round(t.getX(n)/o)*73856093^Math.round(t.getY(n)/o)*19349663^Math.round(t.getZ(n)/o)*83492791,i=e.get(r);return i!==void 0&&Math.abs(t.getX(i)-t.getX(n))<=o*1.01&&Math.abs(t.getY(i)-t.getY(n))<=o*1.01&&Math.abs(t.getZ(i)-t.getZ(n))<=o*1.01?i:(i===void 0&&e.set(r,n),n)};s=[],c=[];for(let e of n){++l%1500==0&&(yield);let n=u(a(e,0)),r=u(a(e,1)),o=u(a(e,2));if(n===r||r===o||o===n||ot(t,n,r,o))continue;let d=n<r?n<o?`${n},${r},${o}`:`${o},${n},${r}`:r<o?`${r},${o},${n}`:`${o},${n},${r}`;i.has(d)||(i.add(d),s.push(n,r,o),c.push(a(e,0),a(e,1),a(e,2)))}if(s.length/3<=r)break}if(s.length/3>r){let e=Array.from({length:s.length/3},(e,n)=>({t:n,size:N(t,s[n*3],s[n*3+1],s[n*3+2])})).sort((e,t)=>t.size-e.size).slice(0,r);c=e.flatMap(({t:e})=>c.slice(e*3,e*3+3)),s=e.flatMap(({t:e})=>s.slice(e*3,e*3+3))}yield;let u=[],d=[],f=[],p=[];for(let e=0;e<s.length;e+=3){let n=s.slice(e,e+3),r=[1,0,0,0,1,0,0,0,1];p.push({three:n,own:c.slice(e,e+3),w:r,size:M(t,n,r)[0]})}for(let e=0;e<p.length&&p.length<r;e++){let n=p[e];if(n.size<=nt)continue;let r=M(t,n.three,n.w)[1],i=(r+1)%3,a=[0,1,2].map(e=>(n.w[r*3+e]+n.w[i*3+e])/2),o=n.w.slice(),s=n.w.slice();for(let e=0;e<3;e++)o[i*3+e]=a[e],s[r*3+e]=a[e];p[e]={...n,w:o,size:M(t,n.three,o)[0]},p.push({...n,w:s,size:M(t,n.three,s)[0]}),e--}for(let{three:e,own:n,w:r}of p)for(let i=0;i<3;i++)d.push(n[0],n[1],n[2]),f.push(r[i*3],r[i*3+1],r[i*3+2]),u.push(...j(t,e,r,i));return{corners:new Float32Array(u),count:p.length,from:new Uint32Array(d),share:new Float32Array(f)}}var j=(e,t,n,r)=>{let i=0,a=0,o=0;for(let s=0;s<3;s++){let c=n[r*3+s];c&&(i+=e.getX(t[s])*c,a+=e.getY(t[s])*c,o+=e.getZ(t[s])*c)}return[i,a,o]};function M(e,t,n){let r=[0,1,2].map(r=>j(e,t,n,r)),i=0,a=0;for(let e=0;e<3;e++){let t=r[e],n=r[(e+1)%3],o=Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2]);o>i&&(i=o,a=e)}return[i,a]}function N(e,t,n,r){let i=e.getX(n)-e.getX(t),a=e.getY(n)-e.getY(t),o=e.getZ(n)-e.getZ(t),s=e.getX(r)-e.getX(t),c=e.getY(r)-e.getY(t),l=e.getZ(r)-e.getZ(t);return Math.hypot(a*l-o*c,o*s-i*l,i*c-a*s)/2}var ot=(e,t,n,r)=>!(N(e,t,n,r)>2e-5),st=/^i(Top|Low|Hair|Skin)$/,ct=.15;function lt(e,t,n,r){for(let i=0;i<n.count;i++){let a=i*3*t;if(Math.hypot(e[a]+e[a+t]+e[a+2*t],e[a+1]+e[a+t+1]+e[a+2*t+1],e[a+2]+e[a+t+2]+e[a+2*t+2])>=ct*3)continue;let o=n.corners,s=r[i]*9,c=o[s+3]-o[s],l=o[s+4]-o[s+1],u=o[s+5]-o[s+2],d=o[s+6]-o[s],f=o[s+7]-o[s+1],p=o[s+8]-o[s+2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d,_=Math.hypot(m,h,g)||1;for(let n=0;n<3;n++)e[a+n*t]=m/_,e[a+n*t+1]=h/_,e[a+n*t+2]=g/_}}var P=[`getX`,`getY`,`getZ`,`getW`];function ne(e,t,n,r,i,a,o=0){let s=e.geometry,c=new v,l=t.count*3;for(let[r,i]of Object.entries(s.attributes)){if(i.isInstancedBufferAttribute){let t=new Float32Array(i.itemSize);for(let e=0;e<i.itemSize;e++)t[e]=i[P[e]](o);let n=st.test(r)?Math.min(e.count,i.count):0;if(n>1)for(let e=0;e<3;e++){let r=0;for(let t=0;t<n;t++)r+=i[P[e]](t);t[e]=r/n}c.setAttribute(r,new w(t,i.itemSize));continue}if(i.itemSize>4)continue;let a=new Float32Array(l*i.itemSize);for(let e=0;e<t.count;e++)for(let r=0;r<3;r++){let o=(n[e]*3+r)*3,s=(e*3+r)*i.itemSize;for(let e=0;e<i.itemSize;e++){let n=0;for(let r=0;r<3;r++){let a=t.share[o+r];a&&(n+=a*i[P[e]](t.from[o+r]))}a[s+e]=n}}r===`normal`&&lt(a,i.itemSize,t,n),c.setAttribute(r,new C(a,i.itemSize))}let u=new Float32Array(l*4);for(let e=0;e<t.count;e++){let o=(r+e)%i+.5,s=Math.floor((r+e)/i)+.5;for(let r=0;r<3;r++){let c=r*2*Math.PI/3+.3,l=(n[e]*3+r)*3,d=t.share[l]>=t.share[l+1]?t.share[l]>=t.share[l+2]?0:2:t.share[l+1]>=t.share[l+2]?1:2;u.set([(o+Math.cos(c)*.8)/i*2-1,(s+Math.sin(c)*.8)/a*2-1,t.from[l+d],2],(e*3+r)*4)}}return c.setAttribute(`aTexel`,new C(u,4)),c}var F=12,dt=(e,t,n)=>e*t+t*n+n*e;function I(e,t,n=4){let r=Uint32Array.from({length:t},(e,t)=>t),i=new Float32Array(Math.max(1,2*t)*8),a=0,o=new Float32Array(36),s=new Float32Array(36),c=new Uint32Array(F),l=new Float32Array(F),u=(t,d)=>{let f=a++*8,p=1/0,m=1/0,h=1/0,g=-1/0,_=-1/0,v=-1/0,y=1/0,b=1/0,x=1/0,S=-1/0,C=-1/0,w=-1/0;for(let n=t;n<d;n++){let t=r[n]*6,i=e[t],a=e[t+1],o=e[t+2],s=e[t+3],c=e[t+4],l=e[t+5];i<p&&(p=i),a<m&&(m=a),o<h&&(h=o),s>g&&(g=s),c>_&&(_=c),l>v&&(v=l);let u=i+s,d=a+c,f=o+l;u<y&&(y=u),d<b&&(b=d),f<x&&(x=f),u>S&&(S=u),d>C&&(C=d),f>w&&(w=f)}i[f]=p,i[f+1]=m,i[f+2]=h,i[f+3]=-1,i[f+4]=g,i[f+5]=_,i[f+6]=v;let T=d-t,E=-1;if(T>n){let n=[S-y,C-b,w-x],i=n[0]>n[1]?n[0]>n[2]?0:2:n[1]>n[2]?1:2,a=[y,b,x][i],u=n[i];if(u>1e-6){let n=F*.9999/u;o.fill(1/0),s.fill(-1/0),c.fill(0);for(let l=t;l<d;l++){let t=r[l]*6,u=Math.floor((e[t+i]+e[t+3+i]-a)*n);c[u]++;for(let n=0;n<3;n++)o[u*3+n]=Math.min(o[u*3+n],e[t+n]),s[u*3+n]=Math.max(s[u*3+n],e[t+3+n])}let f=[1/0,1/0,1/0,-1/0,-1/0,-1/0],p=e=>{for(let t=0;t<3;t++)f[t]=Math.min(f[t],o[e*3+t]),f[t+3]=Math.max(f[t+3],s[e*3+t])},m=()=>dt(f[3]-f[0],f[4]-f[1],f[5]-f[2]),h=0;for(let e=11;e>0;e--)c[e]&&p(e),h+=c[e],l[e]=h?m()*h:1/0;f.fill(1/0,0,3).fill(-1/0,3);let g=1/0,_=-1;h=0;for(let e=0;e<11;e++){c[e]&&p(e),h+=c[e];let t=h?m()*h+l[e+1]:1/0;t<g&&(g=t,_=e)}if(_>=0&&g<1/0){let o=t,s=d-1;for(;o<=s;){let t=r[o]*6;if(Math.floor((e[t+i]+e[t+3+i]-a)*n)<=_)o++;else{let e=r[o];r[o]=r[s],r[s--]=e}}E=o}}(E<=t||E>=d)&&(E=t+d>>1)}E<0?i[f+3]=t:(u(t,E),u(E,d)),i[f+7]=a*8+(E<0?T:0)};return t&&u(0,t),{nodes:i.slice(0,a*8),count:a,order:r}}var L=class{free;used=0;size;constructor(e){this.size=e,this.free=[{at:0,size:e}]}take(e){let t=this.free.findIndex(t=>t.size>=e);if(t<0)return-1;let n=this.free[t],r=n.at;return n.at+=e,n.size-=e,n.size||this.free.splice(t,1),this.used+=e,r}give(e,t){let{free:n}=this,r=n.findIndex(t=>t.at>e);r<0&&(r=n.length),n.splice(r,0,{at:e,size:t}),this.used-=t;for(let e of[r,r-1]){let t=n[e],r=n[e+1];t&&r&&t.at+t.size===r.at&&(t.size+=r.size,n.splice(e+1,1))}}},R=1024,z=59392,B=70,V=36,en=40,tn=32,nn=160,rn=e=>{for(let t=e;t;t=t.parent)if(!t.visible)return!1;return!0},H=new e,U=new u,an=new s,W=new s,on=new s,sn=e=>Math.ceil(e/tn)*tn,G=(e,t,n)=>{let r=new re(new Float32Array(e*t*4),e,t,m,i);return r.minFilter=r.magFilter=p,r.generateMipmaps=!1,r.name=n,r.needsUpdate=!0,r},cn=class{nodes=G(R*2,49152/R,`rays: trees`);triangles=G(R*3,z/R,`rays: triangles`);top=G(1536,1,`rays: places`);things=G(1536,1,`rays: things`);tops=0;sources=new Map;list=[];stale=!0;turn=0;frame=0;room={triangles:new L(z),nodes:new L(49152)};pieces=new Set;work=null;wishes=[];wanted=new Set;at=new u(1/0,0,0);sincePlan=0;registry;stop;twin;porters;waiting=[];boxes=new Float32Array(2304);ids=new WeakMap;count=0;constructor(e,t,n,r){this.registry=t,this.twin=n,this.porters=Array.from({length:5},r);for(let t of this.porters)e.add(t);this.stop=t.listen(this)}get used(){return{triangles:[...this.pieces].reduce((e,t)=>e+t.triangles,0),nodes:this.room.nodes.used,pieces:this.pieces.size,things:this.things.userData.count??0,waiting:this.wishes.length}}added(e){!this.registry.near.has(e)||Array.isArray(e.material)||this.sources.has(e)||(this.sources.set(e,{mesh:e,places:null,cut:null,cutting:!1,stamp:un(e),pieces:new Map,near:!1}),this.ids.set(e,this.count++),this.stale=!0)}removed(e){let t=this.sources.get(e);if(t){this.sources.delete(e);for(let e of[...t.pieces.values()])this.drop(e);this.work?.wish?.source===t&&(this.work=null),this.stale=!0}}update(e,t){this.frame++,this.stale&&=(this.list=[...this.sources.values()],!1);for(let t=Math.min(nn,this.list.length);t>0;t--){let t=this.list[this.turn=(this.turn+1)%this.list.length];t.near=this.close(t,e);let n=t.near?un(t.mesh):t.stamp,r=n!==t.stamp;if(!t.near||r)for(let e of[...t.pieces.values()])this.drop(e);r&&(t.stamp=n,t.cut=t.places=null,this.sincePlan=99)}(++this.sincePlan>12||this.at.distanceTo(e)>5)&&this.plan(e),this.build(t);for(let e of this.porters){let t=this.waiting.shift();for(;t&&!this.pieces.has(t);)t=this.waiting.shift();e.visible=!!t,t&&(e.geometry=t.bake.geometry,e.geometry.setDrawRange(0,0))}}close(e,t){let{mesh:n}=e;if(!rn(n))return!1;if(`isInstancedMesh`in n)return n.count>0;let r=n.geometry;return r.boundingSphere||r.computeBoundingSphere(),H.copy(r.boundingSphere).applyMatrix4(n.matrixWorld),H.radius>.12&&H.center.distanceTo(t)-H.radius<B}plan(e){this.sincePlan=0,this.at.copy(e);let t=[];for(let n of this.list){if(!n.near)continue;let{mesh:r}=n;if(!n.cut){n.cutting||t.push({source:n,cell:-1,worth:.5,size:0});continue}let i=`isInstancedMesh`in r,a=r.matrixWorld.getMaxScaleOnAxis();U.copy(e).applyMatrix4(an.copy(r.matrixWorld).invert()),n.cut.cells.forEach(({ids:e,box:o},s)=>{let c=Math.hypot(o[3]-o[0],o[4]-o[1],o[5]-o[2])*a,l;if(i){l=1/0;let e=r.instanceMatrix.array,t=r.count;for(let n=0;n<t;n++){let t=n*16;(e[t]||e[t+1]||e[t+2])&&(l=Math.min(l,Math.hypot(e[t+12]-U.x,e[t+13]-U.y,e[t+14]-U.z)))}if((l=Math.max(0,l-c/2))>V)return}else if((l=Math.hypot(Math.max(o[0]-U.x,U.x-o[3],0),Math.max(o[1]-U.y,U.y-o[4],0),Math.max(o[2]-U.z,U.z-o[5],0))*a)>B)return;if(c<.12)return;let u=Math.min(900,e.length);t.push({source:n,cell:s,worth:Math.min(c,14)/((l+5)*Math.sqrt(u+150)),size:n.pieces.get(s)?.triangles??u})})}t.sort((e,t)=>t.worth-e.worth),this.wanted.clear(),this.wishes=[];let n=z*.92;for(let e of t)if(e.cell<0)this.wishes.push(e);else{if((n-=e.size)<0)break;this.wanted.add(this.name(e.source,e.cell)),e.source.pieces.has(e.cell)||this.wishes.push(e)}}name(e,t){return`${this.ids.get(e.mesh)}:${t}`}build(e){let t=performance.now()+e;for(;performance.now()<t;){if(!this.work){let e=this.wishes.shift();if(!e)return;this.work={wish:e,steps:e.cell<0?this.cutUp(e.source):this.make(e)}}this.work.steps.next().done&&(this.work=null)}}*cutUp(e){e.cutting=!0,e.places=function(e){let t=e.material,n=ut(t),r=n&&y(t,n),i=e.geometry.attributes.position;if(!r)return null;if(!/#define position\b/.test(r.vertexShader))return i?{at:function(e,t){if(!tr(e))return t;let n=e.attributes.color,r=new Float32Array(t.count*3);for(let e=0;e<t.count;e++)r.set(n.getW(e)>dn?[0,1.2,0]:[t.getX(e),t.getY(e),t.getZ(e)],e*3);return new C(r,3)}(e.geometry,i),copy:0}:null;let a=/texelFetch\(\s*(\w+),\s*ivec2\(\s*gl_VertexID,\s*int\((\w+) \+ 0\.5\) \* (\d+)\)/.exec(r.vertexShader),o=a&&r.uniforms?.[a[1]]?.value?.image,s=a&&e.geometry.attributes[a[2]],c=o?.data;if(!a||!o||!s||!c?.length)return null;let l=new Map,u=0,d=0;for(let t=0;t<(e.count??1);t++){let e=s.getX(t),n=(l.get(e)??0)+1;l.set(e,n),n>d&&(d=n,u=t)}let f=e.geometry.index?Math.max(...e.geometry.index.array)+1:i?.count??0,p=Math.round(s.getX(u))*Number(a[3])*o.width*4,m=new Float32Array(f*3);for(let e=0;e<f;e++)for(let t=0;t<3;t++)m[e*3+t]=c[p+e*4+t]??0;return{at:new C(m,3),copy:u}}(e.mesh),yield,e.cut=e.places?yield*it(e.mesh,e.places.at):{cells:[]},e.cutting=!1,this.sincePlan=99}*make({source:e,cell:t}){let{mesh:n,places:r}=e,{ids:i}=e.cut.cells[t],a=yield*at(n,r.at,i);if(!a.count||!this.sources.has(n)||e.pieces.has(t))return;yield;let o=function(e,t){let n=new Float32Array(t*6);for(let r=0;r<t;r++)for(let t=0;t<3;t++){let i=e[r*9+t],a=e[r*9+3+t],o=e[r*9+6+t];n[r*6+t]=Math.min(i,a,o),n[r*6+3+t]=Math.max(i,a,o)}let r=I(n,t),i=new Float32Array(t*12);for(let n=0;n<t;n++){let t=r.order[n]*9,a=n*12;for(let n=0;n<3;n++)i[a+n]=e[t+n],i[a+4+n]=e[t+3+n]-e[t+n],i[a+8+n]=e[t+6+n]-e[t+n]}return{...r,triangles:i}}(a.corners,a.count);yield;let c={triangles:sn(a.count),nodes:sn(o.count)},l=this.take(c);if(!l){for(let e of[...this.pieces])if(!this.wanted.has(this.name(e.source,e.cell))&&(this.drop(e),l=this.take(c)))break;if(!l)return}let u=o.nodes,d=ne(n,a,o.order,l.triangles,R,z/R,r.copy),f=this.twin(n.material);n.matrixWorld.determinant()<0!=(n.material.side===1)&&function(e){for(let t=0;t<e.length;t+=12)for(let n=0;n<2;n++){let r=e[t+4+n];e[t+4+n]=e[t+8+n],e[t+8+n]=r}}(d.attributes.aTexel.array);let p=function(e,t,n){let r=Object.create(e),i=(e,t)=>{Object.defineProperty(r,e,{value:t,writable:!0,configurable:!0})};return i(`geometry`,t),i(`material`,n),i(`matrixWorld`,new s),i(`modelViewMatrix`,new s),i(`normalMatrix`,e.normalMatrix.clone()),`isInstancedMesh`in e&&i(`count`,1),r}(n,d,f),m={source:e,cell:t,triangles:a.count,nodes:o.count,at:l,held:c,bake:p,box:new Float32Array([u[0],u[1],u[2],u[4],u[5],u[6]]),fresh:-1};ln(this.nodes,o.nodes,l.nodes*8),ln(this.triangles,o.triangles,l.triangles*12),e.pieces.set(t,m),this.pieces.add(m),this.waiting.push(m)}take(e){let t=this.room.triangles.take(e.triangles);if(t<0)return null;let n=this.room.nodes.take(e.nodes);return n<0?(this.room.triangles.give(t,e.triangles),null):{triangles:t,nodes:n}}drop(e){this.pieces.delete(e)&&(e.source.pieces.delete(e.cell),this.room.triangles.give(e.at.triangles,e.held.triangles),this.room.nodes.give(e.at.nodes,e.held.nodes),e.bake.geometry.dispose())}place(e){let{boxes:t}=this,n=this.things.image.data,r=[],i=0,a=(a,o)=>{if(i>=384)return;let s=o.elements,{box:c}=a,l=i*6;for(let n=0;n<3;n++){let r=s[12+n]-e.getComponent(n),i=r;for(let e=0;e<3;e++){let t=s[e*4+n]*c[e],a=s[e*4+n]*c[e+3];r+=Math.min(t,a),i+=Math.max(t,a)}t[l+n]=r,t[l+3+n]=i}let u=on.copy(o).invert().elements,d=i*16;for(let t=0;t<3;t++)n[d+t*4]=u[t],n[d+t*4+1]=u[4+t],n[d+t*4+2]=u[8+t],n[d+t*4+3]=u[t]*e.x+u[4+t]*e.y+u[8+t]*e.z+u[12+t];n[d+12]=a.at.nodes,n[d+13]=a.at.triangles,n[d+14]=a.nodes,n[d+15]=r[i]=a.source.mesh.material.side===2?0:a.source.mesh.material.side===1?-1:1,i++};for(let t of this.pieces){let{mesh:n}=t.source;if(t.fresh<0||!rn(n))continue;if(!(`isInstancedMesh`in n)){a(t,n.matrixWorld);continue}U.copy(e).applyMatrix4(an.copy(n.matrixWorld).invert());let r=n.instanceMatrix.array,i=[];for(let e=0;e<n.count;e++){let t=e*16,n=Math.hypot(r[t+12]-U.x,r[t+13]-U.y,r[t+14]-U.z);n<V&&(r[t]||r[t+1]||r[t+2])&&i.push({i:e,d:n})}i.length>en&&(i.sort((e,t)=>e.d-t.d),i.length=en);let o=tr(n.geometry)?n.geometry.attributes.iHair:void 0;for(let{i:e}of i)n.getMatrixAt(e,W),o&&(W.elements[13]-=er*o.getW(e)*W.elements[5]),a(t,W.premultiply(n.matrixWorld))}let o=I(t,i,1),s=this.top.image.data;s.set(o.nodes);for(let e=0;e<o.count;e++)s[e*8+3]>=0&&(s[e*8+3]=o.order[s[e*8+3]]);this.tops=i?o.count:0,this.top.needsUpdate=this.things.needsUpdate=!0,this.things.userData.count=i}glow(e,t,n,r,i){let a=[...this.pieces].filter(e=>!this.waiting.includes(e)).sort((e,t)=>e.fresh-t.fresh).slice(0,i);if(!a.length)return 0;e.setRenderTarget(r);for(let r of a){let{bake:i,source:{mesh:a}}=r,o=i.geometry;i.matrixWorld.copy(a.matrixWorld),i.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,i.matrixWorld),i.normalMatrix.getNormalMatrix(i.modelViewMatrix),o.setDrawRange(0,1/0),e.renderBufferDirect(n,t,o,i.material,i,null),r.fresh=this.frame}return a.length}dispose(){this.stop();for(let e of[...this.pieces])this.drop(e);this.sources.clear();for(let e of this.porters)e.removeFromParent();for(let e of[this.nodes,this.triangles,this.top,this.things])e.dispose()}};function ln(e,t,n){let r=e.image.width*4;e.image.data.set(t,n);for(let i=n;i<n+t.length;){let a=Math.min(n+t.length,(Math.floor(i/r)+1)*r);e.addUpdateRange(i,a-i),i=a}e.needsUpdate=!0}var un=({geometry:e,material:t})=>{let n=e.attributes.position;return`${e.id} ${n&&`version`in n?n.version:0} ${e.index?.version??0} ${t.id}`},dn=.5625,er=.4,tr=e=>e.attributes.iSkin?.itemSize===4&&e.attributes.iHair?.itemSize===4&&e.attributes.color?.itemSize===4,r=`/* What is no number, or too large for the half a number these pictures hold, would spread from point to point and frame to frame until all is black. Asked by its bits: compilers may take it for granted that a number is one. */
vec4 sane( vec4 v ) { return clamp( mix( v, vec4( 0.0 ), equal( floatBitsToUint( v ) & 0x7f800000u, uvec4( 0x7f800000u ) ) ), -3e4, 3e4 ); }
`,rr=`/* A dull floor spreads a lamp over metres. One ray in a hundred would find it, and leave a spark; what is worked out from the row of lamps is right there and never flickers. In something smooth the ray shows the lamp as it is. */
float lone( float rough ) { return 1.0 - smoothstep( 0.12, 0.3, rough ); }
`,K=`
#define PI2 6.283185307
uniform vec4 uView;
uniform vec4 uSize;
uniform float uFrame;
vec3 unfold( vec2 e ) { vec3 n = vec3( e, 1.0 - abs( e.x ) - abs( e.y ) ); float t = max( -n.z, 0.0 ); n.x += n.x >= 0.0 ? -t : t; n.y += n.y >= 0.0 ? -t : t; return normalize( n ); }
vec2 fold( vec3 n ) { n /= abs( n.x ) + abs( n.y ) + abs( n.z ); return n.z >= 0.0 ? n.xy : ( 1.0 - abs( n.yx ) ) * vec2( n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0 ); }
float metres( float d ) { return uView.x / ( uView.y - d * uView.z ); }
/* A point of the picture, in the frame of the eye. */
vec3 placeAt( vec2 uv, float z ) { return vec3( ( uv * 2.0 - 1.0 ) * uSize.zw * z, -z ); }
${r}float lumen( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
/* How far a surface of this roughness mirrors single things: what is duller than KEEN gets no ray for it. */
#define KEEN 0.62
float keen( float rough ) { return 1.0 - smoothstep( 0.46, 0.6, rough ); }
${rr}/* Interleaved gradient noise, moved on by the golden ratio with every frame: neighbours and frames all differ. */
float grain( vec2 p, float n ) { return fract( fract( 52.9829189 * fract( dot( p + 5.588238 * mod( n, 64.0 ), vec2( 0.06711056, 0.00583715 ) ) ) ) + uFrame * 0.61803399 ); }
`,ir=`
uniform highp sampler2D tNodes;
uniform highp sampler2D tTriangles;
uniform highp sampler2D tTop;
uniform highp sampler2D tThings;
uniform highp sampler2D tGlow;
uniform int uTops;
uniform int uSteps;
int walked = 0;
bool meets( vec3 o, vec3 d, bool any, inout float t, out int hit ) {
  hit = -1;
  vec3 ro = o, rd = d, inv = 1.0 / ( abs( d ) + 1e-7 ) * ( step( 0.0, d ) * 2.0 - 1.0 );
  int n = 0, end = uTops, back = 0, nodes = 0, triangles = 0;
  float side = 0.0;
  bool low = false;
  for ( int s = 0; s < 512; s ++ ) {
    if ( n >= end ) {
      if ( ! low ) break;
      low = false; n = back; end = uTops; ro = o; rd = d; inv = 1.0 / ( abs( d ) + 1e-7 ) * ( step( 0.0, d ) * 2.0 - 1.0 );
      if ( n >= end ) break;
    }
    if ( s >= uSteps ) break;
    walked ++;
    vec4 a, b;
    if ( low ) { int k = nodes + n; ivec2 p = ivec2( ( k & ${R-1} ) * 2, k / ${R} ); a = texelFetch( tNodes, p, 0 ); b = texelFetch( tNodes, p + ivec2( 1, 0 ), 0 ); }
    else { a = texelFetch( tTop, ivec2( n * 2, 0 ), 0 ); b = texelFetch( tTop, ivec2( n * 2 + 1, 0 ), 0 ); }
    vec3 p = ( a.xyz - ro ) * inv, q = ( b.xyz - ro ) * inv, lo = min( p, q ), hi = max( p, q );
    float near = max( max( lo.x, lo.y ), max( lo.z, 0.0 ) ), far = min( min( hi.x, hi.y ), min( hi.z, t ) );
    int tag = int( b.w );
    if ( near > far ) { n = tag >> 3; continue; }
    int held = tag & 7;
    if ( ! low ) {
      if ( held == 0 ) { n ++; continue; }
      back = n + 1;
      int k = int( a.w ) * 4;
      vec4 x = texelFetch( tThings, ivec2( k, 0 ), 0 ), y = texelFetch( tThings, ivec2( k + 1, 0 ), 0 ), z = texelFetch( tThings, ivec2( k + 2, 0 ), 0 ), w = texelFetch( tThings, ivec2( k + 3, 0 ), 0 );
      ro = vec3( dot( x.xyz, o ) + x.w, dot( y.xyz, o ) + y.w, dot( z.xyz, o ) + z.w );
      rd = vec3( dot( x.xyz, d ), dot( y.xyz, d ), dot( z.xyz, d ) );
      inv = 1.0 / ( abs( rd ) + 1e-7 ) * ( step( 0.0, rd ) * 2.0 - 1.0 );
      nodes = int( w.x ); triangles = int( w.y ); end = int( w.z ); side = any ? 0.0 : w.w;
      n = 0;
      low = true;
      continue;
    }
    for ( int k = 0; k < held; k ++ ) {
      int i = triangles + int( a.w ) + k;
      ivec2 at = ivec2( ( i & ${R-1} ) * 3, i / ${R} );
      vec3 v = texelFetch( tTriangles, at, 0 ).xyz, e = texelFetch( tTriangles, at + ivec2( 1, 0 ), 0 ).xyz, f = texelFetch( tTriangles, at + ivec2( 2, 0 ), 0 ).xyz;
      vec3 c = cross( rd, f );
      float det = dot( e, c );
      if ( abs( det ) < 1e-10 || det * side < 0.0 ) continue;
      vec3 r = ro - v;
      float u = dot( r, c ) / det;
      if ( u < 0.0 || u > 1.0 ) continue;
      vec3 g = cross( r, e );
      float w = dot( rd, g ) / det, far2 = dot( f, g ) / det;
      if ( w < 0.0 || u + w > 1.0 || far2 < 1e-4 || far2 >= t ) continue;
      t = far2;
      hit = i;
      if ( any ) return true;
    }
    n ++;
  }
  return hit >= 0;
}
/* Light a triangle sends out, worked out by its own material; less than nothing in the last number if it shines by itself. */
vec4 glowOf( int i ) { return texelFetch( tGlow, ivec2( i & ${R-1}, i / ${R} ), 0 ); }
`,q=`0.45`,ar=`
attribute vec4 aTexel;
varying float vTexel;
flat varying float vRide;
`,or=`
  vTexel = aTexel.w > 1.5 ? 1.0 : 0.0;
  vRide = vTexel > 0.5 ? 0.0 : aTexel.x;
  if ( vTexel > 0.5 ) gl_Position = vec4( aTexel.xy, 0.0, 1.0 );
}
`,sr=`
layout(location = 1) out highp vec4 rayA;
layout(location = 2) out highp vec4 rayB;
layout(location = 3) out highp vec4 rayC;
layout(location = 4) out highp vec4 rayD;
`,cr=`
layout(location = 1) out highp vec4 rayA;
layout(location = 2) out highp vec4 rayC;
`,lr=`
#define RAYS
varying float vTexel;
flat varying float vRide;
uniform vec3 uSunTint;
vec3 rayShine = vec3( 0.0 ), rayLamp = vec3( 0.0 );
float rayDull = 1.0;
vec3 rayMirror = vec3( 0.0 ), rayUsed = vec3( 0.0 ), rayFace = vec3( 0.0 );
float rayRough = 1.0;
void rayGlaze( vec3 f, vec3 used, vec3 n, float rough ) {
  float w = f.g / max( f.g + rayMirror.g, 1e-4 );
  rayMirror += f; rayUsed += used;
  rayFace = mix( rayFace, n, w );
  rayRough = mix( rayRough, rough, w );
}
${r}${rr}vec2 rayFold( vec3 n ) {
  n /= abs( n.x ) + abs( n.y ) + abs( n.z );
  return n.z >= 0.0 ? n.xy : ( 1.0 - abs( n.yx ) ) * vec2( n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0 );
}
`,ur=`
  {
    vec3 paint = clamp( diffuseColor.rgb, 0.0, 1.0 );
    #ifdef STANDARD
      paint *= 1.0 - metalnessFactor;
      vec3 shiny = clamp( material.specularColorBlended * material.dfg.x + material.specularF90 * material.dfg.y, 0.0, 1.0 );
      shiny *= rayDull;
      float rough = material.roughness;
      /* Some materials rewrite their light after three has added it up: what counts is what is left of it in the end. */
      vec3 used = totalSpecular * reflectedLight.indirectSpecular / max( reflectedLight.directSpecular + reflectedLight.indirectSpecular, vec3( 1e-5 ) ), scattered = totalDiffuse;
    #else
      vec3 shiny = vec3( 0.0 ), used = reflectedLight.indirectSpecular, scattered = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
      float rough = 1.0;
    #endif
    vec3 face = normal;
    if ( rayMirror.g > 0.0 ) { shiny += rayMirror; used += rayUsed; rough = rayRough; face = mat3( viewMatrix ) * rayFace; }
    #ifdef LIT_ALL_ROUND
      float sun = 0.0;
      vec3 round3 = reflectedLight.indirectDiffuse + reflectedLight.directDiffuse;
    #else
      float sun = dot( reflectedLight.directDiffuse, vec3( 0.2126, 0.7152, 0.0722 ) ) / max( dot( paint * uSunTint, vec3( 0.2126, 0.7152, 0.0722 ) ), 1e-4 );
      vec3 round3 = reflectedLight.indirectDiffuse;
    #endif
    bool own = dot( totalEmissiveRadiance - scattered, vec3( 1.0 ) ) > 0.0;
    if ( vTexel > 0.5 ) {
      gl_FragColor = vec4( scattered + totalEmissiveRadiance, own ? -1.0 : 1.0 );
      rayB = vec4( paint, 1.0 );
    } else {
      gl_FragColor.a = own ? -1.0 : min( sun, 60.0 );
      rayB = vec4( shiny, paint.r );
    }
    /* The ride is a whole number; behind its point stands the share of the light from all round that comes from lamps. */
    float lamps = clamp( dot( rayLamp, vec3( 0.2126, 0.7152, 0.0722 ) ) / max( dot( round3, vec3( 0.2126, 0.7152, 0.0722 ) ), 1e-5 ), 0.0, 1.0 );
    rayA = vec4( rayFold( normalize( face ) ), rough, vRide + 1.0 + ${q} * lamps );
    rayC = vec4( used + rayShine * lone( rough ), paint.g );
    rayD = vec4( round3, paint.b );
    gl_FragColor = sane( gl_FragColor ); rayA = sane( rayA ); rayB = sane( rayB ); rayC = sane( rayC ); rayD = sane( rayD );
  }
}
`,dr=`
  gl_FragColor.a = -1.0;
  rayA = vec4( 0.0, 0.0, 1.0, 0.0 );
  rayB = vec4( 0.0 );
  rayC = vec4( 0.0 );
  rayD = vec4( 0.0 );
}
`,ei=`
  {
    float share = gl_FragColor.a;
    #ifdef PREMULTIPLIED_ALPHA
      float left = 1.0;
    #else
      float left = share;
    #endif
    vec3 used = totalSpecular * reflectedLight.indirectSpecular / max( reflectedLight.directSpecular + reflectedLight.indirectSpecular, vec3( 1e-5 ) );
    vec3 shiny = clamp( material.specularColorBlended * material.dfg.x + material.specularF90 * material.dfg.y, 0.0, 1.0 ) * rayDull;
    rayA = vec4( rayFold( normalize( normal ) ), material.roughness, vRide + 1.0 );
    /* Lamps too: the ray finds them, and they would be mirrored twice. */
    rayC = vec4( ( used + rayShine * lone( material.roughness ) ) * left, 1.0 );
    gl_FragColor = vec4( share > 0.004 ? shiny : vec3( 0.0 ), 1.0 );
    gl_FragColor = sane( gl_FragColor ); rayA = sane( rayA ); rayC = sane( rayC );
  }
}
`,ti=(e,t)=>{let n=e.lastIndexOf(`}`);return e.slice(0,n)+t},ni=e=>/\bReflectedLight reflectedLight\b/.test(e)&&/#include <lights_(physical|lambert|phong|toon)_fragment>/.test(e);function ri(e,t=!1){let n=ni(e.fragmentShader);e.vertexShader=`${ar}${ti(e.vertexShader.replaceAll(`gl_VertexID`,`( aTexel.w > 1.5 ? int( aTexel.z + 0.5 ) : gl_VertexID )`),or)}`,e.fragmentShader=`${t?cr:sr}${lr}${ti(e.fragmentShader,t?ei:n?ur:dr)}`}var ii=0,ai=`
uniform highp sampler2D tDepth;
uniform highp sampler2D tLight;
uniform highp sampler2D tA;
uniform highp sampler2D tB;
uniform mat3 uTurn;
vec2 onScreen( vec3 p ) { return p.xy / ( -p.z * uSize.zw ) * 0.5 + 0.5; }
bool seen( vec3 p, out vec4 light ) {
  if ( p.z > -0.05 ) return false;
  vec2 uv = onScreen( p );
  if ( uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 ) return false;
  float z = metres( textureLod( tDepth, uv, 0.0 ).r );
  if ( abs( z + p.z ) > 0.06 - 0.02 * p.z ) return false;
  light = textureLod( tLight, uv, 0.0 );
  return true;
}
mat3 frameOf( vec3 n ) { float s = n.z >= 0.0 ? 1.0 : -1.0, a = -1.0 / ( s + n.z ), b = n.x * n.y * a; return mat3( vec3( 1.0 + s * n.x * n.x * a, s * b, -s * n.x ), vec3( b, s + n.y * n.y * a, -n.y ), n ); }
`,J=`
${K}
${ir}
${ai}
uniform float uFar;
uniform int uShow;
uniform int uMarch;
#ifdef PANE
uniform highp sampler2D tPaneA;
uniform highp sampler2D tPaneF;
uniform highp sampler2D tPaneDepth;
#else
layout(location = 1) out highp vec4 outWay;
#endif
void main() {
  gl_FragColor = vec4( 0.0 );
  vec2 uv = gl_FragCoord.xy * uSize.xy;
  ivec2 at = ivec2( gl_FragCoord.xy );
  #ifdef PANE
    vec4 a = texelFetch( tPaneA, at, 0 );
    vec3 f = texelFetch( tPaneF, at, 0 ).rgb;
    float deep = texelFetch( tPaneDepth, at, 0 ).r;
    /* Behind something solid. */
    if ( metres( deep ) > metres( texelFetch( tDepth, at, 0 ).r ) + 0.02 ) return;
  #else
    outWay = vec4( 0.0 );
    vec4 a = texelFetch( tA, at, 0 );
    vec3 f = texelFetch( tB, at, 0 ).rgb;
    float deep = texelFetch( tDepth, at, 0 ).r;
  #endif
  if ( a.w < 0.5 || a.z > KEEN || max( f.r, max( f.g, f.b ) ) < 0.012 ) return;
  float z = metres( deep );
  if ( z > uFar ) return;
  vec3 p = placeAt( uv, z ), n = unfold( a.xy ), v = normalize( -p );
  #ifdef PANE
  /* As flat as it gets: one way only, and so without noise. */
  vec3 d = reflect( -v, n );
  float lead = 0.5;
  #else
  float lead = grain( gl_FragCoord.xy, 31.0 );
  float wide = max( a.z * a.z, 0.0004 );
  /* A facet among those that the eye sees of a rough surface (Heitz, "Sampling the GGX Distribution of Visible Normals", 2018). */
  vec2 e = vec2( grain( gl_FragCoord.xy, 0.0 ), grain( gl_FragCoord.yx, 17.0 ) * 0.92 );
  mat3 m = frameOf( n );
  vec3 ve = v * m, vh = normalize( vec3( wide * ve.xy, max( ve.z, 1e-3 ) ) );
  vec3 t1 = vh.z < 0.9999 ? normalize( vec3( -vh.y, vh.x, 0.0 ) ) : vec3( 1.0, 0.0, 0.0 ), t2 = cross( vh, t1 );
  float r = sqrt( e.y ), turn = PI2 * e.x, x = r * cos( turn ), y = r * sin( turn ), s = 0.5 * ( 1.0 + vh.z );
  y = mix( sqrt( 1.0 - x * x ), y, s );
  vec3 nh = x * t1 + y * t2 + sqrt( max( 0.0, 1.0 - x * x - y * y ) ) * vh, h = normalize( m * vec3( wide * nh.xy, max( 0.0, nh.z ) ) );
  vec3 d = reflect( -v, h );
  #endif
  if ( dot( d, n ) <= 0.01 ) d = normalize( reflect( -v, n ) + n * 0.02 );
  vec3 o = p + n * ( 0.006 + 0.0015 * z ), light = vec3( 0.0 );
  float fade = smoothstep( uFar, uFar * 0.7, z ), way = 0.0, own = 1.0;
  #ifdef PANE
    fade *= keen( a.z );
  #endif
  bool found = false;
  /* Along the picture. Steps grow, and the one that went behind something is halved until it meets it. */
  float last = 0.0;
  for ( int i = 1; i <= uMarch; i ++ ) {
    float k = ( float( i ) - lead * 0.8 ) / float( uMarch ), t = 45.0 * k * k * k + 1.2 * k;
    vec3 q = o + d * t;
    if ( q.z > -0.08 ) break;
    vec2 w = onScreen( q );
    if ( w.x < 0.0 || w.y < 0.0 || w.x > 1.0 || w.y > 1.0 ) break;
    float there = metres( textureLod( tDepth, w, 0.0 ).r ), behind = -q.z - there;
    if ( behind > 0.0 && behind < ( t - last ) * 1.2 + 0.03 ) {
      float lo = last, hi = t;
      for ( int j = 0; j < 5; j ++ ) { float c = ( lo + hi ) * 0.5; q = o + d * c; w = onScreen( q ); if ( -q.z > metres( textureLod( tDepth, w, 0.0 ).r ) ) hi = c; else lo = c; }
      q = o + d * hi;
      w = onScreen( q );
      vec4 there2 = textureLod( tA, w, 0.0 );
      float gap = -q.z - metres( textureLod( tDepth, w, 0.0 ).r );
      /* A face that looks the same way as the ray is the one it has left: seen flat, a point of the small picture covers metres of it. */
      if ( there2.w >= 0.5 && dot( unfold( there2.xy ), d ) >= 0.05 ) { last = t; continue; }
      /* Only the front of a thing has been seen. */
      if ( gap < 0.05 + 0.012 * -q.z && hi > 0.02 ) { vec4 l = textureLod( tLight, w, 0.0 ); light = l.rgb; own = l.a; way = hi; found = true; }
      break;
    }
    last = t;
  }
  if ( ! found ) {
    float t = 90.0;
    int hit;
    if ( meets( uTurn * o, uTurn * d, false, t, hit ) ) { way = t; found = true; vec4 there; if ( ! seen( o + d * t, there ) ) there = glowOf( hit ); light = there.rgb; own = there.a; }
  }
  /* For measuring: boxes looked into for this point, instead of what was found. */
  if ( uShow == 9 ) { gl_FragColor = vec4( float( walked ), 1.0, 0.0, 0.0 ); return; }
  if ( ! found ) return;
  if ( own < 0.0 ) light *= mix( min( 1.0, 1.0 / max( lumen( light ), 1e-3 ) ), 1.0, lone( a.z ) );
  /* One bright speck in a hundred rays would be a spark in the picture. */
  #ifdef PANE
    /* Glass has no frames before to even out a thin lamp that comes and goes between two points. */
    light *= min( 1.0, 4.0 / max( lumen( light ), 1e-3 ) );
  #else
    light *= min( 1.0, 9.0 / max( lumen( light ), 1e-3 ) );
  #endif
  gl_FragColor = sane( vec4( light, 1.0 ) * fade );
  #ifndef PANE
    outWay = vec4( way, 0.0, 0.0, 0.0 );
  #endif
}
`,oi=`
${K}
${ir}
${ai}
#define BEAM_LIGHT
${t}

float lampAt( vec3 at, vec3 n, vec3 chance, out vec3 to, out bool beam ) {
  float all = 0.0;
  to = vec3( 0.0 );
  beam = false;
  int count = min( int( uLight[ 0 ].x ), 8 );
  for ( int i = 0; i < count; i ++ ) {
    vec4 a = uLight[ 9 + i * 3 ], b = uLight[ 10 + i * 3 ], c = uLight[ 11 + i * 3 ];
    vec3 from = a.xyz - at;
    float long2 = max( dot( b.xyz, b.xyz ), 1e-4 ), whole = sqrt( long2 ), t = clamp( -dot( from, b.xyz ) / long2, 0.0, 1.0 );
    vec3 near = from + b.xyz * t;
    float r2 = dot( near, near ), r = sqrt( r2 ) + 1e-3;
    vec2 far = lampTwo( a.w );
    float face = max( dot( n, near / r ), 0.0 ), down = clamp( near.y / r * 1.4 + 0.15, 0.0, 1.0 ), s = t * whole, one = atan( -s / r ), two = atan( ( whole - s ) / r );
    bool single = b.w < 0.0;
    float e = c.g * face * ( 0.25 + 0.75 * down ) * ( single ? 1.0 / ( r2 + 0.5 ) : 0.8 * ( two - one ) / ( r + 0.35 ) ) * smoothstep( far.x, far.x * 0.55, r ) * lampRoom( from, near, b, far.y, c.w );
    if ( e <= 0.0 ) continue;
    all += e;
    /* The same number serves for all: what is left of it after each choice is again as good as chance. */
    if ( chance.x * all < e ) {
      chance.x = chance.x * all / e;
      /* Along a row by the angle it is seen at, as far as it is in front of the surface; a single one is as large as a panel in a ceiling. */
      float slant = dot( n, b.xyz ) / whole;
      if ( slant > 1e-3 ) one = max( one, atan( -dot( n, near ) / slant, r ) );
      if ( slant < -1e-3 ) two = min( two, atan( -dot( n, near ) / slant, r ) );
      to = single ? near + vec3( chance.y - 0.5, 0.0, chance.z - 0.5 ) * 0.5 : from + b.xyz * clamp( ( s + r * tan( mix( one, two, chance.y ) ) ) / whole, 0.0, 1.0 ) + vec3( 0.0, 0.0, 0.1 * ( chance.z - 0.5 ) );
    } else chance.x = ( chance.x * all - e ) / max( all - e, 1e-6 );
  }
  /* Head and tail lamps among them, with the light of beamLight(). */
  vec3 eye = -normalize( at );
  float nv = clamp( abs( dot( n, eye ) ), 1e-3, 1.0 );
  for ( int i = 0; i < 6; i ++ ) {
    if ( float( i ) >= uLight[ 8 ].x ) break;
    vec4 a = uLight[ 60 + i * 3 ], b = uLight[ 61 + i * 3 ], c = uLight[ 62 + i * 3 ];
    vec3 near = a.xyz - at;
    float d = length( near ) + 1e-3;
    vec3 l = near / d;
    float e = max( c.r, c.g ) * beamShape( -near, -l, b, c.w ) * beamReach( d, a.w, c.w ) * thrown( max( dot( n, l ), 0.0 ), nv, dot( l, eye ) );
    if ( e <= 1e-5 ) continue;
    all += e;
    if ( chance.x * all < e ) {
      chance.x = chance.x * all / e;
      /* A hand wide. */
      to = near + ( vec3( chance.y, chance.z, fract( chance.y * 7.0 + chance.z * 3.0 ) ) - 0.5 ) * 0.2;
      beam = true;
    } else chance.x = ( chance.x * all - e ) / max( all - e, 1e-6 );
  }
  return all;
}

uniform float uFar;
uniform float uReach;
uniform int uShow;
uniform vec4 uSun;
uniform float uLamps;
uniform highp sampler2D tC;
uniform highp sampler2D tD;
layout(location = 1) out highp vec4 outWay;
void main() {
  gl_FragColor = vec4( 0.0 );
  outWay = vec4( 1.0, 0.0, 0.0, 0.0 );
  ivec2 at = ivec2( gl_FragCoord.xy );
  vec4 a = texelFetch( tA, at, 0 );
  float z = metres( texelFetch( tDepth, at, 0 ).r );
  if ( a.w < 0.5 || z > uFar ) return;
  vec3 p = placeAt( gl_FragCoord.xy * uSize.xy, z ), n = unfold( a.xy ), o = p + n * ( 0.01 + 0.0015 * z );
  vec2 e = vec2( grain( gl_FragCoord.xy, 5.0 ), grain( gl_FragCoord.yx, 23.0 ) );
  float r = sqrt( e.x ), turn = PI2 * e.y, t = uReach;
  vec3 d = frameOf( n ) * vec3( r * cos( turn ), r * sin( turn ), sqrt( max( 0.0, 1.0 - e.x ) ) ), light;
  int hit;
  if ( meets( uTurn * o, uTurn * d, false, t, hit ) ) {
    float share = 1.0 - smoothstep( 0.25, 1.0, t / uReach );
    vec4 there;
    if ( ! seen( o + d * t, there ) ) there = glowOf( hit );
    light = there.rgb;
    /* A lamp has its light on everything by other means: counted again it would be twice as bright, and as small as it is, one ray in a hundred would find it and leave a speck. */
    if ( there.a < 0.0 ) share *= 1.0 - smoothstep( 0.6, 1.3, lumen( light ) );
    light *= min( 1.0, 5.0 / max( lumen( light ), 1e-3 ) );
    gl_FragColor = sane( vec4( light, 1.0 ) * share );
  }
  /* Of the light from all round that of lamps has places it comes from: whatever stands in between takes it away, however far off, and nothing else does. A little of it has been thrown back before and gets everywhere. The ride is a whole number, but for what rounding leaves. */
  float lamps = min( ( fract( a.w + 0.02 ) - 0.02 ) / ${q}, 1.0 );
  vec3 from = uTurn * o, face = uTurn * n, to = vec3( 0.0 );
  /* Both ask the same, and the walk is written out wherever it is called: once in a loop makes a shader that is ready sooner than one with both. */
  for ( int k = 0; k < 2; k ++ ) {
    float far = 0.0;
    vec3 s = vec3( 0.0 );
    if ( k == 0 ) {
      if ( uLamps < 0.5 || lamps < 0.03 ) continue;
      bool beam;
      float known = lampAt( from, face, vec3( grain( gl_FragCoord.xy, 11.0 ), grain( gl_FragCoord.yx, 37.0 ), grain( gl_FragCoord.xy, 47.0 ) ), to, beam );
      /* These lamps answer for what they give and no more. The rest, as on a chest with the rows along its back and front, is light from others or thrown back, and for that what stands close has to do as before. */
      vec4 d4 = texelFetch( tD, at, 0 );
      vec3 paint = vec3( texelFetch( tB, at, 0 ).a, texelFetch( tC, at, 0 ).a, d4.a );
      lamps *= clamp( known * lumen( paint ) / max( lumen( d4.rgb ) * lamps, 1e-5 ), 0.0, 1.0 );
      if ( lamps < 0.03 ) continue;
      /* Lamps hang in troughs and behind panes: the last of the way does not count, and that is the longer the flatter it runs below a ceiling. */
      far = length( to );
      s = to / far;
      far -= beam ? 0.4 : max( 0.5, far * 0.35 / max( abs( to.y ), 0.35 ) );
    } else {
      if ( uSun.w <= 0.0 || texelFetch( tLight, at, 0 ).a <= 0.01 ) continue;
      /* The sun is half a degree wide. */
      vec2 q = vec2( grain( gl_FragCoord.xy, 41.0 ), grain( gl_FragCoord.yx, 53.0 ) );
      s = normalize( uSun.xyz + frameOf( uSun.xyz ) * vec3( sqrt( q.x ) * 0.0047 * vec2( cos( PI2 * q.y ), sin( PI2 * q.y ) ), 0.0 ) );
      far = dot( face, s ) > 0.0 ? 80.0 : 0.0;
    }
    bool shut = far > 0.05 && meets( from, s, true, far, hit );
    /* Of the light of a lamp a part comes by way of ceiling and walls. */
    if ( k == 0 ) gl_FragColor.a = mix( gl_FragColor.a, shut ? 0.88 : 0.3 * gl_FragColor.a, lamps );
    else if ( shut ) outWay.x = 0.0;
  }
  if ( uShow == 9 ) gl_FragColor = vec4( float( walked ), 1.0, 0.0, 0.0 );
}
`,si=`
${K}
uniform highp sampler2D tDepth;
uniform highp sampler2D tA;
uniform highp sampler2D tMirror;
uniform highp sampler2D tMirrorWay;
uniform highp sampler2D tRound;
uniform highp sampler2D tSunlit;
uniform highp sampler2D tMirrorBefore;
uniform highp sampler2D tRoundBefore;
uniform highp sampler2D tBefore;
uniform mat3 uTurn;
uniform mat3 uTurnBefore;
uniform vec2 uLensBefore;
uniform mat4 uMoves[ 16 ];
uniform float uWas[ 16 ];
uniform float uFresh;
layout(location = 1) out highp vec4 outRound;
layout(location = 2) out highp vec4 outKnown;
vec3 before( vec3 p, int ride ) {
  vec3 q = ( uMoves[ ride ] * vec4( uTurn * p, 1.0 ) ).xyz * uTurnBefore;
  return vec3( q.xy / ( max( -q.z, 1e-3 ) * uLensBefore ) * 0.5 + 0.5, -q.z );
}
/* Four neighbours of a place in the last frame, as far as they lie on the same thing. */
float weigh( vec3 was, int ride, out ivec2 base, out vec4 w ) {
  vec2 p = was.xy / uSize.xy - 0.5, f = fract( p );
  base = ivec2( floor( p ) );
  w = vec4( ( 1.0 - f.x ) * ( 1.0 - f.y ), f.x * ( 1.0 - f.y ), ( 1.0 - f.x ) * f.y, f.x * f.y );
  ivec2 most = textureSize( tBefore, 0 );
  for ( int k = 0; k < 4; k ++ ) {
    ivec2 q = base + ivec2( k & 1, k >> 1 );
    vec4 g = q.x < 0 || q.y < 0 || q.x >= most.x || q.y >= most.y ? vec4( 0.0 ) : texelFetch( tBefore, q, 0 );
    if ( g.y < 0.5 || abs( g.z - was.z ) > 0.04 + 0.025 * was.z || abs( g.w - uWas[ ride ] ) > 0.5 ) w[ k ] = 0.0;
  }
  float all = w.x + w.y + w.z + w.w;
  w /= max( all, 1e-4 );
  return all;
}
vec4 fetch4( sampler2D t, ivec2 b, vec4 w ) { return texelFetch( t, max( b, ivec2( 0 ) ), 0 ) * w.x + texelFetch( t, b + ivec2( 1, 0 ), 0 ) * w.y + texelFetch( t, b + ivec2( 0, 1 ), 0 ) * w.z + texelFetch( t, b + ivec2( 1, 1 ), 0 ) * w.w; }
void main() {
  ivec2 at = ivec2( gl_FragCoord.xy ), most = textureSize( tA, 0 ) - 1;
  vec4 a = texelFetch( tA, at, 0 );
  gl_FragColor = outRound = outKnown = vec4( 0.0 );
  if ( a.w < 0.5 ) return;
  float z = metres( texelFetch( tDepth, at, 0 ).r );
  int ride = int( a.w + 0.5 ) - 1;
  vec2 uv = gl_FragCoord.xy * uSize.xy;
  vec3 p = placeAt( uv, z );
  vec4 mirror = texelFetch( tMirror, at, 0 ), round4 = texelFetch( tRound, at, 0 );
  float sun = texelFetch( tSunlit, at, 0 ).x, way = texelFetch( tMirrorWay, at, 0 ).x;
  /* What this frame says around the point: the past may not say anything quite different. */
  vec4 m1 = vec4( 0.0 ), m2 = vec4( 0.0 ), r1 = vec4( 0.0 ), r2 = vec4( 0.0 );
  float s1 = 0.0, n = 0.0;
  for ( int y = -1; y <= 1; y ++ ) for ( int x = -1; x <= 1; x ++ ) {
    ivec2 q = clamp( at + ivec2( x, y ), ivec2( 0 ), most );
    vec4 m = texelFetch( tMirror, q, 0 ), r = texelFetch( tRound, q, 0 );
    m1 += m; m2 += m * m; r1 += r; r2 += r * r; s1 += texelFetch( tSunlit, q, 0 ).x; n += 1.0;
  }
  m1 /= n; r1 /= n; s1 /= n;
  vec4 md = sqrt( max( m2 / n - m1 * m1, 0.0 ) ), rd = sqrt( max( r2 / n - r1 * r1, 0.0 ) );
  ivec2 base;
  vec4 w;
  vec3 was = before( p, ride );
  float same = weigh( was, ride, base, w ), count = 0.0;
  if ( same > 0.05 && uFresh < 0.5 ) {
    vec4 g = fetch4( tBefore, base, w ), r = fetch4( tRoundBefore, base, w );
    count = min( g.y, 24.0 );
    /* A ray to a lamp gets through or does not. If one in five does not, all nine around here say the same in one frame of eight, and the past would be thrown away for nothing. */
    rd.a = max( rd.a, 0.13 * clamp( ( fract( a.w + 0.02 ) - 0.02 ) / ${q}, 0.0, 1.0 ) );
    r = clamp( r, r1 - rd * 2.5 - 0.02, r1 + rd * 2.5 + 0.02 );
    float k = 1.0 / ( count + 1.0 );
    round4 = mix( r, round4, k );
    sun = mix( clamp( g.x, s1 - 0.6, s1 + 0.6 ), sun, max( k, 0.08 ) );
    /* A mirrored thing stands behind the mirror, and moves as if it were there. */
    vec4 h = fetch4( tMirrorBefore, base, w );
    if ( a.z < 0.3 && way > 0.0 ) {
      ivec2 b2; vec4 w2;
      vec3 deep = before( p * ( 1.0 + way / max( length( p ), 0.1 ) ), ride );
      deep.z = was.z;
      if ( weigh( deep, ride, b2, w2 ) > 0.3 ) h = fetch4( tMirrorBefore, b2, w2 );
    }
    float dull = smoothstep( 0.03, 0.3, a.z ), tight = mix( 1.0, 3.0, dull );
    h = clamp( h, m1 - md * tight - 0.01, m1 + md * tight + 0.01 );
    mirror = mix( h, mirror, max( k, mix( 0.16, 0.05, dull ) ) );
  }
  gl_FragColor = sane( mirror );
  outRound = sane( round4 );
  outKnown = vec4( sane( vec4( sun ) ).x, count + 1.0, z, float( ride ) );
}
`,ci=`
${K}
uniform highp sampler2D tA;
uniform highp sampler2D tMirror;
uniform highp sampler2D tRound;
uniform highp sampler2D tKnown;
uniform highp sampler2D tLight;
uniform int uStep;
layout(location = 1) out highp vec4 outRound;
layout(location = 2) out highp vec4 outKnown;
float nearness( ivec2 q ) { return 1.0 / max( texelFetch( tKnown, q, 0 ).z, 1e-3 ) * step( 0.5, texelFetch( tA, q, 0 ).w ); }
void main() {
  ivec2 at = ivec2( gl_FragCoord.xy ), most = textureSize( tA, 0 ) - 1;
  vec4 a = texelFetch( tA, at, 0 ), k0 = texelFetch( tKnown, at, 0 ), mirror = texelFetch( tMirror, at, 0 ), round4 = texelFetch( tRound, at, 0 );
  gl_FragColor = mirror; outRound = round4; outKnown = k0;
  if ( a.w < 0.5 ) return;
  /* Where two triangles do not quite meet a single point looks through the surface. It is deeper than the plane of its neighbours both ways, and is passed over. */
  if ( uStep == 1 && at.x > 0 && at.y > 0 && at.x < most.x && at.y < most.y ) {
    vec2 flat2 = 0.5 * vec2( nearness( at + ivec2( 1, 0 ) ) + nearness( at - ivec2( 1, 0 ) ), nearness( at + ivec2( 0, 1 ) ) + nearness( at - ivec2( 0, 1 ) ) );
    if ( min( flat2.x, flat2.y ) * k0.z > 1.02 ) { outKnown.y = -1.0; return; }
  }
  if ( k0.y < 0.0 ) return;
  /* The widest step is for what has just come into view, at the edge of the picture when the head turns or beside a pillar that is passed. What has been looked at for long is even by then, and would only lose its edges. */
  if ( uStep > 2 && k0.y > 10.0 ) return;
  /* Of points that the picture already has in the shade nobody has asked the sun; they say nothing about their neighbours. */
  vec3 n = unfold( a.xy );
  float z = k0.z, wm = 1.0, wr = 1.0, ws = 1.0, sun = k0.x, young = clamp( 10.0 / k0.y, 0.6, 2.5 );
  float blur = smoothstep( 0.03, 0.27, a.z ) * 1.9 * young + ( k0.y < 4.0 ? 0.25 : 0.0 );
  for ( int y = -2; y <= 2; y ++ ) for ( int x = -2; x <= 2; x ++ ) {
    if ( x == 0 && y == 0 ) continue;
    ivec2 q = at + ivec2( x, y ) * uStep;
    if ( q.x < 0 || q.y < 0 || q.x > most.x || q.y > most.y ) continue;
    vec4 b = texelFetch( tA, q, 0 ), k = texelFetch( tKnown, q, 0 );
    if ( b.w < 0.5 || k.y < 0.0 ) continue;
    float d2 = float( x * x + y * y ), side = pow( max( dot( n, unfold( b.xy ) ), 0.0 ), 24.0 );
    float flat3 = exp( -abs( k.z - z ) / ( 0.01 * z * float( uStep ) * sqrt( d2 ) + 0.01 ) ), g = side * flat3;
    float gr = g * exp( -d2 * 0.22 / young ), gm = blur > 0.01 ? g * exp( -d2 / ( 2.0 * blur * blur ) ) * exp( -abs( b.z - a.z ) * 12.0 ) * step( b.z, KEEN ) : 0.0, gs = g * exp( -d2 * 0.5 ) * step( 0.01, texelFetch( tLight, q, 0 ).a );
    mirror += texelFetch( tMirror, q, 0 ) * gm; wm += gm;
    round4 += texelFetch( tRound, q, 0 ) * gr; wr += gr;
    sun += k.x * gs; ws += gs;
  }
  gl_FragColor = mirror / wm;
  outRound = round4 / wr;
  outKnown.x = sun / ws;
}
`,li=`
${K}
uniform sampler2D tScreen;
uniform highp sampler2D tDepth;
uniform highp sampler2D tLight;
uniform highp sampler2D tA;
uniform highp sampler2D tB;
uniform highp sampler2D tC;
uniform highp sampler2D tD;
uniform highp sampler2D tMirror;
uniform highp sampler2D tRound;
uniform highp sampler2D tKnown;
uniform sampler2D tShade;
uniform vec3 uSunTint;
uniform vec4 uParts;
uniform float uShadeRange;
uniform float uFar;
uniform int uShow;
uniform vec2 uLens;
vec3 shown( vec3 c ) { return linearToOutputTexel( vec4( toneMapping( max( c, 0.0 ) ), 1.0 ) ).rgb; }
const ivec2 NEXT[ 16 ] = ivec2[]( ivec2( 0, 0 ), ivec2( 1, 0 ), ivec2( 0, 1 ), ivec2( 1, 1 ), ivec2( 0, -1 ), ivec2( 1, -1 ), ivec2( -1, 0 ), ivec2( 2, 0 ), ivec2( -1, 1 ), ivec2( 2, 1 ), ivec2( 0, 2 ), ivec2( 1, 2 ), ivec2( -1, -1 ), ivec2( 2, -1 ), ivec2( -1, 2 ), ivec2( 2, 2 ) );
void main() {
  ivec2 at = ivec2( gl_FragCoord.xy );
  vec3 here = texelFetch( tScreen, at, 0 ).rgb;
  vec2 size = vec2( textureSize( tA, 0 ) ), uv = gl_FragCoord.xy / vec2( textureSize( tScreen, 0 ) ), p = uv * size - 0.5, f = fract( p );
  ivec2 base = ivec2( floor( p ) ), most = ivec2( size ) - 1;
  vec3 was = vec3( 0.0 ), now = vec3( 0.0 );
  float all = 0.0, rest = 0.0, alike = 0.0, deep = 0.0;
  for ( int k = 0; k < 16; k ++ ) {
    /* Along an edge none of the four around may lie on the same thing; then one of the next ring does. */
    if ( k == 4 && max( alike, rest * 4.0 ) > 0.4 ) break;
    ivec2 o = NEXT[ k ], q = clamp( base + o, ivec2( 0 ), most );
    vec4 a = texelFetch( tA, q, 0 );
    vec2 m = k < 4 ? mix( 1.0 - f, f, vec2( o ) ) : 0.3 * exp( -abs( vec2( o ) - f ) * 0.7 );
    vec4 l = texelFetch( tLight, q, 0 );
    /* A pinhole between two things tells nothing about either. */
    if ( a.w >= 0.5 && texelFetch( tKnown, q, 0 ).y < 0.0 ) continue;
    if ( a.w < 0.5 ) {
      /* Nothing changes there, and so nothing may here if this is a part of it. Of the sky and of what is far away not even the colour is known. */
      float far = texelFetch( tDepth, q, 0 ).r;
      deep = max( deep, far < 1.0 ? metres( far ) : 1e5 );
      vec3 off = here - shown( l.rgb );
      rest += m.x * m.y * exp( -( far < 1.0 ? dot( off, off ) : 0.0067 ) * 150.0 );
      continue;
    }
    vec4 b = texelFetch( tB, q, 0 ), c = texelFetch( tC, q, 0 ), d = texelFetch( tD, q, 0 );
    vec3 paint = vec3( b.a, c.a, d.a );
    vec4 mirror = texelFetch( tMirror, q, 0 ), round4 = texelFetch( tRound, q, 0 ), known = texelFetch( tKnown, q, 0 );
    deep = max( deep, known.z );
    float z = known.z, fade = smoothstep( uFar, uFar * 0.7, z );
    /* The near shade that the picture has, see LIGHT_OUT in gfx/light/glsl.ts; its light from all round is replaced by what the rays found. */
    float shade = uShadeRange > 0.0 && z < uShadeRange ? mix( 1.0, textureLod( tShade, ( vec2( q ) + 0.5 ) / size, 0.0 ).r, smoothstep( uShadeRange, uShadeRange * 0.7, z ) ) : 1.0;
    vec3 pale = max( vec3( shade ), ( ( ( 2.0404 * paint - 0.3324 ) * shade - ( 4.7951 * paint - 0.6417 ) ) * shade + ( 2.7552 * paint + 0.6903 ) ) * shade );
    vec3 n = unfold( a.xy ), v = -normalize( placeAt( ( vec2( q ) + 0.5 ) / size, z ) );
    float facing = clamp( dot( n, v ), 0.0, 1.0 ), gloss = clamp( pow( facing + shade, exp2( -16.0 * a.z - 1.0 ) ) - 1.0 + shade, 0.0, 1.0 );
    vec3 shiny = c.rgb * gloss, old = l.rgb + d.rgb * ( pale - 1.0 ) + shiny - c.rgb;
    /* Its share is taken here and not in the small picture: that has been evened out, while grain makes the roughness jump from point to point. */
    float sharp = keen( a.z );
    vec3 change = uParts.x * sharp * ( mirror.rgb * b.rgb - mirror.a * shiny );
    change += uParts.y * fade * ( d.rgb * ( 1.0 - round4.a - pale ) + uParts.w * paint * round4.rgb );
    /* Too rough for a ray of its own: it shines with what comes from all round, and of that is known how much is in the way. Or dull plastic in a cab would shine blue from a sky it cannot see. */
    change += uParts.y * fade * ( 1.0 - sharp ) * ( c.rgb * ( 1.0 - round4.a ) + uParts.w * b.rgb * round4.rgb - shiny );
    change -= uParts.z * fade * ( 1.0 - known.x ) * max( l.a, 0.0 ) * paint * uSunTint;
    vec3 off = here - shown( old );
    /* Among points of several things the one that looks most like this takes nearly all; one thing with grain in it is not so strict. */
    float apart = dot( off, off ), like = exp( -apart * 30.0 ), w = m.x * m.y * ( exp( -apart * 150.0 ) + 1e-3 * like ) + 1e-7;
    was += old * w;
    now += ( old + change ) * w;
    all += w;
    alike = max( alike, like );
  }
  if ( all <= 0.0 ) discard;
  /* Is tested against what the screen has: what lies behind all of these points is none of them, whatever its colour, such as the sky beside a pillar. */
  gl_FragDepth = clamp( ( uLens.y / ( deep * 1.02 + 0.03 ) - uLens.x ) * 0.5 + 0.5, 0.0, 1.0 );
  was /= all;
  now = max( now / all, was * 0.02 );
  /* Light is added, but taken away by share: the grain of a surface is finer than the small pictures, and where it is darker than they say there is not as much to take. Or black spots would be left. */
  vec3 lit = shown( now ), dim = shown( was ), step3 = mix( here * ( lit / max( dim, 1e-3 ) - 1.0 ), lit - dim, step( dim, lit ) );
  step3 *= smoothstep( 0.0, 0.05, alike ) * all / ( all + rest );
  if ( uShow > 0 ) {
    vec4 m = textureLod( tMirror, uv, 0.0 ), r = textureLod( tRound, uv, 0.0 ), k = textureLod( tKnown, uv, 0.0 ), a = textureLod( tA, uv, 0.0 );
    gl_FragColor = vec4( uShow == 1 ? shown( m.rgb ) : uShow == 2 ? vec3( 1.0 - r.a ) : uShow == 3 ? shown( r.rgb ) : uShow == 4 ? vec3( k.x ) : uShow == 5 ? unfold( a.xy ) * 0.5 + 0.5 : uShow == 6 ? shown( textureLod( tLight, uv, 0.0 ).rgb ) : uShow == 7 ? textureLod( tB, uv, 0.0 ).rgb : vec3( k.y / 25.0 ), 1.0 );
    return;
  }
  step3 = sane( vec4( step3, 0.0 ) ).rgb;
  if ( max( abs( step3.r ), max( abs( step3.g ), abs( step3.b ) ) ) < 0.002 ) discard;
  gl_FragColor = vec4( here + step3, 1.0 );
}
`,ui=`
${K}
uniform sampler2D tScreen;
uniform highp sampler2D tPaneA;
uniform highp sampler2D tPaneF;
uniform highp sampler2D tPaneUsed;
uniform highp sampler2D tPaneDepth;
uniform highp sampler2D tPaneMirror;
uniform vec2 uLens;
vec3 toned( vec3 c ) { return toneMapping( max( c, 0.0 ) ); }
vec3 coded( vec3 c ) { return linearToOutputTexel( vec4( c, 1.0 ) ).rgb; }
void main() {
  vec2 size = vec2( textureSize( tPaneA, 0 ) ), p = gl_FragCoord.xy / vec2( textureSize( tScreen, 0 ) ) * size - 0.5, f = fract( p );
  ivec2 base = ivec2( floor( p ) ), most = ivec2( size ) - 1;
  vec3 change = vec3( 0.0 );
  float z = 0.0, all = 0.0;
  for ( int k = 0; k < 4; k ++ ) {
    ivec2 o = ivec2( k & 1, k >> 1 ), q = clamp( base + o, ivec2( 0 ), most );
    if ( texelFetch( tPaneA, q, 0 ).w < 0.5 ) continue;
    vec2 m = mix( 1.0 - f, f, vec2( o ) );
    float w = m.x * m.y + 1e-5;
    vec4 mirror = texelFetch( tPaneMirror, q, 0 );
    change += ( mirror.rgb * texelFetch( tPaneF, q, 0 ).rgb - mirror.a * texelFetch( tPaneUsed, q, 0 ).rgb ) * w;
    z += metres( texelFetch( tPaneDepth, q, 0 ).r ) * w;
    all += w;
  }
  if ( all <= 0.0 ) discard;
  z = z / all * 0.998;
  gl_FragDepth = ( uLens.y / z - uLens.x ) * 0.5 + 0.5;
  vec3 here = texelFetch( tScreen, ivec2( gl_FragCoord.xy ), 0 ).rgb, goal = mix( here / 12.92, pow( ( here + 0.055 ) / 1.055, vec3( 2.4 ) ), step( 0.04045, here ) ), x = goal;
  for ( int i = 0; i < 4; i ++ ) x = min( x * ( goal + 1e-4 ) / ( toned( x ) + 1e-4 ), 40.0 );
  vec3 step3 = coded( toned( max( x + change / all, x * 0.1 ) ) ) - coded( toned( x ) );
  step3 = sane( vec4( step3, 0.0 ) ).rgb;
  if ( max( abs( step3.r ), max( abs( step3.g ), abs( step3.b ) ) ) < 0.002 ) discard;
  gl_FragColor = vec4( here + step3, 1.0 );
}
`,di=new s,ea=new s,ta=class{moves=Array.from({length:16},()=>new s);was=Array.from({length:16},(e,t)=>t);known=new WeakMap;slots=Array(16).fill(null);used=new Int32Array(16);eye=new u;eyeBefore=new u;frame=0;full=!1;begin(e){let t=0;for(let e=1;e<16;e++)this.was[e]=e,this.used[e]<this.frame&&t++;this.full=t<3,this.frame++,this.eyeBefore.copy(this.frame===1?e:this.eye),this.eye.copy(e),this.moves[0].makeTranslation(e.x-this.eyeBefore.x,e.y-this.eyeBefore.y,e.z-this.eyeBefore.z)}look(e){let t=this.known.get(e);return t||this.known.set(e,t={now:e.matrixWorld.clone(),before:e.matrixWorld.clone(),frame:this.frame,moves:!1,still:99,slot:0}),t.frame===this.frame||(t.before.copy(t.frame===this.frame-1?t.now:e.matrixWorld),t.now.copy(e.matrixWorld),t.frame=this.frame,t.still=t.before.equals(t.now)?t.still+1:0,t.moves=t.still<30||!this.full&&t.slot>0&&this.slots[t.slot]===e),t}of(e){let t=null;for(let n=e;n;n=n.parent)this.look(n).moves&&(t=n);if(!t)return 0;let n=this.look(t);if(n.slot&&this.slots[n.slot]===t)return this.used[n.slot]!==this.frame&&this.ride(n),n.slot;let r=0;for(let e=1;e<16;e++)this.used[e]<this.frame&&(!r||this.used[e]<this.used[r])&&(r=e);return r?(this.slots[r]=t,n.slot=r,this.was[r]=0,this.ride(n),r):0}ride(e){this.used[e.slot]=this.frame,this.moves[e.slot].makeTranslation(-this.eyeBefore.x,-this.eyeBefore.y,-this.eyeBefore.z).multiply(e.before).multiply(di.copy(e.now).invert()).multiply(ea.makeTranslation(this.eye.x,this.eye.y,this.eye.z))}},Y=110,na=170,ra=48,ia=4,aa=40,oa={glow:`表面光`,body:`物件`,reflect:`反射`,bounce:`影子和間接光`,gather:`累積`,smooth:`降噪`,compose:`合成`,panes:`玻璃`},sa=new v().setAttribute(`position`,D),ca=`void main() { gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,X=(e,t,n,r={})=>{let i=new l(sa,T(new c({name:`rays ${e}`,uniforms:n,defines:r,vertexShader:ca,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:0}),`works on pictures`));return i.frustumCulled=!1,i},Z=new _,Q=new u,$=e=>({value:e}),la=class{pace=new tt;structure;renderer;scene;light;clock;rides=new ta;between;after;twins=new Map;ready=new Set;pending=[];chosen=[];glasses=[];lens=new f;glow;body;pane;paneMirror;mirror;round;past;even;screen;shape=``;turn=0;frame=0;fresh=!0;lastAt=-1;quiet=!1;drawn=0;glowed=0;patience=1.6;show=0;tint=new u(1,1,1);u={uLight:S.uLight,uView:$(new g),uSize:$(new g),uFrame:$(0),uTurn:$(new a),uTurnBefore:$(new a),uLensBefore:$(new _),uMoves:$([]),uWas:$([]),uFresh:$(1),uFar:$(Y),uReach:$(5),uSun:$(new g),uSunTint:$(this.tint),uMarch:$(16),uSteps:$(160),uLamps:$(0),uTops:$(0),uStep:$(1),uParts:$(new g(1,1,1,1)),uShadeRange:$(0),uShow:$(0),tNodes:$(null),tTriangles:$(null),tTop:$(null),tThings:$(null),tGlow:$(null),tDepth:$(null),tLight:$(null),tA:$(null),tB:$(null),tC:$(null),tD:$(null),tMirror:$(null),tMirrorWay:$(null),tRound:$(null),tSunlit:$(null),tKnown:$(null),tMirrorBefore:$(null),tRoundBefore:$(null),tBefore:$(null),tScreen:$(null),tShade:$(null),tPaneA:$(null),tPaneF:$(null),tPaneUsed:$(null),tPaneDepth:$(null),tPaneMirror:$(null),uLens:$(new _)};passes={reflect:X(`reflect`,J,this.u),bounce:X(`bounce`,oi,this.u),gather:X(`gather`,si,this.u),smooth:X(`smooth`,ci,this.u),compose:X(`compose`,li,this.u),panes:X(`glass`,J,this.u,{PANE:``}),glaze:X(`glass compose`,ui,this.u)};constructor(e,t,n,r){this.renderer=e,this.scene=t,this.light=n,this.clock=new ie(e);let i=e.getContext();if(i.getParameter(i.MAX_DRAW_BUFFERS)<5||!i.getExtension(`EXT_color_buffer_float`))throw Error(`rays: not on this card`);n.shadow.whole=!0;let a=new d({colorWrite:!1,depthWrite:!1,depthTest:!1,transparent:!0}),s=()=>{let e=new l(new v,a);return e.frustumCulled=!1,e.visible=!1,e.userData.shade=`none`,e.name=`rays`,e};this.structure=new cn(t,n.registry,e=>this.twin(e),s),this.glow=new x(R,z/R,{count:5,depthBuffer:!1,minFilter:p,magFilter:p,generateMipmaps:!1}),this.glow.textures.forEach((e,t)=>{e.name=`rays: glow ${t}`,t?(e.format=o,e.type=h):(e.format=m,e.type=b)});let{u:c,structure:u}=this;c.tNodes.value=u.nodes,c.tTriangles.value=u.triangles,c.tTop.value=u.top,c.tThings.value=u.things,c.tGlow.value=this.glow.textures[0],c.uMoves.value=this.rides.moves,c.uWas.value=this.rides.was,this.passes.glaze.material.depthTest=this.passes.compose.material.depthTest=!0,this.passes.compose.material.depthFunc=5;let f=(n,i)=>{let a=s();return a.visible=!0,a.geometry.setAttribute(`position`,D.clone()),a.geometry.setDrawRange(0,0),a.renderOrder=n,a.onBeforeRender=(t,n,a)=>{a===r()&&e.getRenderTarget()===null&&i(a)},t.add(a),a};this.between=f(-1e9,e=>this.draw(e)),this.after=f(1e9,e=>this.glaze(e)),this.prepare()}twin(e){let t=this.twins.get(e);if(t)return t.twin;let n=function(e,t){let n=e.transparent,r=Object.create(e),i=(e,t)=>{Object.defineProperty(r,e,{value:t,writable:!0,configurable:!0})};return i(`id`,-1-ii++),i(`uuid`,`rays-${ii}`),i(`_listeners`,void 0),i(`blending`,0),i(`transparent`,!1),i(`depthWrite`,!0),i(`depthTest`,!0),i(`stencilWrite`,!1),i(`polygonOffset`,!1),i(`onBeforeCompile`,(r,i)=>{e.onBeforeCompile(r,i),r.uniforms.uSunTint=t,ri(r,n)}),i(`customProgramCacheKey`,()=>`rays-${n?`pane-`:``}${e.customProgramCacheKey()}`),r}(e,this.u.uSunTint),r=()=>{e.removeEventListener(`dispose`,r),this.twins.delete(e),n.dispose()};return e.addEventListener(`dispose`,r),this.twins.set(e,{twin:n,gone:r}),n}compiled(e){let t=this.twin([e.material].flat()[0]),n=`${t.id}${`isInstancedMesh`in e?`i${e.instanceColor?`c`:``}`:``}`;if(this.ready.has(n))return t;let r=this.renderer.properties.get(t);if(!this.pending.some(e=>e.key===n)){if(this.asked.has(n)){if(r?.currentProgram?.isReady())return this.ready.add(n),t}else this.pending.push({mesh:e,twin:t,key:n})}return null}asked=new Set;warm=!1;made=0;prepare(){let{renderer:e,passes:t}=this,{compose:n,glaze:r,...i}=t,a=e.getRenderTarget();for(let[t,a]of[[Object.values(i),this.glow],[[n,r],null]]){let n=new te;n.add(...t),e.setRenderTarget(a),e.compile(n,this.lens,this.scene),n.clear()}e.setRenderTarget(a)}get prepared(){return this.warm||=Object.values(this.passes).every(({material:e})=>this.renderer.properties.get(e).currentProgram?.isReady())}update(e){let t=this.prepared&&k[this.pace.level].bounce;if(this.light.traced!==t&&(this.light.traced=t),this.structure.update(e,this.patience),!this.pending.length)return;let n=this.pending.splice(0,ia),{renderer:r}=this,i=r.getRenderTarget(),a=n.map(({mesh:e,twin:t})=>Object.create(e,{material:{value:t}}));r.setRenderTarget(this.glow),r.compile({traverse:e=>a.forEach(e),traverseVisible:()=>void 0},this.lens,this.scene),r.setRenderTarget(i);for(let{key:e}of n)this.asked.add(e);this.made=this.frame}slow(e){return this.clock.read(),!this.prepared||this.frame-this.made<aa?(this.pace.hold(),null):this.pace.frame(e,this.clock.works?this.clock.total:null)?(this.clock.forget(),this.pace.stuck?`stuck`:this.pace.over?`over`:`less`):null}fit(e,t){let n=k[this.pace.level],r=Math.max(8,Math.ceil(e*n.part)),a=Math.max(8,Math.ceil(t*n.part)),s=`${e}x${t}/${r}x${a}`;if(s===this.shape)return;this.shape=s,this.free();let c={minFilter:p,magFilter:p,generateMipmaps:!1,type:b,format:m,depthBuffer:!1},l=(e,t)=>{let n=new x(r,a,{...c,count:t});return n.textures.forEach((t,n)=>{t.name=`rays: ${e} ${n}`}),n};this.body=new x(r,a,{...c,count:5,depthBuffer:!0,depthTexture:new E(r,a,i)}),this.body.textures.forEach((e,t)=>{e.name=`rays: body ${t}`}),this.body.textures[2].type=h,this.body.depthTexture.minFilter=this.body.depthTexture.magFilter=p,this.pane=new x(r,a,{...c,count:3,depthBuffer:!0,depthTexture:new E(r,a,i)}),this.pane.textures.forEach((e,t)=>{e.name=`rays: glass ${t}`}),this.pane.textures[0].type=h,this.pane.depthTexture.minFilter=this.pane.depthTexture.magFilter=p,this.paneMirror=l(`glass mirror`,1),this.mirror=l(`mirror`,2),this.round=l(`round`,2);for(let e of[this.mirror,this.round])e.textures[1].format=o;this.past=[l(`past`,3),l(`past`,3)],this.even=[l(`even`,3),l(`even`,3)],this.screen=new nr(e,t),this.screen.name=`rays: screen`,this.fresh=!0}free(){if(this.body){this.body.depthTexture.dispose(),this.pane.depthTexture.dispose();for(let e of[this.body,this.pane,this.paneMirror,this.mirror,this.round,...this.past,...this.even])e.dispose();this.screen.dispose()}}run(e,t,n){let{renderer:r}=this;r.setRenderTarget(n),this.clock.time(e,()=>r.renderBufferDirect(this.lens,this.scene,t.geometry,t.material,t,null))}draw(e){if(this.quiet||!this.prepared)return;let{renderer:t,scene:n,lens:r,u:i,rides:a}=this,o=k[this.pace.level];t.getDrawingBufferSize(Z),this.fit(Z.x,Z.y),Q.setFromMatrixPosition(e.matrixWorld),this.frame++,a.begin(Q),r.copy(e,!1),r.near=Math.max(.05,e.near),r.far=Y*1.5,r.updateProjectionMatrix(),r.matrixWorld.copy(e.matrixWorld),r.matrixWorldInverse.copy(e.matrixWorldInverse);let{sun:s}=this.light,c=ee(),l=c[2],d=.2126*s.color.r+.7152*s.color.g+.0722*s.color.b;this.tint.set(s.color.r,s.color.g,s.color.b).divideScalar(Math.max(d,1e-4));let f=new u().setFromMatrixPosition(s.matrixWorld).normalize();i.uSun.value.set(f.x,f.y,f.z,o.sun&&s.intensity>.001?1:0),c[2]=0,this.structure.place(Q),this.glowed=this.clock.time(`glow`,()=>this.structure.glow(t,n,r,this.glow,o.glow)),this.clock.time(`body`,()=>this.bodies(e)),c[2]=l;let p=r.near,m=r.far,h=r.projectionMatrix.elements,{body:g}=this;i.uView.value.set(p*m,m,m-p,0),i.uTurnBefore.value.copy(i.uTurn.value),i.uLensBefore.value.set(i.uSize.value.z,i.uSize.value.w),i.uSize.value.set(1/g.width,1/g.height,1/h[0],1/h[5]),i.uTurn.value.setFromMatrix4(e.matrixWorld),i.uFrame.value=this.frame%1024,i.uTops.value=this.structure.tops,i.uMarch.value=o.march,i.uSteps.value=o.steps,i.uLamps.value=o.sun&&(c[0]||c[32])?1:0,i.uFresh.value=this.fresh||this.lastAt!==this.frame-1?1:0,i.uShow.value=this.show,this.fresh=!1,this.lastAt=this.frame,i.tDepth.value=g.depthTexture,[i.tLight.value,i.tA.value,i.tB.value,i.tC.value,i.tD.value]=g.textures,this.run(`reflect`,this.passes.reflect,this.mirror),o.bounce&&this.run(`bounce`,this.passes.bounce,this.round),[i.tMirror.value,i.tMirrorWay.value]=this.mirror.textures,[i.tRound.value,i.tSunlit.value]=this.round.textures;let[_,v]=this.turn?[this.past[1],this.past[0]]:[this.past[0],this.past[1]];this.turn=1-this.turn,[i.tMirrorBefore.value,i.tRoundBefore.value,i.tBefore.value]=v.textures,this.run(`gather`,this.passes.gather,_);let y=_;for(let[e,t]of[...this.even,...o.sun?[this.even[0]]:[]].entries())[i.tMirror.value,i.tRound.value,i.tKnown.value]=y.textures,i.uStep.value=1<<e,this.run(`smooth`,this.passes.smooth,t),y=t;[i.tMirror.value,i.tRound.value,i.tKnown.value]=y.textures,i.uParts.value.set(1,+!!o.bounce,o.sun&&o.bounce?1:0,1),i.uShadeRange.value=l,i.tShade.value=S.uShade.value[0],i.tScreen.value=this.screen,i.uLens.value.set(e.projectionMatrix.elements[10],e.projectionMatrix.elements[14]),t.setRenderTarget(null),t.copyFramebufferToTexture(this.screen),this.run(`compose`,this.passes.compose,null)}glaze(e){if(this.quiet||this.lastAt!==this.frame)return;let{renderer:t,u:n,pane:r}=this,i=ee(),a=i[2];O(this.light.registry.panes,e,Y,ra,.012,this.glasses),this.glasses.length&&(this.clock.time(`panes`,()=>{i[2]=0;let o=this.cover(this.glasses,r,e);i[2]=a,this.drawn+=o,o&&([n.tPaneF.value,n.tPaneA.value,n.tPaneUsed.value]=r.textures,n.tPaneDepth.value=r.depthTexture,this.run(`panes`,this.passes.panes,this.paneMirror),n.tPaneMirror.value=this.paneMirror.texture,t.setRenderTarget(null),t.copyFramebufferToTexture(this.screen),this.run(`panes`,this.passes.glaze,null))}),t.setRenderTarget(null))}bodies(e){O(this.light.registry.solid,e,Y,na,.012,this.chosen),this.chosen.sort((e,t)=>e.d-t.d),this.drawn=this.cover(this.chosen,this.body,e)}cover(e,t,n){let{renderer:r,scene:i,lens:a,rides:o}=this,s=r.getContext();r.setRenderTarget(t),r.clear();let c=new Set,l=0;for(let{mesh:t}of e){if(Array.isArray(t.material))continue;let e=this.compiled(t);if(!e)continue;let{geometry:u}=t,d=o.of(t),f=r.properties.get(e).currentProgram?.getAttributes().aTexel?.location;f!==void 0&&(s.vertexAttrib4f(f,d,0,0,1),c.add(f)),t.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,t.matrixWorld),t.normalMatrix.getNormalMatrix(t.modelViewMatrix),t.onBeforeRender(r,i,n,u,e,null),r.renderBufferDirect(a,i,u,e,t,null),t.onAfterRender(r,i,n,u,e,null),l++}for(let e of c)s.vertexAttrib4f(e,0,0,0,1);return l}get figures(){let e=k[this.pace.level],t=this.body?this.body.width*this.body.height:0,{triangles:n,things:r}=this.structure.used;return{part:e.part,rays:t*(1+ +!!this.glasses.length+(e.bounce?1+this.u.uLamps.value:0)+(e.sun&&e.bounce&&this.u.uSun.value.w?1:0)),triangles:n,things:r,drawn:this.drawn,ms:this.clock.ms}}get spare(){return this.pace.level<k.length-1}get line(){let{part:e,rays:t,ms:n}=this.figures,r=[...n].map(([e,t])=>`${oa[e]??e} ${t.toFixed(1)}`).join(`、`);return`光影解析度 ${Math.round(e*100)}%・光線最多 ${Math.round(t/1e4)} 萬條${r?`・顯示卡 ${this.clock.total.toFixed(1)} 毫秒（${r}）`:`・顯示卡沒有提供時間`}`}dispose(){this.light.shadow.whole=!1,this.light.traced=!1;for(let e of[this.between,this.after])e.removeFromParent(),e.geometry.dispose();this.structure.dispose();for(let{gone:e}of[...this.twins.values()])e();this.free(),this.glow.dispose();for(let e of Object.values(this.passes))e.material.dispose();this.between.material.dispose(),this.clock.dispose()}};export{la as Rays};