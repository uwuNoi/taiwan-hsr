import{$ as rr,$t as ul,A as cp,At as $,B as i,C as a,Ct as o,D as s,Dt as c,E as l,F as u,Ft as d,G as f,Gt as p,H as m,I as h,It as g,J as _,Jt as v,K as y,Kt as b,L as x,Lt as S,M as C,Mt as w,N as T,Nt as E,O as D,Ot as O,P as k,Q,Qt as j,R,Rt as N,S as ee,T as te,U as ne,V as re,Vt as ie,W as ae,X as oe,Y as se,Z as ce,Zt as P,_ as le,_t as ue,a as de,at,b as ar,c as cn,d as nr,et,f as ut,g as ot,gt as st,ht as ct,i as rn,it,j as dt,jt as en,k as tn,l as nn,lt,m as an,mt as on,n as sn,nt,o as ln,p as un,q as dn,qt as er,r as tr,rt,s as e,t as ir,tt,u as or,v as sr,vt as F,w as cr,wt as lr,x as ur,xt as I,y as dr,yt as ei,z as ti,zt as ni}from"./main-phYCWWl0.js";function ri(e,t){do{let t=e.next();if(t.done)return t.value}while(t===1/0||performance.now()<t)}var ii=class{cube=new on;round=new ei(1,1,1,10);matrix=new d;colour=new F;layer(e,t,n,r){return ri(this.build(e,t,n,function*(e){r(e)}),1/0)}*build(e,t,n,r){let i=new O;i.position.set(e,0,t),i.matrixAutoUpdate=!1,i.updateMatrix();let a=[],o=[];yield*r({box:(n,r,i,o,s,c,l,u)=>a.push(n-e,r,i-t,o,s,c,l,u,0),tank:(n,r,i,a,s,c)=>o.push(n-e,r,i-t,a,s,a,0,c,0),beam:(n,r,i,o,s,c,l,u,d)=>{let f=o-n,p=s-r,m=c-i,h=Math.hypot(f,m);(h||p)&&a.push((n+o)/2-e,(r+s)/2,(i+c)/2-t,Math.hypot(h,p),u,l,Math.atan2(m,f),d,Math.atan2(p,h))}});let{matrix:s,colour:c}=this;for(let e of[a,o]){if(!e.length)continue;let t=new w(e===a?this.cube:this.round,n,e.length/9);t.matrixAutoUpdate=!1;let r=new v,o=new v;for(let n=0;n<e.length;n+=9){n%576==0&&(yield);let i=e[n+3],l=e[n+4],u=e[n+5],d=e[n+6],f=Math.cos(d),p=Math.sin(d),m=e[n+8],h=Math.cos(m),g=Math.sin(m);s.set(i*f*h,-l*f*g,-u*p,e[n],i*g,l*h,0,e[n+1],i*p*h,-l*p*g,u*f,e[n+2],0,0,0,1),r.center.set(e[n],e[n+1],e[n+2]),r.radius=Math.sqrt((e===a?i*i+u*u:4*i*i)+l*l)*.5+.001,o.union(r),t.setMatrixAt(n/9,s),t.setColorAt(n/9,c.setHex(e[n+7]))}t.boundingSphere=o,t.receiveShadow=!0,i.add(t)}return i}drop(e){e.removeFromParent();for(let t of e.children)t instanceof w&&t.dispose()}dispose(){this.cube.dispose(),this.round.dispose()}};function ai(e,t,n,r,i){let a=n.start[r],o=n.count[r],s=n.y[r];if(o<3)return;let c=0,l=0,u=0,d=0,f=-1;for(let e=a,t=a+o-1;e<a+o;t=e++){let r=n.x[e]-n.x[t],i=n.z[e]-n.z[t];c+=n.x[t]*i-n.z[t]*r,l+=n.x[t]/o,u+=n.z[t]/o,r*r+i*i>d&&(d=r*r+i*i,f=t)}if(Math.abs(c)<400)return;function p(e,r){let i=!1;for(let t=a,s=a+o-1;t<a+o;s=t++)n.z[s]>r!=n.z[t]>r&&e<n.x[s]+(r-n.z[s])*(n.x[t]-n.x[s])/(n.z[t]-n.z[s])&&(i=!i);return i&&t.land(e,r)<s}for(let r=a,d=a+o-1;r<a+o;d=r++){let a=n.x[d],m=n.z[d],h=n.x[r]-a,g=n.z[r]-m,_=Math.hypot(h,g);if(_<4)continue;let v=Math.atan2(g,h),y=-g/_*Math.sign(c),b=h/_*Math.sign(c),x=Math.ceil(_/6);for(let n=0;n<x;n++){let r=(n+.5)/x,o=a+r*h,c=m+r*g,l=t.land(o-y,c-b),u=Math.max(.45,l-s+.08);if(!(l<s-.8||u>1.6||t.roads.clearance(o,c)<1||t.covers(o,c))){if(i)e.box(o,s+u/2-.24,c,_/x+.08,u+.48,1.2,v,6841425),e.box(o+y*.51,s+u*.46,c+b*.51,_/x,u,.32,v,4409409);else for(let t=0;t<3;t++){let n=t*.53-.42,r=u*(1-t*.35);e.box(o+y*n,s+r/2-.25,c+b*n,_/x+.06,r+.5,.56,v,t===0?6842436:t===1?0x995f44:7165249)}}}if(!i||d!==f||o>16||_<35||Math.abs(c)<1500)continue;let S=Math.min(5,Math.floor(_/30));for(let t=0;t<S;t++){let n=(t+.5)/S,r=a+n*h+y*6,i=m+n*g+b*6;if(!(Math.hypot(r-l,i-u)<5||!p(r,i)||!p(r+y*2,i+b*2)||!p(r-y*2,i-b*2)||!p(r+b*2,i-y*2)||!p(r-b*2,i+y*2))){e.beam(r,s+.16,i,r-y*6,s+.28,i-b*6,.045,.045,8484455);for(let t of[-1,1]){e.box(r+b*t*.85,s+.03,i-y*t*.85,.34,.29,2.1,v,5603964);for(let n of[-1,1])e.box(r+b*t*.49+y*n*.23,s+.23,i-y*t*.49+b*n*.23,.46,.47,.12,v,0xd9dbc7)}e.box(r,s+.21,i,2.4,.18,.22,v,0xa4aaa3),e.box(r,s+.44,i,.45,.38,.69,v,0xd3cbb7)}}}}function oi({world:e}){let t=e.scene.getObjectByName(`plants`)?.userData.groves,n=e.scene.getObjectByName(`ground`);if(!t||!e.sky||!n)return;let r=new ii,i=l(new N,e.sky.air,`pond-banks`),a=new Map;function o(e){for(let t of a.get(e).values())r.drop(t);a.delete(e)}function s(e,s){let c=t();for(let e of a.keys())c.includes(e)||o(e);for(let t of c){let o=t.soil.layers,{info:c}=o,l=tr((c.from+c.to)/2);if(l!==`tainan`&&l!==`plain`&&l!==`plateau`)continue;let u=o.surface.ponds,d=a.get(t);d||a.set(t,d=new Map);for(let a=0;a<u.length;a++){let o=u.start[a],c=u.x[o],f=u.z[o],p=(c-e.x)**2+(f-e.z)**2,m=d.get(a);if(m)p>1020**2&&(r.drop(m),d.delete(a));else if(p<880**2){if(performance.now()>=s)return;let e=r.layer(c,f,i,e=>ai(e,t.soil,u,a,l===`tainan`));d.set(a,e),e.children.length&&n.add(e)}}}}return e.scene.userData.settlePonds=e=>s(e,1/0),{update(e,t=performance.now()+.5){n.visible&&s(e,t)},dispose(){delete e.scene.userData.settlePonds;for(let e of a.keys())o(e);r.dispose(),i.dispose()}}}function si(e,t){let n=t+7*Math.sin(e*.018+t*.011)+2.5*Math.sin(e*.051-t*.029);return .5+.21*Math.sin(n*.125)+.16*Math.sin(n*.213+e*.024)+.16*Math.sin(t*.063-e*.031)}var ci=`
      float bend = at.y + 7.*sin(at.x*.018 + at.y*.011) + 2.5*sin(at.x*.051 - at.y*.029);
      float crest = .5 + .21*sin(bend*.125) + .16*sin(bend*.213 + at.x*.024)
                  + .16*sin(at.y*.063 - at.x*.031);
      float bank = crest + .34*(wide-.5) + .24*(mid-.5);
      // Finer stranded gravel at the margins of a receding channel.
      vec2 fork = vec2(at.x, bend + 1.6*sin(bend*.59 + at.x*.08) + mid);
      // A stretched sample gives broken lenses, not evenly spaced stripes.
      float seam = texture2D(uNoise, fork/vec2(163.,29.)).r;
      float lag = smoothstep(.21,.34,bank) * (1.-smoothstep(.44,.58,bank));
      float silt = 1. - smoothstep(.04,.37,bank + .26*(seam-.5));
      vec3 stone = mix(vec3(.451,.424,.38),vec3(.304,.275,.242),silt);
      stone += lag * (.16*(seam-.5) + .55*(dots-.5) + .14*(fine-.5) - .03);
      float reeds = smoothstep(.63,.80,bank + .21*(fine-.5));
      stone = mix(stone,vec3(.282,.286,.144),reeds);
      return vec4(stone * (.57 + .32*wide + .20*mid + .24*fine + .10*dots), 1.);
`;function li(e){let t=e?10:7,n=[-.12,1,.05],r=[];for(let i=0;i<t;i++){let o=i*2*Math.PI/t,s=.78+.22*a(i,826),c=s*Math.cos(o),l=s*Math.sin(o)*(.78-.19*c);e?n.push(.68*c,.43+.31*a(i,635),.75*l):n.push(c,-.22,l);let u=i+1,d=(i+1)%t+1;r.push(0,d,u),e&&r.push(u,d,u+t,d,d+t,u+t)}if(e)for(let e=0;e<t;e++)n.push(n[e*3+3]/.68,-.65,n[e*3+5]/.75);let i=new st;return i.setAttribute(`position`,new lr(n,3)),i.setIndex(r),i.computeVertexNormals(),i}function ui(e){let t=[],n=[],r=[],i=[],a=e?4:2;for(let e=0;e<a;e++){let o=e*Math.PI/a,s=Math.cos(o),c=Math.sin(o);for(let[e,i]of[[-1,0],[1,0],[1,1],[-1,1]])t.push(s*e,i?1:-.29,c*e),n.push((e+1)/2,i),r.push(.6*s*e,.8,.6*c*e);let l=e*4;i.push(l,l+1,l+2,l,l+2,l+3)}let o=new st;return o.setAttribute(`position`,new lr(t,3)),o.setAttribute(`normal`,new lr(r,3)),o.setAttribute(`uv`,new lr(n,2)),o.setIndex(i),o}var L=112;function di(e){let t=!1,n=[],r=new Map;for(let i=0;i<e.length;i++){let a=e.classes[e.cls[i]];a!==`hole`&&(t=a===`current`);let o=e.start[i],s=o+e.count[i],c=1/0,l=-1/0,u=1/0,d=-1/0;for(let r=o,i=s-1;r<s;i=r++){let a=e.x[i],o=e.z[i],s=e.x[r]-a,f=e.z[r]-o;(s||f)&&n.push({x:a,z:o,dx:s,dz:f,wet:t}),c=Math.min(a,c),u=Math.min(o,u),l=Math.max(a,l),d=Math.max(o,d)}if(a===`gravel`)for(let e=Math.floor(c/L);e<=Math.floor(l/L);e++)for(let t=Math.floor(u/L);t<=Math.floor(d/L);t++){let n=e*1e4+t;r.has(n)||r.set(n,{x:(e+.5)*L,z:(t+.5)*L,edges:[],turn:0,level:0})}}return{edges:n,cells:[...r.values()]}}function ea(e,t){let n=1/0;for(let r of t){let{x:t,z:i,dx:a,dz:o}=r;if(Math.max(t,t+a)>=e.x-L/2-18&&Math.min(i,i+o)<=e.z+L/2+18&&Math.max(i,i+o)>=e.z-L/2-18&&e.edges.push(r),!r.wet)continue;let s=(t+a*.5-e.x)**2+(i+o*.5-e.z)**2;s<n&&(n=s,e.turn=Math.atan2(o,a))}}function ta(e,t,n){let r=!1,i=!1,a=324;for(let o of e){let e=t-o.x,s=n-o.z,c=o.dx,l=o.dz;if(s<0!=s<l&&c*s/l>e&&(o.wet?i=!i:r=!r),e<Math.min(0,c)-18||e>Math.max(0,c)+18||s<Math.min(0,l)-18||s>Math.max(0,l)+18)continue;let u=Math.min(1,Math.max(0,(e*c+s*l)/(c*c+l*l)));a=Math.min(a,(e-u*c)**2+(s-u*l)**2)}return r&&!i?Math.sqrt(a):0}function na(e,t,n){let r=[],{soil:i}=t,{from:o,to:s}=i.layers.info,c=o<-80345&&s>-80345,l=o<-49620&&s>-49620,u=c||l||o<-72356&&s>-72356,d=c||o>0,f=e.turn,p=Math.cos(f),m=Math.sin(f),h=n?23:14;for(let t=0;t<h;t++)for(let n=0;n<h;n++){let o=Math.round(e.x)+n,s=Math.round(e.z)+t,c=e.x+L*((n+a(o,s,861))/h-.5),g=e.z+L*((t+a(o,s,862))/h-.5),_=ta(e.edges,c,g);if(_<.35||i.roads.clearance(c,g)<1.4||i.covers(c,g))continue;let v=si(c,g),y=a(o,s,866),b=a(o,s,865),x=_>2&&v+.12*(y-.5)>(d?.56:l?.62:.68),S=x?b<.18?`brush`:`reed`:v>.31&&v<.48&&b<.43?`bar`:`stone`;if(S===`stone`&&(v<.28||v>.56)&&b>.24)continue;let C=S===`brush`?.8+y*1.8:S===`reed`?1.6+1.6*y:S===`bar`?5+y*11:.22+.45*y,w=Math.min(_*.93,C),T=i.land(c,g),E=f+.28*(y-.5);if(S===`bar`){let e=w*Math.cos(E),t=w*Math.sin(E);if(Math.max(Math.abs(T-i.land(c-e,g-t)),Math.abs(T-i.land(c+e,g+t)))>.32)continue}if(r.push({x:c,y:T-.04,z:g,w,kind:S,turn:E,seed:y,fingers:u&&S===`bar`}),x&&v>.69&&b<.62){let e=Math.min(_*.91,5+y*9),t=e*p,n=e*m;e>1&&Math.abs(T-i.land(c+t,g+n))<.3&&Math.abs(T-i.land(c-t,g-n))<.3&&r.push({x:c,y:T-.05,z:g,w:e,kind:`turf`,turn:E,seed:y})}}return r}function ra({world:e}){let t=e.scene.getObjectByName(`plants`)?.userData.groves,n=e.scene.getObjectByName(`ground`);if(!t||!e.sky||!n)return;let r=function(e){let t=l(new N,e,`alluvium`,{fragment:{"#include <color_fragment>":`#include <color_fragment>
      vec3 grain = texture2D(uNoise,vWorld.xz*.14).rgb;
      float sand = texture2D(uNoise,vWorld.xz*.023).g;
      diffuseColor.rgb *= .54+.47*grain.b+.39*sand+.13*grain.r;
    `}}),n=l(new N,e,`broken-shoal`,{vertexHead:`varying vec3 vBar;`,fragmentHead:`varying vec3 vBar;`,vertex:{"#include <begin_vertex>":`#include <begin_vertex>
      vBar = position;
      transformed.z *= .86-.35*position.x;`},fragment:{"#include <color_fragment>":`#include <color_fragment>
      vec3 grain = texture2D(uNoise,vWorld.xz*.14).rgb;
      float bank = texture2D(uNoise,vWorld.xz*.028).g;
      if (.42*grain.g+.58*bank+.57*vBar.y<.57) discard;
      diffuseColor.rgb *= .37+.62*grain.b+.42*bank+.23*grain.r;
    `}}),r=l(new N({side:2}),e,`bank-tufts`,{vertexHead:`varying vec2 vSpray;`,fragmentHead:`varying vec2 vSpray;`,vertex:{"#include <begin_vertex>":`#include <begin_vertex>
      vSpray = uv;
      float phase = dot(instanceMatrix[3].xz,vec2(.42,.27)) + uTime*2.1;
      float tip = max(0.,position.y);
      transformed.xz += uWind.xz * (.13+.11*sin(phase)) * uWind.y * tip*tip;
    `},fragment:{"#include <color_fragment>":`#include <color_fragment>
      vec3 leaf = texture2D(uNoise,vSpray*vec2(.35,.23)).rgb;
      float t = vSpray.y, edge = abs(2.*vSpray.x-1.);
      if (diffuseColor.g > diffuseColor.r) {
        if (edge*edge + pow(abs(t-.45)*1.75,2.) > .46+.82*leaf.g) discard;
      } else {
        float u = (vSpray.x-.5)*(34.-t*t*11.)+.36*leaf.r;
        float plume = texture2D(uNoise,vec2(floor(u)*.17,.23)).b;
        if (edge>.5+t*.55 || t>.52+.49*plume || fract(u)>.98-.48*t*t) discard;
        diffuseColor.rgb *= 1.+smoothstep(.51,.93,t)*.69;
      }
      diffuseColor.rgb *= (.42+.69*t) * (.5+leaf.b);
    `}}),i=[[li(!1),ui(!1)],[li(!0),ui(!0)]],o=new d,s=new F;return{patch:function(e,c,l,u){let d=new O;d.position.set(e,0,c);let[f,p]=i[+!!u],m=[],h=[],g=!1;for(let t of l){if(!(t.w>0))continue;if(t.fingers||t.kind===`turf`){g=!0;let n=t.kind===`turf`,r=Math.floor(t.seed*65535),i=Math.min(n?.46:.36,t.w*.063),o=t.w*(.84+.14*t.seed),s=o*(n?.63:.14+.11*t.seed);if(m.push(t.x-e,t.y,t.z-c,o,i,s,t.turn,n?5857326:8418665,.78+.32*a(r,738)),!n)for(let n of[-1,1]){let l=s*.51*n;m.push(t.x-e-l*Math.sin(t.turn),t.y,t.z-c+l*Math.cos(t.turn),o*(.46+.25*a(r,n)),i*.69,s*.43,t.turn+.23*n,7366493,.77+.31*a(n,r))}continue}let n=t.kind===`brush`||t.kind===`reed`,r=t.kind===`bar`,i=n?h:m,o=Math.floor(t.seed*65535),s=0,l=()=>a(o,++s,431),d=r?9142644:t.kind===`stone`?7827041:t.kind===`brush`?6778437:0xa09663,f=u?r?1:n?3:4:1,p=r?Math.min(.62,t.w*.072):n?Math.min(t.w*1.65,t.kind===`brush`?2.5:1.9):Math.min(.52,t.w*.55);for(let a=0;a<f;a++){let o=t.turn+(n?l()*Math.PI:(l()-.5)*(r?.18:2.1)),s=t.turn+a*2.4,u=a?t.w*(.42+.25*l()):0,f=a?.16+.55*l():1,m=Math.min(t.w-u,t.w*f*(r?1:.68+.28*l())),h=m*(r?.29+.33*l():.69+.31*l());i.push(t.x-e+u*Math.cos(s),t.y,t.z-c+u*Math.sin(s),m,p*f*(.67+.33*l()),h,o,d,.66+.63*l())}}function _(e,t,n){if(!e.length)return;let r=new w(t,n,e.length/9);for(let t=0;t<e.length;t+=9){let n=e[t],i=e[t+1],a=e[t+2],c=e[t+3],l=e[t+4],u=e[t+5],d=e[t+6],f=e[t+7],p=e[t+8],m=Math.cos(d),h=Math.sin(d);o.set(c*m,0,-u*h,n,0,l,0,i,c*h,0,u*m,a,0,0,0,1),r.setMatrixAt(t/9,o),r.setColorAt(t/9,s.setHex(f).multiplyScalar(p))}r.receiveShadow=!0,d.add(r)}return _(m,f,g?n:t),_(h,p,r),d},drop:function(e){e.removeFromParent();for(let t of e.children)t instanceof w&&t.dispose();e.clear()},dispose(){for(let e of i)for(let t of e)t.dispose();t.dispose(),n.dispose(),r.dispose()}}}(e.sky.air),i=new O;i.name=`alluvial-bars`,n.add(i);let o=new Map;function s(e){for(let t of o.get(e).cells)t.group&&r.drop(t.group);o.delete(e)}function c(e,n){let a=t();for(let e of o.keys())a.includes(e)||s(e);for(let t of a){let a=t.soil.layers,c=a.info;if(!a.banks?.length)continue;if(Math.hypot(Math.max(0,c.x0-e.x,e.x-c.x1),Math.max(0,c.z0-e.z,e.z-c.z1))>1180){o.has(t)&&s(t);continue}let l=o.get(t);l||o.set(t,l=di(a.banks));for(let a of l.cells){let o=Math.hypot(e.x-a.x,e.z-a.z),s=o<240?2:+(o<960);if(s===a.level)continue;if(performance.now()>=n)return;if(a.group&&r.drop(a.group),a.level=s,a.group=void 0,!s)continue;a.edges.length||ea(a,l.edges);let c=na(a,t,s===2);c.length&&i.add(a.group=r.patch(a.x,a.z,c,s===2))}}}return e.scene.userData.settleShoals=e=>c(e,1/0),{update(e,t=performance.now()+1){n.visible&&c(e,t)},dispose(){delete e.scene.userData.settleShoals;for(let e of o.keys())s(e);i.removeFromParent(),r.dispose()}}}var M=0xe1ded3,ia=0xe8b545,z=0x9da4a1,aa=0x989891;function oa(e,t){let{points:n,kind:r,width:i,near:a,seed:o}=t;if(i<=0||n.length<2)return;let s=r===`freeway`,c=r===`divided`,l=i/2,u=r===`county`,d=u||c,f=Math.min(1.55,i*.09),p=e.beam;function m(t,n,r,i,a){if(p)p(t.x,t.y,t.z,n.x,n.y,n.z,r,i,a);else{let o=n.x-t.x,s=n.z-t.z;e.box((t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2,Math.hypot(o,s),i,r,Math.atan2(s,o),a)}}let h=s?255:d?38:46,g=0,_=h*(.18+.57*o),v=[],y=o<(s?.08:.35)?54+o*127:1/0;for(let t=1;t<n.length;t++){let r=n[t-1],o=n[t],p=Math.hypot(o.x-r.x,o.z-r.z);if(p<.01)continue;let b=(o.x-r.x)/p,x=(o.z-r.z)/p,S=Math.atan2(x,b),C=(e,t,n)=>({x:r.x+b*e-x*t,y:r.y+(o.y-r.y)*e/p+n,z:r.z+x*e+b*t});function w(t,n,r,i,a,o,s){let c=C(t,n,r);e.box(c.x,c.y,c.z,i,a,o,S,s)}function T(e,t,n,r,i,a=0,o=p){m(C(a,e,t),C(o,e,t),n,r,i)}if(s){T(0,-.26,i,.52,4278091,-.12,p+.12),T(l*.8,.004,i*.2,.012,5264472),T(-l*.86,.024,.16,.034,ia),T(l*.6,.024,.16,.034,M);for(let e=Math.floor(g/10)*10;e<g+p;e+=10){let t=Math.max(0,e-g),n=Math.min(p,e-g+4);if(n>t)for(let e of[-2.8,.85])T(e*i/15,.02,.15,.03,M,t,n)}T(-l+.22,.18,.5,.38,aa),T(-l+.22,.6,.23,.52,9013636),T(l-.24,.65,.16,.34,z),T(l-.24,.78,.24,.065,0xc0c3bb);let e=a?4:8;for(let t=Math.ceil(g/e)*e;t<g+p;t+=e)w(t-g,l-.15,.34,.14,.75,.15,7633014),a&&t%16==0&&w(t-g,l-.32,.75,.19,.12,.08,M)}else if(u)T(-l-.12,.1,.25,.24,aa),T(-l+.13,.05,.16,.04,ia);else if(c){T(0,.053,2*f,.18,7304255);for(let e of[-1,1])T(e*f,.11,.26,.28,aa),T(e*(f+.28),.05,.16,.04,ia),T(e*(l-.38),.05,.15,.04,M)}else if(a&&i>=5)for(let e of[-1,1])T(e*(l-.24),.04,.12,.03,M);for(;_<g+p;_+=h){let e=_-g;for(let t of c?[-1,1]:[1]){let n=t*(l+(s?-.12:.8)),r=s?11.8:d?8.9:6.6,i=d?0xe6e5dc:aa;w(e,n,r/2-.15,.18,r+.3,.18,i),a&&w(e,n,.4,.32,1,.32,z);let o=s?3.1:d?2.65:1.35,c=i=>C(e,n-t*o*i,r+1.17*(1-(1-i)**3)),u=a?4:2;for(let e=0;e<u;e++)m(c(e/u),c((e+1)/u),.11,.115,i);if(w(e,n-t*o,r+1.15,.46,.16,.87,z),a&&w(e,n-t*o,r+1.05,.39,.06,.69,M),!(d||s||!a)){w(e,n,r-.48,.12,.13,1.45,z);for(let[t,i]of[-.55,.55].entries()){let a=C(e,n+i,r-.32),o=v[t];if(w(e,n+i,r-.39,.08,.22,.08,5657419),o){let e={x:(o.x+a.x)/2,y:(o.y+a.y)/2-.58,z:(o.z+a.z)/2};m(o,e,.034,.034,3421495),m(e,a,.034,.034,3421495)}v[t]=a}}}}if((s||c)&&g<=y&&y<g+p){let e=y-g,t=s?-l+.22:0,n=s?l-.24:l*.85,r=(t+n)/2,i=n-t;w(e,t,3.95,.31,8.2,.31,z),s&&w(e,n,3.95,.31,8.2,.31,z);for(let t of[5.9,7.75])w(e,r,t,.26,.23,i,z);let a=Math.min(i*.8,7.7);w(e-.21,r,6.8,.17,2.18,a,M),w(e-.31,r,6.8,.09,2.02,a-.16,1860684);for(let t of[-.28,0,.28]){let n=r+a*t;w(e-.38,n,6.83,.08,1.22,.16,M);for(let t of[-1,1])m(C(e-.38,n,6.22),C(e-.38,n+t*.41,6.69),.1,.15,M)}}g+=p}}var B={c:2566704},sa={c:0xa7adaf},ca={c:0xffffff,dyed:!0},la=[0xeeeeeb,0xfaf9f1,0xd2d3d4,5330523,2237997,3158838,0xf3f4f5,4215402,8400681],ua=[2639981,2574713,0xd8d9d6,4610131,0x993c29],da=[-4.625,-.975,2.675],V=1300;function eo(e,t){e.coat(B).tube([t,.5,-1.18],[t,.5,1.18],.5,8,.5,!0);for(let n of[-1,1])e.coat(sa).tube([t,.5,n*1.17],[t,.5,n*1.21],.27,6,.27,!0)}function to(){let e=new te().coat(B).box(6,.46,1.85,1.62,.55,0);e.coat(ca).box(2.55,1.38,2.4,3.46,.52,0).box(2.38,.37,2.39,3.38,2.84,0),e.coat({c:2109754}).box(2.35,.96,2.32,3.39,1.89,0),e.coat(B).box(.085,.77,1.62,4.74,.91,0);for(let t of[-1,1])e.coat(ca).box(.72,1,.1,2.54,1.87,1.16*t).box(.13,1,.12,4.48,1.88,1.12*t),e.coat(B).box(.12,.46,.28,4.48,2.17,1.28*t),e.coat({c:0xfff4d8,glow:.95}).box(.11,.18,.48,4.75,.69,.91*t),e.coat(sa).box(1.45,.54,.37,1.96,.47,1.02*t);for(let t of[-.64,.64,3.69])eo(e,t);return e.build()}function no(e){let t=new te().coat(B).box(12.3,.25,2.43,-4.87,1.02,0);for(let e of[-9.65,-8.4,-7.15])eo(t,e);if(e){t.coat({c:0xebece4}).tube([-10.8,2.38,0],[1.05,2.38,0],1.14,12,1.14,!0);for(let e of[-9.8,-5.2,-.6])t.coat(sa).tube([e,2.38,0],[e+.12,2.38,0],1.175,12),t.coat(B).box(.32,.45,1.96,e,1.23,0);t.coat(sa).box(10,.16,.62,-5,3.49,0)}else{t.coat(ca).box(12.18,2.44,2.46,-4.88,1.24,0);for(let e of[-1,1]){for(let n=0;n<10;n++)t.box(.09,2.35,.08,-10.82+n*1.31,1.28,1.24*e);t.box(12.25,.13,.12,-4.88,3.62,1.21*e)}}for(let e of[-1,1])t.coat({c:0xb72c25,glow:.8}).box(.14,.18,.54,-11.01,1.02,.86*e);return t.build()}function ro(e,t,n){let r=new Float64Array(e.length),i=[],a=1/0,o=-1/0,s=1/0,c=-1/0;for(let n=0;n<e.length;n++){let l=e[n],u=e[Math.max(0,n-1)],d=e[Math.min(n+1,e.length-1)],f=d.x-u.x,p=d.z-u.z,m=da[t]/(Math.hypot(f,p)||1),h=l.x-p*m,g=l.z+f*m;n&&(r[n]=r[n-1]+Math.hypot(h-i[n-1].x,g-i[n-1].z)),a=Math.min(a,h),o=Math.max(o,h),s=Math.min(s,g),c=Math.max(c,g),i.push({x:h,y:l.y,z:g})}return{nodes:i,distances:r,id:t,seed:n,x0:a,x1:o,z0:s,z1:c}}function io({nodes:e,distances:t},n,r){let i=0,a=e.length-1;for(;a-i>1;){let e=i+a>>1;t[e]<=n?i=e:a=e}let o=e[i],s=e[a],c=(n-t[i])/(t[a]-t[i]||1);r.set(o.x+c*(s.x-o.x),o.y+c*(s.y-o.y),o.z+c*(s.z-o.z))}var ao=240;function oo(e,t,n,r){if(t.length<2)return;let i=t[t.length>>1],o=Math.floor(i.x/ao),s=Math.floor(i.z/ao),c=o*1e4+s,l=e.get(c);l||e.set(c,l={x:(o+.5)*ao,z:(s+.5)*ao,roads:[]}),l.roads.push({points:t,kind:n,width:r,near:!1,seed:a(Math.round(i.x),Math.round(i.z),782)})}function so(e,t,n){let r=[];for(let i=2;i<e.length;i+=2){let a=e[i-2],o=e[i-1],s=e[i]-a,c=e[i+1]-o,l=Math.ceil(Math.hypot(s,c)/18);for(let e=+!!r.length;e<=l&&l;e++){let i=a+s*e/l,u=o+c*e/l;r.push({x:i,y:t(i,u)+n,z:u})}}return r}function co(e,t,n,r){for(let i=0;i<t.length-1;i+=16)oo(e,t.slice(i,i+17),n,r)}function*lo({soil:e}){let t=e.roads.roads,n=new Map;for(let r=0;r<t.length;r++){r%4==3&&(yield);let i=t.width[r],a=t.flags[r];if(a&11||i<4||!e.roads.driven[r])continue;let o=t.classes[t.cls[r]];if(o===`service`||o===`alley`||o===`living_street`)continue;let s=a&4&&i>=8?`county`:i>=14?`divided`:`local`,c=t.start[r],l=c+t.count[r],u=[],d=0;for(let e=c;e<l;e++)u.push(t.x[e],t.z[e]),e>c&&(d+=Math.hypot(t.x[e]-t.x[e-1],t.z[e]-t.z[e-1]));d>=(s===`local`?42:20)&&co(n,so(u,e.land,.04),s,i)}return[...n.values()]}function uo({world:e}){let t=e.scene.getObjectByName(`plants`)?.userData.groves,n=e.scene.getObjectByName(`streets`),r=e.groundHeight;if(!e.sky||!r||!n||!t)return;let i=e.sky.air,s=function(e){let t=new O;t.name=`motorway-traffic`;let n=l(new ni({roughness:.46}),e,`motorway-traffic`,{vertexHead:`attribute vec4 aTint; attribute vec4 aSurf; varying vec3 vLamps;`,vertex:{"#include <color_vertex>":`#include <color_vertex>
      vColor.rgb = mix(vec3(1.0),vColor.rgb,step(127.5,aSurf.x)) * aTint.rgb * aTint.rgb;
      vLamps = vColor.rgb * (aSurf.w / 199.0);`},fragmentHead:`varying vec3 vLamps;`,fragment:{"#include <emissivemap_fragment>":`totalEmissiveRadiance += vLamps * uNight * 4.0;`}}),r=[cr(0),cr(1),to(),no(!1),no(!0)].map((e,r)=>{let i=r<2?230:90,a=new w(e,n,i);return a.name=[`saloon`,`wagon`,`tractor`,`semi-trailer`,`tanker`][r],a.instanceMatrix.setUsage(o),a.instanceColor=new $(new Float32Array(3*i),3).setUsage(o),a.receiveShadow=!0,a.frustumCulled=!1,a.count=0,t.add(a),a}),i=[],s=new d,c=new F,u=new P,f=new P;function p(e,t,n){let i=r[e];if(i.count>=i.instanceMatrix.count)return;let a=(f.x-u.x)*n,o=(f.y-u.y)*n,l=(f.z-u.z)*n,d=Math.hypot(a,l)||1,p=a/d,m=l/d,h=Math.hypot(d,o);s.set(a/h,-p*o/h,-m,u.x,o/h,d/h,0,u.y,l/h,-m*o/h,p,u.z,0,0,0,1),i.setMatrixAt(i.count,s),i.setColorAt(i.count++,c.setHex(t))}return{group:t,set(e){i.length=0;for(let e of r)e.count=0;for(let t of e){if(t.length<2)continue;let e=Math.round(a(Math.round(t[0].x),Math.round(t[0].z),51)*65535);for(let n=0;n<3;n++)i.push(ro(t,n,e+n))}},update(e,t){for(let e of r)e.count=0;for(let n of i){if(t.x<n.x0-V||t.x>n.x1+V||t.z<n.z0-V||t.z>n.z1+V)continue;let{id:r,seed:i,distances:o}=n,s=o[o.length-1],c=(r===0?72:62)+a(i-r,7)*24,l=e*(29-r*3.2);for(let e=Math.floor(-l/c);e*c+l<s;e++){let o=e*c+l+c*(.2+.6*a(e,i,5));if(o<11.1||o>s-4.9||(io(n,o,u),u.distanceToSquared(t)>V*V))continue;let d=a(e,i,6),m=a(e,i,7);d<(r===2?.52:r===1?.16:0)?(io(n,o+3.7,f),p(2,m<.8?0xf2f2ea:0xb74436,1),io(n,o-8.4,f),p(m<.14?4:3,ua[Math.floor(a(e,i,9)*ua.length)],-1)):(io(n,o+2,f),p(+(d>.76),la[Math.floor(m*la.length)],1))}}for(let e of r)if(e.count)for(let t of[e.instanceMatrix,e.instanceColor])t.clearUpdateRanges(),t.addUpdateRange(0,e.count*t.itemSize),t.needsUpdate=!0},dispose(){i.length=0,t.removeFromParent(),t.clear();for(let e of r)e.geometry.dispose(),e.dispose();n.dispose()}}}(i),c=new ii,u=l(new N,i,`arteries`),f=new O;f.name=`arteries`,n.add(f),f.add(s.group);let p=new Map,m=new Map,h=new Map,g=new AbortController,_={},v=fetch(new URL(`./data/hsr/ultra/ways.json`,document.baseURI),{signal:g.signal}).then(async e=>{if(!e.ok)throw Error(`Missing motorway centre lines`);return await e.json()}).then(e=>{_.distance=function(e){let t=new Map,n=(e,t)=>e*1e5+t,r=e=>Math.floor(e/80);for(let i of e)for(let e=2;e<i.length;e+=2){let a=i[e-2],o=i[e-1],s=i[e],c=i[e+1],l=s-a,u=c-o,d=l*l+u*u;if(!d)continue;let f={x:a,z:o,dx:l,dz:u,norm:d};for(let e=r(Math.min(a,s)-80);e<=r(Math.max(a,s)+80);e++)for(let i=r(Math.min(o,c)-80);i<=r(Math.max(o,c)+80);i++){let r=n(e,i),a=t.get(r);a||t.set(r,a=[]),a.push(f)}}return(e,i)=>{let a=t.get(n(r(e),r(i)));if(!a)return 1/0;let o=1/0;for(let t of a){let n=e-t.x,r=i-t.z,a=Math.max(0,Math.min(1,(t.dx*n+t.dz*r)/t.norm));o=Math.min(o,(n-a*t.dx)**2+(r-a*t.dz)**2)}return Math.sqrt(o)}}(e);for(let t of e){let e=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=0;a<t.length;a+=2)e=Math.min(e,t[a]),r=Math.max(r,t[a]),n=Math.min(n,t[a+1]),i=Math.max(i,t[a+1]);y.push({x0:e,x1:r,z0:n,z1:i,xy:t})}}).catch(e=>{g.signal.aborted||console.warn(e)}),y=[];function b(e){for(let t of e)t.group&&c.drop(t.group)}function x(e,t,n,r){let i=Math.hypot(t.x-e.x,t.z-e.z);i>n+120&&e.group&&(c.drop(e.group),e.group=void 0),i>n?e.pending=void 0:e.group||performance.now()>=r||(e.pending??=c.build(e.x,e.z,u,function*(t){for(let n of e.roads){if(n.near=i<640,n.kind===`freeway`)for(let e=1;e<n.points.length;e++){let r=n.points[e-1],i=n.points[e];t.beam(r.x,r.y-2.47,r.z,i.x,i.y-2.47,i.z,n.width+1.2,4.5,7631188)}oa(t,n),yield}}),e.group=ri(e.pending,r),e.group&&(e.pending=void 0,e.group.children.length&&f.add(e.group)))}function S(e,n){let i=!1;for(let[t,a]of y.entries()){let o=Math.hypot(Math.max(0,a.x0-e.x,e.x-a.x1),Math.max(0,a.z0-e.z,e.z-a.z1)),s=h.get(t);if(s&&o>2350)b(s.cells),h.delete(t),i=!0;else{if(!s&&o<1950&&performance.now()<n){let e=so(a.xy,r,3.15),n=new Map;co(n,e,`freeway`,15),h.set(t,s={points:e,cells:[...n.values()]}),i=!0}if(s)for(let t of s.cells)x(t,e,1800,n)}}i&&s.set(Array.from(h.values(),e=>e.points));let a=t();for(let e of p.keys())a.includes(e)||p.delete(e);for(let[e,t]of m)a.includes(e)||(b(t),m.delete(e));for(let t of a){let r=t.soil.box,i=r&&Math.hypot(Math.max(0,r[0]-e.x,e.x-r[2]),Math.max(0,r[1]-e.z,e.z-r[3]))>1200,a=m.get(t);if(i)a&&(b(a),m.delete(t));else{if(!a&&performance.now()<n){let e=p.get(t);e||p.set(t,e=lo(t));do{let n=e.next();if(n.done){m.set(t,a=n.value),p.delete(t);break}}while(performance.now()<n)}if(a)for(let t of a)x(t,e,810,n)}}}function C(e){n.visible&&s.update(i.uTime.value,e)}return e.scene.userData.settleRoads=async e=>{await v,S(e,1/0),C(e)},{shoulder:_,traffic:C,update(e,t=performance.now()+1){n.visible&&S(e,t)},dispose(){delete e.scene.userData.settleRoads,p.clear(),g.abort(),s.dispose();for(let{cells:e}of h.values())b(e);for(let e of m.values())b(e);c.dispose(),u.dispose(),f.removeFromParent()}}}function H(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey,a=i.call(e);return e.onBeforeCompile=(t,i)=>{r.call(e,t,i),n(t)},e.customProgramCacheKey=()=>a+`-ultra-`+t,e.needsUpdate=!0,()=>{e.onBeforeCompile=r,e.customProgramCacheKey=i,e.needsUpdate=!0}}var es=[[8.4,5.4],[10.2,4.4],[9.4,4.5],[13,2.65],[8.7,4.2],[6.2,3.35],[5.2,3.25],[4.5,3.05],[13,1.65],[11.6,3.1],[11,4.6],[3.5,2.1],[1.5,1.1],[.82,.74]],ts=[[.22,.45,12,.19,0,.92,.99],[.31,.29,11,.37,1,1.08,1.16],[.35,.21,9,.2,1,1.23,1.15],[.21,.23,14,.58,2,.87,.96],[.27,.2,10,.24,1,1.06,1.04],[.13,.16,8,.39,0,1.17,1.2],[.2,.21,10,.32,0,.85,.94],[.16,.18,9,.16,1,1.12,1.13]],ns=[8,3,2,9,6,7],rs=8,is=16,as=new WeakMap;function os(e,t,n){let r=new ul(1280,2560,{generateMipmaps:!0,minFilter:E}),i=lt(new er({side:2,uniforms:{leaves:{value:n}},vertexShader:`
      attribute vec4 aLeaf;
      varying vec3 tint;
      varying vec2 at;
      void main() {
        at = uv;
        tint = aLeaf.rgb * 2. * (.82 + .18*normal.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D leaves;
      varying vec3 tint;
      varying vec2 at;
      void main() {
        vec4 leaf = texture2D(leaves,at);
        vec2 span = fwidth(at) * vec2(textureSize(leaves,0));
        float level = log2(max(1.,max(span.x,span.y)));
        if (leaf.a * (1. + .28*level) < .42) discard;
        gl_FragColor = vec4(leaf.rgb*tint,1.);
      }`}),`painted once into a picture`),a=new b,o=new ie(0,rs,is,0,.1,128);o.position.z=64;let s=t.map((e,t)=>{let[n,r]=es[Math.floor(t/3)],o=r,s=n,c=0,l=e.getAttribute(`position`);for(let e=0;e<l.count;e++)o=Math.max(o,Math.hypot(l.getX(e),l.getZ(e))),s=Math.max(s,l.getY(e)),c=Math.min(c,l.getY(e));let u=o*2.2,d=(s-c)*1.1,f=c-(s-c)*.05;for(let n=0;n<3;n++){let r=t*3+n,o=n*Math.PI/3,s=Math.cos(o),c=Math.sin(o),l=new g(e,i);l.matrixAutoUpdate=l.frustumCulled=!1,l.matrix.set(c/u,0,-s/u,r%rs+.5,0,1/d,0,Math.floor(r/rs)-f/d,s,0,c,0,0,0,0,1),a.add(l)}return new P(u,d,f)});as.set(r.texture,s);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),d=e.getClearColor(new F),f=e.getClearAlpha(),p=e.autoClear;try{e.autoClear=!0,e.setRenderTarget(r),e.setClearColor(0,0),e.render(a,o)}catch(e){throw r.dispose(),e}finally{e.setRenderTarget(c,l,u),e.setClearColor(d,f),e.autoClear=p,i.dispose()}return r}var ss=`varying vec2 vWood;
`,cs=`varying vec4 vTreeUV; varying vec3 vTreeTint;`;function ls(e,t,n){let r=as.get(t);if(!r)throw Error(`Missing forest atlas bounds`);let i=new N({map:t,side:2,alphaTest:.4});return l(i,e,`forest-card`,{lamps:.45,uniforms:{...n,uTreeSize:{value:r}},vertexHead:cs+`
      attribute vec4 aPlace;
      attribute vec4 aKind;
      uniform vec4 uSwap;
      uniform vec3 uTreeSize[42];
      vec2 treeUV(float id,float sector) {
        float cell = 3.*id + mod(sector,3.);
        vec2 origin = vec2(mod(cell,8.),floor(cell/8.));
        float side = mod(sector,6.) < 3. ? 1. : -1.;
        return (origin + vec2(.5+.5*position.x*side,position.y))/vec2(8.,16.);
      }`,vertex:{"#include <uv_vertex>":``,"#include <beginnormal_vertex>":`
        vec3 root = (modelMatrix * vec4(aPlace.xyz,1.)).xyz;
        vec3 shape = uTreeSize[int(aKind.x+.5)] * aPlace.w;
        vec3 eyeDir = normalize(cameraPosition-root-vec3(0.,.5*shape.y,0.));
        vec3 right = normalize(vec3(eyeDir.z,0.,-eyeDir.x)+vec3(.00001,0.,0.));
        vec3 up = normalize(mix(vec3(0.,1.,0.),cross(eyeDir,right),smoothstep(.35,.95,abs(eyeDir.y))));
        vec3 objectNormal = normalize(right*position.x*.85 + vec3(0.,.2+position.y,0.) + eyeDir*.54);`,"#include <begin_vertex>":`
        float sector = (atan(eyeDir.z,eyeDir.x)-aKind.y)*(.954929659);
        float first = floor(sector);
        vTreeUV = vec4(treeUV(aKind.x,first),treeUV(aKind.x,first+1.));
        vTreeTint = vec3(aKind.zw,smoothstep(.16,.84,fract(sector)));
        float gust = sin(uTime*.7+root.x*.021+root.z*.017)*.5+.5;
        vec3 sway = vec3(uWind.x,0.,uWind.z)*uWind.y*(.35+.65*gust)*.35*position.y;
        vWood = vec2(distance(root.xz,uSwap.xy),aKind.z);
        float farTree = step(46.,vWood.x)*step(vWood.x,1420.);
        vec3 transformed = aPlace.xyz + farTree*(right*(position.x*.5*shape.x)+up*(position.y*shape.y+shape.z)+sway);`},fragmentHead:cs,fragment:{"#include <map_fragment>":`
        vec2 span = fwidth(vTreeUV.xy)*vec2(textureSize(map,0));
        float lod = clamp(log2(max(max(span.x,span.y),1.)),0.,3.);
        vec4 foliage = mix(textureLod(map,vTreeUV.xy,lod),textureLod(map,vTreeUV.zw,lod),vTreeTint.z);
        // Filtering includes clear texels. Divide out coverage before lighting.
        vec3 tint = vec3(vTreeTint.y)*.46*(1.-.25*uWet);
        diffuseColor = vec4(foliage.rgb*tint/max(foliage.a,.01),foliage.a*(1.+lod*.22));`,"#include <normal_fragment_begin>":`float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`}})}function U(e){let t=e.layers.info;return tr((t.from+t.to)/2)}function us(e,t,n,r,i){let o=Math.round(t*10),s=Math.round(n*10),c=Math.floor(a(o,s,715)*3);if(r===8)return 24+c;if(r===9)return 33+c;if(r===6)return 36+c;if(r===7)return 39+c;if(r===3)return 27+c;let l=a(o,s,716);if((r===2||l<.045)&&e.map.around(t,n,6)&2)return 30+c;let u=U(e),d=e.layers.terrain.coverAt(t,n),f=u===`tainan`||u===`kaohsiung`,p=a(Math.floor(t/47),Math.floor(n/47),717);return(d===`forest`||d===`shrub`?p<.21&&l<.79?2:l<(u===`hills`||u===`bagua`||u===`linkou`?.56:.27)?4:l<.66?1:l<.84?5:f?7:0:d===`farmland`?l<(f||u===`orchards`||u===`plain`?.74:.37)?p<(f?.63:.34)?6:7:l<.86?2:l<.93?3:5:d===`urban`||d===`park`?l<.36?0:l<.66?1:l<.84?2:f?6:5:l<.32?3:l<.53?5:l<.72?4:l<.88?2:1)*3+c}var ds=63;function ec(e,t,n,r){let i=e.box;return i&&(t<i[0]||n<i[1]||t>=i[2]||n>=i[3])?!1:!(e.map.around(t,n,r)&ds)&&e.roads.clearance(t,n)>r&&!e.covers(t,n)&&!e.raised(t,n)&&!e.inStand?.(t,n)&&e.land(t,n)>.25}function tc(e,t,n,r){let{terrain:i}=e.layers,o=i.coverAt(t,n),s=Math.round(t*10),c=Math.round(n*10),l=a(s,c,721);if(o===`farmland`){if(e.layers.info.placeholder||l>(U(e)===`basin`?.15:.035))return;let u=Number(i.coverAt(t+7,n)===o)-Number(i.coverAt(t-7,n)===o),d=Number(i.coverAt(t,n+7)===o)-Number(i.coverAt(t,n-7)===o),f=Math.hypot(u,d);if(!f)return;for(let l of[-2,-1,1,2]){let p=t-2.7*l*d/f,m=n+2.7*l*u/f;i.coverAt(p,m)===o&&ec(e,p,m,1.6)&&r(p,m,8,.76+a(s+l,c,722)*.42)}return}if(o!==`forest`&&o!==`shrub`&&o!==`grass`)return;let u=a(s,c,723)*2*Math.PI;if(U(e)===`hills`&&o!==`grass`){let d=3.3+2.4*a(s,c,751),f=t+d*Math.cos(u),p=n+d*Math.sin(u);i.coverAt(f,p)===o&&l<.47&&Math.abs(e.land(t,n)-e.land(f,p))>.12*d&&ec(e,f,p,1.25)&&r(f,p,a(s,c,752)<.63?4:5,.48+.29*a(s,c,753))}let d=i.coverAt(t+9*Math.cos(u),n+9*Math.sin(u))===o?+(l<.58):l<.44?2:1;for(let o=0;o<d;o++){let l=1.7+a(s,c+o,724)*2.9,d=u+o*.93,f=t+Math.cos(d)*l,p=n+Math.sin(d)*l,m=i.coverAt(f,p);(m===`forest`||m===`shrub`||m===`grass`||m===`barren`)&&ec(e,f,p,.85)&&r(f,p,a(s+o,c,725)<.53?12:13,.62+.72*a(s,c+o,726))}}function nc(e,t,n){let r=e.layers;if(!r.info.placeholder)return;let i=U(e),o=i===`basin`?.29:i===`orchards`||i===`tainan`?.09:0;if(!o)return;let s=r.fields;for(let c=0;c<s.length;c++){let l=s.start[c],u=s.x[l],d=s.z[l];if(u<t.x-160||u>=t.x+t.wide+160||d<t.z-160||d>=t.z+t.wide+160)continue;let f=s.classes[s.cls[c]];if(f===`nethouse`||i!==`basin`&&f!==`orchard`&&f!==`bare`||a(Math.round(u),Math.round(d),791)>o)continue;let p=[];rn(r,c,(e,t,n,r,i)=>p.push({x:e,z:t,c:n,s:r,length:i})),p.sort((e,t)=>t.length-e.length||e.x-t.x||e.z-t.z);let m=p[2];if(!(!m||m.length<14))for(let r=0;r<12;r++){let i=3+2.7*r;if(i>m.length-3)break;let o=m.x+i*m.c-.38*m.s,s=m.z+i*m.s+.38*m.c;o<t.x||o>=t.x+t.wide||s<t.z||s>=t.z+t.wide||ec(e,o,s,1.4)&&n(o,s,8,.91+.21*a(Math.round(u),r,792))}}}function rc(e,t,n){if(U(e)!==`plain`)return;let{roads:r}=e.roads;for(let i=0;i<r.length;i++){if(r.names[r.name[i]]!==`嘉朴公路`||(r.flags[i]&7)!=4||r.width[i]!==8)continue;let o=(r,i,a,o)=>{r<t.x||i<t.z||r>=t.x+t.wide||i>=t.z+t.wide||e.map.around(r,i,.8)&54||e.covers(r,i)||e.raised(r,i)||e.roads.clearance(r,i)<.65||n(r,i,a,o)};e.roads.beside(i,9.5,(e,t,n,r,i,s)=>{let c=a(Math.round(e),Math.round(t),760);r>0&&o(e-6*n,t-6*r,9,.74+.16*c);let l=i+1.8;o(e+l*n,t+l*r,s%19<9.5?2:1,.44+c*.2)})}}var ic=()=>{let e=new Date(Date.now()+288e5).getUTCMonth()+1;return e<3||e===12},ac=66,oc=(e,t)=>function(e,t,n){if(e>=8){let n=ee(ns[e-8],t),r=[1,1.08,.85][t],i=[1,.79,.95][t];return e===13?n.scale(.52*r,.31*i,.52*r):n.scale(r,i,r)}let[r,i]=es[e],[o,s,c,l,u,d,f]=ts[e],p=n&&(e===2||e===5),m=r*[1,.77,.93][t],h=i*[.92,.97,.74][t],g=0,_=()=>a(g++,e+41,t+73),v=[],y=[],b=[],x=[],S=[];function C(e,t,n,r,i,a){let o=i?5:u;v.push(e.x,e.y,e.z),y.push(t.x,t.y,t.z),b.push((o%4+.012+.976*n)/4,(+(o<4)+.012+.976*r)/2),i?x.push(a,a*.96,a*.92,Math.max(0,e.y/m)*.16):x.push(d*a,f*a,.76*a,.35+.48*e.y/m)}function w(e,t,n,r){S.push(e,t,n,e,n,r)}function T(e,t,n,r,i=3){let a=t.clone().sub(e).normalize(),o=new P(-a.z,0,a.x);o.lengthSq()<1e-4&&o.set(1,0,0),o.normalize();let s=new P().crossVectors(a,o);for(let a=0;a<=i;a++){let c=a*2*Math.PI/i,l=o.clone().multiplyScalar(Math.cos(c)).addScaledVector(s,Math.sin(c)),u=v.length/3;C(e.clone().addScaledVector(l,n),l,a/i,0,!0,.88),C(t.clone().addScaledVector(l,r),l,a/i,1,!0,1.02),a&&w(u-2,u,u+1,u-1)}}function E(t,n,r){for(let i=0;i<r;i++){let r=i*2.4+_(),a=n*Math.sqrt(_())*.72,o=t.clone().add(new P(Math.cos(r)*a,(_()-.5)*n,Math.sin(r)*a)),s=n*(.58+_()*.44),c=_()*6.28,l=new P(Math.cos(c),_()-.5,Math.sin(c)).multiplyScalar(s),u=new P(-Math.sin(c)*.5,e===3?1.7:.88,Math.cos(c)*.5).multiplyScalar(s),d=v.length/3,f=(.62+.43*o.y/m)*(.79+.37*_());for(let[e,n]of[[0,0],[1,0],[1,1],[0,1]]){let r=o.clone().addScaledVector(l,e*2-1).addScaledVector(u,n*2-1),i=r.clone().sub(t).addScaledVector(o,.27);i.y-=t.y*.19,C(r,i.normalize(),e,n,!1,f)}w(d,d+1,d+2,d+3)}}let D=e===4?.27:(t-1)*.13,O=new P(0,-.25,0),k=new P(D*h*.4,m*o,.05*h),Q=new P(D*h,.86*m,-.07*h);T(O,k,s*1.26,s*.84,8),T(k,Q,s*.87,s*.14,6);let j=h*(e===2?.25:e===3?.35:.32);for(let n=0;n<c;n++){g=n*1024;let r=n/c,i=n*2.4+t+.51*_(),a=h*(.49+.21*_())*(e===3?1-.83*r:1-r*r*.61),o=k.clone().lerp(Q,r*(e===3?1:.72)),u=new P(h*D+Math.cos(i)*a,m*(.86-l*(1-r)+.11*(_()-.5)),Math.sin(i)*a),d=o.clone().lerp(u,.55);if(d.x+=h*.11*(_()-.5),d.y-=.045*m,T(o,d,s*.41,s*.22,4),T(d,u,s*.23,s*.1,4),!e&&n<7){let e=d.clone();e.y=n%3?.64+_()*1.15:-.25,T(d,e,.045,n%3?.012:.055)}for(let t=-1;t<=1;t++){g=n*1024+(t+2)*200;let r=i+t*1.12,a=h*(.1+.12*_()),o=u.clone().add(new P(Math.cos(r)*a,m*(_()*.13-.04),Math.sin(r)*a));if(T(u,o,s*.105,.012),p)for(let e of[-1,1]){let t=new P(Math.cos(r+e)*.32,.25+.57*_(),Math.sin(r+e)*.32);T(o,o.clone().add(t),.013,.004)}else E(o,j*(.78+.36*_()),e===6?12:8)}}let R=new st;return R.setAttribute(`position`,new ct(new Float32Array(v),3)),R.setAttribute(`normal`,new ct(Int8Array.from(y,e=>e*127),3,!0)),R.setAttribute(`aLeaf`,new ct(Uint8Array.from(x,e=>Math.min(255,e*127)),4,!0)),R.setAttribute(`uv`,new ct(new Float32Array(b),2)),R.setIndex(S),R}(Math.floor(e/3),e%3,t);function sc({renderer:e,world:t,camera:n},r,i){let o=i?.distance,s=t.scene.getObjectByName(`plants`),c=s?.userData.groves;if(!s||!c||!t.sky)return;let l=new O;l.name=`woodland`;let u=or(),f=t.sky.air,p=ic(),m=Array.from({length:42},(e,t)=>oc(t,p)),h=os(e,m,r),_=e=>{let t=e.customProgramCacheKey()===`world-leaf`;return H(e,`woodland`,e=>function(e,t){if(t){let t=`keep = step( distance( home.xz, uSwap.xy ), uSwap.z );`;if(!e.vertexShader.includes(t))throw Error(`HSR tree shader changed`);e.vertexShader=e.vertexShader.replace(t,`
      vWood = vec2(distance(home.xz,uSwap.xy),dyed.x);
      dyed = vec3(dyed.y);
      keep = step(vWood.x,uSwap.z);`)}e.vertexShader=ss+e.vertexShader,e.fragmentShader=ss+e.fragmentShader.replace(`#include <alphatest_fragment>`,`#include <alphatest_fragment>
  {
    float noise = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
    float blend = smoothstep(46.,66.,vWood.x);
    ${t?`if (noise < blend) discard;`:`if (noise >= blend || noise < smoothstep(1230.,1420.,vWood.x)) discard;`}
    vec3 c=diffuseColor.rgb;
    float green=smoothstep(.01,.21,(c.g-c.r)/max(c.g,.0001));
    float lightness=dot(c,vec3(.2126,.7152,.0722));
    // Photos 97, 103 and 105 [估]. The lit canopy varies from deep green to
    // yellow-green. Reserve the neutral brown slot for exposed branches.
    vec3 hue=vWood.y<.5 ? vec3(.18,.30,.105) :
      vWood.y<1.5 ? vec3(.32,.45,.135) :
      vWood.y<2.5 ? vec3(.60,.64,.20) : vec3(.47,.57,.16);
    vec3 tint=mix(vec3(lightness),c,.16)*hue;
    if (abs(vWood.y-3.)<.5) diffuseColor.rgb=vec3(.66,.51,.42)*lightness;
    else diffuseColor.rgb=mix(c,tint,green);
  }`)}(e,t)),e},y=_(ls(f,h.texture,u)),b=_(ar(f,r,u)),x=m.map(e=>{let t=new w(e,b,384);return t.instanceColor=new $(new Float32Array(1152),3),t.count=0,t.receiveShadow=t.castShadow=!0,t.frustumCulled=!1,t.name=`woodland-near`,l.add(t),t});e.compile(x[0],n,t.scene);let S=new Map,C=new Map;function T(e){S.has(e)||S.set(e,e.layers.mask),e.layers.disableAll()}for(let e of s.children)e.name===`plants-near`&&T(e);s.add(l);let E=new P(1/0,0,1/0),D=new d,k=new Map;function Q({child:e}){k.delete(e);let t=C.get(e);t&&(t.cards.removeFromParent(),t.cards.geometry.dispose(),e.layers.mask=S.get(e),S.delete(e),C.delete(e),E.x=1/0)}function*j(e,{soil:t}){let n=e.mesh,r=t.layers.info.placeholder,i=[],s=[],c=function(){let e=0,t=new Set;return(n,r,i)=>{if(n>=36)return n;++e;let a=Math.floor(n/3);if(a!==2&&a!==5)return n;let o=Math.floor(r/18),s=Math.floor(i/18),c=o*65536+s;return e>=10&&(r-18*o-9)**2+(i-18*s-9)**2<36&&!t.has(c)?(t.add(c),e=0,n):(a===2?12:21)+n%3}}();function u(t,n,r,l,u){let d=Math.round(t*10),f=Math.round(r*10),m=o?.(t,r)??1/0;if(m<10)return;m<22&&u<36&&(u=36+u%3,l=.85),u=c(u,t,r);let h=a(d,f,43)*Math.PI*2,g=function(e,t){let n=e/45,r=t/45,i=Math.floor(n),o=Math.floor(r),s=n-i,c=r-o,l=e=>a(i,e,7411)*(1-s)+a(i+1,e,7411)*s,u=l(o)*(1-c)+l(o+1)*c;return u*u*(3-2*u)}(t,r),_=a(d,f,73);i.push(t-e.x,n,r-e.z,l*(.68+.55*_)),s.push(u,h,function(e,t,n){let r=Math.floor(e/3);return t&&(r===2||r===5)?3:t&&(r===4||r===1||r>=12)&&n>.73?2:r===3||r===6||r===8||n<.34?0:n<.64?1:4}(u,p,.88*g+.12*a(d,f,4)),.66+.53*g+.16*a(d,f,3))}let d=0;for(let n of e.squares){let e=n.data;if(e)for(let n=0;n<e.length;n+=8){let i=e[n],o=e[n+1],s=e[n+2],c=e[n+4];if(++d===16&&(d=0,yield),c===30||r&&c%10==8)continue;let l=us(t,i,s,c%10,p),f=e[n+3];if(c%10==0&&f<.5&&t.layers.terrain.coverAt(i,s)===`farmland`){let e=a(Math.floor(i/80),Math.floor(s/80),932)<.56?6:7;u(i,o,s,.49+.94*f,e*3+l%3)}else u(i,o,s,f,l),l<36&&(l<24||l>=27)&&tc(t,i,s,(e,n,r,i)=>{let o=Math.floor(3*a(Math.round(e*10),Math.round(n*10),44));u(e,t.land(e,n)-.06,n,i,3*r+o)})}}for(let n of[nc,rc])yield,n(t,e,(e,n,r,i)=>{let o=Math.floor(3*a(Math.round(e*10),Math.round(n*10),44));u(e,t.land(e,n)-.06,n,i,3*r+o)});yield;let f=new Float32Array(i),m=new Float32Array(s),h=new en;for(let e of[`position`,`normal`,`uv`])h.setAttribute(e,n.geometry.getAttribute(e));h.setIndex(n.geometry.index),h.setAttribute(`aPlace`,new $(f,4)),h.setAttribute(`aKind`,new $(m,4)),h.instanceCount=f.length/4,h.boundingSphere=n.geometry.boundingSphere?.clone()??new v,h.boundingSphere.radius+=26;let _=new g(h,y);_.name=`woodland-cards`,_.position.copy(n.position),_.receiveShadow=!0,l.add(_),T(n),C.set(n,{owner:e,cards:_,places:f,kinds:m}),E.x=1/0}function R(t,n){if(o!==i?.distance){o=i?.distance,k.clear();for(let e of C.keys())Q({child:e})}if(p!==ic()){p=!p,k.clear();for(let e of C.keys())Q({child:e});for(let e=0;e<m.length;e++)m[e].dispose(),x[e].geometry=m[e]=oc(e,p);h.dispose(),h=os(e,m,r),y.dispose(),y=_(ls(f,h.texture,u))}for(let e of c())for(let t of e.blocks){if(!t.mesh||t.mesh.name!==`plants-far`)continue;let r=C.get(t.mesh);if(r)r.cards.visible=t.d<1450;else if(t.d<1520&&performance.now()<n){let r=k.get(t.mesh);r||k.set(t.mesh,r=j(t,e));do if(r.next().done){k.delete(t.mesh);break}while(performance.now()<n)}}if(u.uSwap.value.set(t.x,t.z,ac,0),!(Math.hypot(t.x-E.x,t.z-E.z)<3)){E.copy(t);for(let e of x)e.count=0;for(let{owner:e,places:n,kinds:r}of C.values())if(!(e.d>96))for(let i=0;i<n.length;i+=4){let a=e.x+n[i],o=e.z+n[i+2];if((a-t.x)**2+(o-t.z)**2>4761)continue;let s=x[r[i]];if(s.count>=s.instanceMatrix.count)continue;let c=n[i+3],l=r[i+1],u=Math.cos(l)*c,d=Math.sin(l)*c;D.set(u,0,-d,a,0,c,0,n[i+1],d,0,u,o,0,0,0,1),s.setMatrixAt(s.count,D),s.instanceColor.setXYZ(s.count++,r[i+2],r[i+3],1.02)}for(let e of x)if(e.visible=e.count>0,e.visible)for(let t of[e.instanceMatrix,e.instanceColor])t.clearUpdateRanges(),t.addUpdateRange(0,e.count*t.itemSize),t.needsUpdate=!0}}return s.addEventListener(`childremoved`,Q),t.scene.userData.settleWoods=e=>R(e,1/0),{update(e,t=performance.now()+2){s.visible&&R(e,t)},dispose(){delete t.scene.userData.settleWoods,s.removeEventListener(`childremoved`,Q),k.clear();for(let e of C.keys())Q({child:e});for(let[e,t]of S)e.layers.mask=t;l.removeFromParent();for(let e of x)e.geometry.dispose(),e.dispose();b.dispose(),y.dispose(),h.dispose()}}}function cc(e,t,n,r,i){let a=new Map,o=new Map;function s(t){let o=a.get(t);return o||(o=l(new N,e,n,{uniforms:{uFraction:{value:t/12}},fragmentHead:`uniform float uFraction;`,fragment:{"#include <color_fragment>":`#include <color_fragment>
        float sampleAt=fract(dot(floor(gl_FragCoord.xy),vec2(.754878,.569843)));
        if (sampleAt<smoothstep(${r}.0,${i}.0,distance(vWorld.xz,cameraPosition.xz))) discard;
        float mask=fract(sampleAt*17.721);
        if (uFraction>=0. ? mask>=uFraction : mask<1.+uFraction) discard;`}}),a.set(t,o),o)}function c(e,t){let n=s(t);for(let t of e.children)t instanceof w&&(t.material=n)}function u(e){let n=o.get(e);n&&(t.drop(n.old),c(e,12),o.delete(e))}return{material:s(12),replace(n,r,i){n&&(u(n),i||!n.children.length&&!r.children.length?t.drop(n):(o.set(r,{old:n,time:e.uTime.value}),c(r,1),c(n,-11)))},update(t){for(let[n,r]of o){let i=e.uTime.value-r.time,a=1+Math.floor(i*12/.35);t||a>=12||i<0?u(n):(c(n,a),c(r.old,a-12))}},drop(e){u(e),t.drop(e)},dispose(){for(let e of o.keys())u(e);for(let e of a.values())e.dispose();a.clear()}}}var lc=[[.24,.34,.43,.49],[.63,.84,.91,.93],[.21,.65,.92,.95],[.05,.19,.89,.94],[.02,.05,.57,.93],[.04,.07,.18,.69],[.25,.39,.47,.57],[.33,.75,.87,.89],[.07,.23,.94,.96],[.02,.05,.65,.95],[.02,.05,.22,.81],[.04,.08,.15,.34]],uc=`
uniform float uFarmMonth;
vec4 riceMonth() {
  const vec4 months[12] = vec4[12](${lc.map(e=>`vec4(`+e.join(`,`)+`)`).join(`,
`)});
  return months[clamp(int(uFarmMonth) - 1, 0, 11)];
}
float bedStripe(float crossRow, float spacing, float fill, float texel) {
  float width = max(.001,texel/spacing);
  float offset = abs(fract(crossRow/spacing)-.5) - .5*fill;
  return mix(clamp(.5-offset/width,0.,1.),fill,smoothstep(.4,1.,width));
}
`,dc=`
  if (kind == 40.) {
    vec4 crop = riceMonth();
    stage = dice < crop.x ? .06 : dice < crop.y ? .21 :
            dice < crop.z ? .53 : dice < crop.w ? .79 : .95;
  }
  bool vegetable = kind == 45.;
  bool furrow = (kind == 49. && dice < .6) || (kind >= 41. && kind <= 45. && green < .25);
  if (vegetable || furrow || kind == 49.) {
    float bed = bedStripe(u,1.5,.76,soft);
    float hollow = bedStripe(u+.18,1.5,.68,soft);
    vec3 dirt = soil * (.57+.36*wide+.18*other);
    if (vegetable && dice < .42) {
      c = mix(dirt*.48,soil*vec3(1.24,1.32,1.35),bed)*(.72+.28*hollow);
    } else if (vegetable && dice < .63) {
      vec3 film = dice < .54 ? vec3(.034,.036,.03) : vec3(.35,.34,.31);
      c = mix(dirt,film*(.66+.45*hollow+.21*fine),bed);
    } else if (furrow || (vegetable && green < .31)) {
      c = dirt * (.42+.51*bed+.45*hollow);
    } else if (vegetable) {
      c = mix(dirt*.64,vec3(.055,.15,.026)*(.68+.64*dots),bed);
    } else {
      c = dirt * (.48+.28*other+.27*bedStripe(u,.62,.52,soft));
    }
    return vec4(sqrt(c),1.);
  }
`,el=`
  if (kind == 40. && stage < .3) {
    float ridges = bedStripe(u, .3, .44, soft);
    float tracks = bedStripe(u, 3.6, .065, soft);
    float cover = stage < .12 ? .07 : .58;
    c = mix(soil*.38, vec3(.066,.152,.025), cover*ridges);
    wet = (.82 + .15*other - cover*ridges) * (1.-.6*tracks)
        * (.89+.11*small) * smoothstep(.04,.42,edge);
  }
`,tl=`
{
  float vacant = (1.-smoothstep(.01,.85,paint.a))*(1.-waterShare);
  float flatLand = smoothstep(.992,.999,vLand.y);
  float localFarm = (1.-outside) * flatLand * smoothstep(.26,.65,a.b+.49*a.r)
                  * (1.-smoothstep(.15,.46,a.a)) * (1.-smoothstep(680.,1010.,reach));
  float farmland = max(outside*smoothstep(.35,.71,a.b), localFarm) * vacant;
  if (farmland > .001 && vDeep < 99.) {
    vec2 q = mat2(.99,.139,-.139,.99) * at / vec2(105.,38.);
    q.y += .41 * floor(q.x);
    bool closeFarm = localFarm > .01;
    vec2 blockId = floor(at/160.);
    bool swapAxes = mod(blockId.x + blockId.y,2.) > .5;
    if (closeFarm) q = (swapAxes ? at.yx : at) / vec2(40.,20.);
    vec2 id = floor(q);
    vec2 lot = closeFarm ? id : floor(id / vec2(1.,2.+step(.5,fract(id.x*.37))));
    vec4 district = textureLod(uNoise,(lot*vec2(3.,7.)+.5)/256.,0.);
    const vec4 months[12] = vec4[12](${lc.map(e=>`vec4(`+e.join(`,`)+`)`).join(`,
`)});
    vec4 cycle = months[clamp(int(uFarmMonth)-1,0,11)];
    float dice = fract(district.a + .17*id.y);
    vec3 field = dice < cycle.x ? vec3(.085,.072,.052) : dice < cycle.y ? vec3(.063,.108,.04)
        : dice < cycle.z ? vec3(.042,.091,.015) : dice < cycle.w ? vec3(.27,.219,.062) : vec3(.129,.099,.07);
    float water = dice < cycle.x ? .78 : dice < cycle.y ? .42 : 0.;
    if (closeFarm) {
      // Recessed brown soil between the rows, a darker toe at each bank.
      vec2 margin = (.5-abs(fract(q)-.5))*vec2(40.,20.);
      float edge = min(margin.x,margin.y);
      float pixel = max(length(dx),length(dy));
      float crossRow = swapAxes ? at.x : at.y;
      float pitch = mix(4.1,8.2,district.a);
      float ridges = cos(crossRow*pitch+.49*local.g) * (.08+.14*district.b)
                   * (1.-smoothstep(.08,1.35,pixel)) * (1.-water);
      float till = fract(district.b*7.+id.x*.38);
      if (till < .28) {
        field = mix(vec3(.061,.042,.026),vec3(.19,.143,.095),till*3.57);
        water = 0.;
      } else if (till > .76) {
        field = vec3(.044,.10,.024)*(.85+.6*district.r);
        water = 0.;
      }
      field *= (1.+ridges)*(.58+.39*local.b+.28*local.g+.19*local.a);
      float bank = 1.-smoothstep(.21,.74+min(.8,pixel*.4),edge);
      field = mix(field,vec3(.225,.193,.132)*(.61+.65*local.r),bank);
      water *= 1.-bank;
    }
    diffuseColor.rgb = mix(diffuseColor.rgb,field*(.72+.54*district.g),farmland);
    puddle = mix(puddle,water,farmland);
  }
  // Paved aprons remain continuous where the land cover is built up.
  float apron = vacant * flatLand * smoothstep(.24,.72,a.a) * (1.-smoothstep(290.,600.,reach));
  diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.188,.177,.158)*(.82+.23*local.b+.15*local.g),apron*.94);
}
`;function nl(e,t,n,r){let i=e.fields,o=i.start[n],s=i.classes[i.cls[n]],c=a(Math.round(i.x[o]*2),Math.round(i.z[o]*2),77);return{piece:e,i:n,seed:c,crop:s,height:t.land,stage:function(e,t,n,r){if(e===`rice`){let[e,t,i,a]=lc[r-1];return n<e?`water`:n<t?`shoots`:n<i?`green`:n<a?`gold`:`earth`}return e===`vegetable`?n<.42?`frame`:n<.63?`cover`:t<.31?`furrow`:`green`:e===`nethouse`?`net`:e===`bare`?n<.6?`furrow`:`earth`:e===`orchard`||e===`grass`?`green`:t<.25?`furrow`:`green`}(s,i.green[n],c,r),clear:(e,n)=>!(t.map.at(e,n)&55)&&!t.covers(e,n)&&!t.raised(e,n)&&t.roads.clearance(e,n)>.45,spans:(t,r)=>function(e,t,n,r){let i=e.fields,a=i.start[t],o=i.count[t],s=i.rows[t];if(o<3||!(n>0))return;let c=Math.cos(s),l=Math.sin(s),u=[],d=[],f=[],p=1/0,m=-1/0;for(let e=a;e<a+o;e++){let t=i.x[e],n=i.z[e],r=n*c-t*l;u.push(t*c+n*l),d.push(r),p=Math.min(p,r),m=Math.max(m,r)}let h=Math.min(160,Math.floor((m-p-.8)/n));for(let e=0;e<h;e++){let t=(p+m)/2+n*(e-(h-1)/2);f.length=0;for(let e=0,n=o-1;e<o;n=e++)d[e]>t!=d[n]>t&&f.push(u[e]+(u[n]-u[e])*(t-d[e])/(d[n]-d[e]));f.sort((e,t)=>e-t);for(let e=1;e<f.length;e+=2){let n=(f[e-1]+f[e])/2,i=f[e]-f[e-1]-1.5;i>1&&r(c*n-l*t,l*n+c*t,s,i)}}}(e,n,t,r)}}function rl(e,t,n){let r=[];rn(t.piece,t.i,(e,t,n,i,a)=>{a>3&&r.push({x:e,z:t,c:n,s:i,length:a})}),r.sort((e,t)=>t.length-e.length||e.x-t.x||e.z-t.z);let i=t.stage===`water`||t.stage===`shoots`,a=t.seed>.45?0xc3bfb0:0xacac9f,o=t.seed<.34&&r[2]?.length>9;for(let s=0;s<Math.min(6,r.length);s++){let{x:c,z:l,c:u,s:d,length:f}=r[s],p=s===0&&f>=8&&(i||t.seed<.7),m=s===1&&o,h=p?.92:m?1.55:.38,g=Math.atan2(d,u),_=f-2*h,v=Math.min(n?4:s<2?2:1,Math.ceil(_/(n?10:30))),y=_/v,b=c-d*h+u*h,x=l+u*h+d*h,S=n&&p;for(let r=0;r<v;r++){let o=b+u*(r+.5)*y,s=x+d*(r+.5)*y,c=u*y/2,l=d*y/2;if(!t.clear(o,s)||!t.clear(o-c,s-l)||!t.clear(o+c,s+l))continue;let f=t.height(o-c,s-l),h=t.height(o+c,s+l),_=t.height(o,s),v=Math.min(f,h,_),C=Math.max(f,h,_);if(C-v>.52)continue;let w=(C+v)/2,T=(t,n,r,i,a=y,c=0)=>{let l=v-.16,f=w+r;e.box(o+u*c-d*t,(l+f)/2,s+d*c+u*t,a,f-l,n,g,i)};if(p){if(T(-.42,.19,.36,a),S){let e=(y-.7)/2;for(let t of[-1,1])T(.42,.19,.36,a,e,t*(e/2+.35))}else T(.42,.19,.36,a);if(T(0,.65,.16,i?5665139:6314573),S){let t=(t,n,r,i,a,c)=>e.box(o+u*t-d*n,w+i/2,s+d*t+u*n,r,i,a,g,c);for(let e of[-.39,.39])t(e,.56,.17,.68,1.43,a);t(0,.85,.62,.18,.98,4806738),t(0,.53,.66,.62,.1,7362374),t(0,.53,.083,1.04,.083,9339762),S=!1}}else if(m){if(T(0,2.36,.1,9798499),n)for(let e of[-.69,.69])T(e,.41,.124,0xbcb092)}else T(0,.58,.28,i?a:t.seed>.4?8482891:7696707)}}}function*il(e,t,n,r,i,a,o){let{info:s,terrain:c}=t;if(!s.placeholder)return;let l=Math.abs(Math.floor(r/160)+Math.floor(i/160))%2==1,u=(e,t)=>{if(e<s.x0||t<s.z0||e>=s.x1||t>=s.z1)return!1;let r=c.coverAt(e,t);if(r!==`farmland`&&r!==`grass`||n.map.around(e,t,2.1)||n.covers(e,t)||n.raised(e,t))return!1;for(let n of a)if(e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom)return!1;return!0};for(let t of[!0,!1]){let a=t?20:40,s=t!==l;for(let c=0;c<160;c+=a){yield;let a=t&&c%80==0,l=-1,d=(e,t=0)=>r+(s?e:c+t),f=(e,t=0)=>i+(s?c+t:e);for(let t=0;t<=160;t+=4){let r=t<160&&u(d(t+2),f(t+2));if(r&&l<0&&(l=t),l<0||r&&t-l<40)continue;let i=l+.06,s=t-.06;if(l=r?t:-1,s-i<6)continue;let p=n.land(d(i),f(i)),m=n.land(d(s),f(s)),h=n.land(d((i+s)/2),f((i+s)/2));if(Math.abs(p-m)>(s-i)*.065||Math.abs(h-(p+m)/2)>.25)continue;let g=(t,n,r,a)=>e.beam(d(i,t),p+r,f(i,t),d(s,t),m+r,f(s,t),n,.57,a);a&&o?(g(0,.72,-.17,5399398),g(.43,.18,.07,0xadaea0),g(-.43,.18,.07,0xadaea0)):g(0,a?.98:.78,a?.04:-.02,a?0x9c998a:c%60?7627327:6975549)}}}}function al(e,t,n){let r=e.piece.fields,i=r.start[e.i],a=i+r.count[e.i],o=!1;for(let e=i,s=a-1;e<a;s=e++){let i=r.z[e],a=r.z[s];i>n!=a>n&&t<r.x[e]+(r.x[s]-r.x[e])*(n-i)/(a-i)&&(o=!o)}return o}function ol(e,t,n){let{stage:r,seed:i}=t,a=t.crop===`vegetable`&&r===`cover`&&i<.54,o=r===`net`,s=r===`frame`,c=r===`cover`,l=r===`shoots`,u=l||r===`green`||r===`gold`;if(r===`water`||r===`earth`||o&&t.crop!==`nethouse`||u&&!n)return;let d=o?5.6:s?2.3:u?l?.32:.86:1.34,f=[];t.spans(d,(e,t,n,r)=>{r>(o?7:s?3:1.6)&&f.push({x:e,z:t,turn:n,length:r})});let p=o?n?8:4:s?n?10:4:u?t.crop===`cane`||t.crop===`corn`?25:15:n?36:15,m=Math.min(p,f.length);for(let p=0;p<m;p++){let{x:h,z:g,turn:_,length:v}=f[o?Math.floor((f.length-m)/2)+p:Math.floor((p+.5)*f.length/m)],y=Math.cos(_),b=Math.sin(_),x=v/2-(o?1:.35),S=(e,t=0)=>h+e*y-t*b,C=(e,t=0)=>g+e*b+t*y,w=(e,n=0)=>t.height(S(e,n),C(e,n));if(t.clear(h,g)&&t.clear(S(-x),C(-x))&&t.clear(S(x),C(x))){if(o){let r=d/2,a=w(0),o=a,s=!0;for(let e of[-r,r])for(let n of[-x,0,x]){t.clear(S(n,e),C(n,e))&&al(t,S(n,e),C(n,e))||(s=!1);let r=w(n,e);a=Math.min(a,r),o=Math.max(o,r)}if(!s||o-a>1.2)continue;let c=o+1.9,l=i>.64,u=t.piece.info;if(u&&tr((u.from+u.to)/2)===`basin`&&i<.31){let t=c+.4,i=n?Math.ceil(x*2/5):2;e.box(h,t,g,x*2,.08,r*2,_,4540230);for(let n of[-r,r])for(let r=0;r<=i;r++){let o=x*(2*r/i-1);e.box(S(o,n),(a+t)/2-.08,C(o,n),.11,t-a+.22,.11,_,8619908)}continue}for(let t of[-1,1]){let i=t*(r-.045);e.box(S(0,i),(a+c)/2-.12,C(0,i),x*2,c-a+.24,.09,_,l?0xa3aca5:5404528);let o=n?4:2,s=0,u=c+1.52;for(let t=1;t<=o;t++){let n=t/o*Math.PI/2,r=i*Math.sin(n),a=c+1.52*Math.cos(n);e.beam(S(0,s),u,C(0,s),S(0,r),a,C(0,r),x*2,.09,l?0xd2d7cd:t===1?0xa8c9bf:6791064),s=r,u=a}n&&e.box(S(t*x),(a+c)/2-.11,C(t*x),.07,c-a+.22,2*r-.14,_,5400930)}}if(s||a&&p%(n?3:2)==0){let t=n?Math.min(8,Math.ceil(v/5)):2,r=w(-x)+2.05,i=w(x)+2.05;e.beam(S(-x),r,C(-x),S(x),i,C(x),.065,.06,9668981);for(let n=0;n<=t;n++){let a=n/t,o=(2*a-1)*x,s=w(o)-.18,c=r+a*(i-r);c>s&&e.box(S(o),(s+c)/2,C(o),.085,c-s,.085,_,0xb2a78a)}if(s)continue}if(!o){if(u){if((t.crop===`cane`||t.crop===`corn`)&&t.piece.fields.green[t.i]>.3&&v>6){let n=(t.crop===`cane`?2.9:2.1)*(.45+.55*de(t.crop,t.piece.fields.green[t.i],i)),r=x-Math.min(1.25,x*.28),a=Math.min(8,Math.ceil(v/13)),o=p%3==0?3558694:4085293,s=e=>w(e)+n+.29+.04*Math.sin(e*.21+p+i);for(let t=0;t<a;t++){let n=r*(2*t/a-1),i=r*(2*(t+1)/a-1);e.beam(S(n),s(n)-.31,C(n),S(i),s(i)-.31,C(i),.45,.66,o)}}let n=l?.21:t.crop===`corn`?1.6:t.crop===`rice`?.76:.4,a=r===`gold`?0xbba359:l?7704647:6323257;for(let r of[-1,1])for(let o=0;o<3;o++){let s=r*(x-o*(l?.23:.38));if(Math.sign(s)!==r||!t.clear(S(s),C(s)))continue;let c=w(s)-.055,u=n*Math.sin(7*p+o+i)*.19;e.beam(S(s),c,C(s),S(s,u),c+n*(1.05+u),C(s,u),l?.07:.22,l?.07:.26,a)}}else{let r=n?Math.min(3,Math.ceil(v/22)):1,a=-x,o=w(a),s=c?i<.54?4674129:0xb2b9b3:p%3?9139544:8547664;for(let n=1;n<=r;n++){let i=x*(2*n/r-1),l=w(i);t.clear(S((a+i)/2),C((a+i)/2))&&e.beam(S(a),o-.04,C(a),S(i),l-.04,C(i),.89,c?.46:.37,s),a=i,o=l}}}}}}var W=160;function*sl({fields:e,info:t}){let n=new Map;function r(e,t){let r=e*1e4+t,i=n.get(r);return i||(i={x:(e+.5)*W,z:(t+.5)*W,ids:[],occupied:[],level:0},n.set(r,i)),i}if(t.placeholder)for(let e=Math.floor(t.x0/W);e*W<t.x1;e++)for(let n=Math.floor(t.z0/W);n*W<t.z1;n++)r(e,n);for(let n=0;n<e.length;n++){n%32==31&&(yield);let i=e.start[n],a=e.count[n];if(a<3)continue;let o=0,s=0,c=1/0,l=-1/0,u=1/0,d=-1/0;for(let t=i;t<i+a;t++){let n=e.x[t],r=e.z[t];o+=n,s+=r,c=Math.min(c,n-3),l=Math.max(l,n+3),u=Math.min(u,r-3),d=Math.max(d,r+3)}if(r(Math.floor(o/(W*a)),Math.floor(s/(W*a))).ids.push(n),t.placeholder){let e={left:c,right:l,top:u,bottom:d};for(let t=Math.floor(c/W);t*W<=l;t++)for(let n=Math.floor(u/W);n*W<=d;n++)r(t,n).occupied.push(e)}}return[...n.values()]}function cl({world:e}){let t=e.scene.getObjectByName(`crops`),n=t?.userData.tracts;if(!t||!n||!e.sky)return;let r=new ii,i=new O,a=cc(e.sky.air,r,`field-edges`,625,795);i.name=`parcel-edges`,t.add(i);let o=new Map,s=new Map,c=0,l=1/0,u=1/0,d=[];function f(e){for(let t of o.get(e))t.layer&&a.drop(t.layer);o.delete(e)}function p(t,p){a.update(p===1/0);let m=new Date(Date.now()+288e5).getUTCMonth()+1,h=n();if(!(p!==1/0&&c===m&&Math.abs(t.x-l)+Math.abs(t.z-u)<10&&h.length===d.length&&h.every((e,t)=>e===d[t]))){l=1/0;for(let e of s.keys())h.includes(e)||s.delete(e);for(let e of o.keys())m===c&&h.includes(e)||f(e);c&&m!==c&&e.scene.userData.groundPaint.invalidate(),c=m;for(let e of h){let{piece:n,soil:c}=e;if(!c)continue;let l=n.info;if(Math.hypot(Math.max(0,l.x0-t.x,t.x-l.x1),Math.max(0,l.z0-t.z,t.z-l.z1))>1250){s.delete(e),o.has(e)&&f(e);continue}let u=o.get(e);if(!u){if(performance.now()>=p)return;let t=s.get(e);if(t||s.set(e,t=sl(n)),!(u=ri(t,p)))return;s.delete(e),o.set(e,u)}for(let e of u){let o=(t.x-e.x)**2+(t.z-e.z)**2,s=o<315**2?2:+(o<930**2);if(e.pending&&e.pending.level!==s&&(e.pending=void 0),e.level===s)continue;if(performance.now()>=p)return;let l=e.layer;if(!s){l&&a.drop(l),e.level=0,e.layer=void 0;continue}e.pending||={level:s,job:r.build(e.x,e.z,a.material,function*(t){n.info.placeholder&&(yield*il(t,n,c,e.x-W/2,e.z-W/2,e.occupied,s===2));for(let r of e.ids){let e=nl(n,c,r,m);rl(t,e,s===2),ol(t,e,s===2),yield}})};let u=ri(e.pending.job,p);if(!u)return;e.pending=void 0,e.level=s,e.layer=u,e.layer.children.length&&i.add(e.layer),a.replace(l,e.layer,p===1/0)}}d.length=0;for(let e of h)d.push(e);l=t.x,u=t.z}}return e.scene.userData.settleFields=e=>p(e,1/0),{update(e,n=performance.now()+1){t.visible&&p(e,n)},dispose(){delete e.scene.userData.settleFields;for(let e of o.keys())f(e);i.removeFromParent(),s.clear(),r.dispose(),a.dispose()}}}async function ll(e,t){for(let n=0;;n++){t?.throwIfAborted();try{return await e()}catch(e){if(n>=3||t?.aborted)throw e;await new Promise((e,r)=>{let i=()=>{clearTimeout(a),r(t.reason)},a=setTimeout(()=>{t?.removeEventListener(`abort`,i),e()},500*2**n);t?.addEventListener(`abort`,i,{once:!0})})}}}var t=`
  varying vec4 vHouseFace; // UV, roof, end wall
  varying vec4 vHouseSize; // length, depth, height above ground, seed
`,dl={vertexHead:t,vertex:{"#include <uv_vertex>":`#include <uv_vertex>
    {
      float span = length(instanceMatrix[0].xz);
      float depth = length(instanceMatrix[2].xz);
      float height = instanceMatrix[1].y - (1. + min(5., .09 * span));
      float seed = fract(dot(instanceMatrix[3].xz, vec2(.03251,.06493)));
      vHouseFace = vec4(uv, abs(normal.y), abs(normal.x));
      vHouseSize = vec4(span, depth, height, seed);
    }`},fragmentHead:t+`
    // Fade unresolved repetitions to their area average, not solid wall.
    float houseBand(float phase, float fill, float footprint) {
      float edge = abs(fract(phase) - .5) - fill * .5;
      float coverage = clamp(.5 - edge / max(.001, footprint), 0., 1.);
      return mix(coverage, fill, smoothstep(.3, .9, footprint));
    }
  `,fragment:{"#include <color_fragment>":`#include <color_fragment>
    {
      float span = vHouseSize.x, depth = vHouseSize.y;
      float height = vHouseSize.z, seed = vHouseSize.w;
      float r = length(vWorld.xz-cameraPosition.xz);
      vec2 uvLocal = vHouseFace.xy;
      vec2 pixel = fwidth(uvLocal);
      float grain = fract(52.982*fract(dot(gl_FragCoord.xy, vec2(.06711,.00584))));
      if (grain < smoothstep(5700.,6000.,r)) discard;

      vec3 wall = diffuseColor.rgb;
      bool mill = (span > 38. && depth > 10. && height < 13.)
               || (span > 80. && depth > 20. && height < 32.)
               || (wall.r < .41 && wall.g > wall.r + .045);
      if (vHouseFace.z > .5) {
        vec2 size = vec2(span,depth);
        vec2 border = min(uvLocal, 1. - uvLocal) * size;
        float rim = min(border.x, border.y);
        float blur = max(.02, dot(pixel, size) * .5);
        if (mill) {
          float seams = houseBand(uvLocal.x * span, .07, pixel.x * span);
          wall *= vec3(.79,.89,.92) * (1. - .22 * seams);
          wall *= mix(.86, 1., smoothstep(.48,.51,uvLocal.y));
        } else {
          wall *= mix(vec3(.53,.55,.58), vec3(.78,.76,.71), seed);
          wall *= 1. + .45 * (1. - smoothstep(.24-blur,.24+blur,rim));
        }
      } else {
        bool endFace = vHouseFace.w > .5;
        bool narrow = !mill && depth < 9. && height < 18.;
        float width = endFace ? depth : span;
        float total = height + 1. + min(5., .09 * span);
        float above = height - total * (1. - uvLocal.y);
        float floors = max(1.,floor(height / (mill ? 5. : 3.3) + .5));
        float bays = max(1.,floor(width / (mill ? 5. : 3. + seed) + .5));
        vec2 repeats = vec2(bays, floors * total / max(height,1.));
        vec2 cell = vec2(uvLocal.x, above / total) * repeats;
        vec2 footprint = pixel * repeats;
        if (endFace == narrow) {
          float pane = houseBand(cell.x, mill ? .49 : .46 + .23 * seed, footprint.x)
                     * houseBand(cell.y - .045, mill ? .24 : .51, footprint.y);
          float joint = houseBand(cell.x + .5, mill ? .055 : .026, footprint.x);
          float slab = houseBand(cell.y + .5, .064, footprint.y);
          wall *= 1. - .24 * joint - .18 * slab;
          wall = mix(wall, vec3(.045,.068,.084) * (.82 + .7 * seed), pane);
        } else {
          wall *= .87 + .1 * seed;
        }
        wall *= mix(.63, 1., smoothstep(0., min(height,5.), above));
      }
      diffuseColor.rgb = wall * mix(1., .74, smoothstep(550.,4400.,r));
    }`}},eu=[8495e3,9282994,0xc3bdae,0xad7663,7967115],tu=[0xdad4c6,0xb8937d,0xaba89b,0xd5c2af,0xbccec4];function nu(e,t,n){let{cx:r,cz:i,hl:o,hw:s,foot:c,high:l,turn:u,floors:d,storey:f,kind:p}=t;if(![`house`,`farmhouse`,`apartment`,`shop`,`tower`].includes(p)||Math.min(o,s)<1)return;let m=p===`apartment`||p===`tower`||d>5,h=p===`farmhouse`,g=c+l,_=e=>a(t.seed,e,197),v=eu[Math.floor(_(0)*eu.length)],y=Math.cos(u),b=Math.sin(u),x=n?80:9,S=(t,n,a,o,s,c,l)=>{e.box(r+y*t-b*a,g+n,i+b*t+y*a,o,s,c,u,l),x--},C=m&&r>50400&&i<-17e4,w;if(C&&!t.pitched&&s>3.3&&o>5&&t.area>3.54*o*s){let e=d>=10,n=e?4.2:2.4,r=(_(38)-.5)*o*.48,i=o*(.65+.33*_(39)),a=s*.82;if(S(r,n*.5,0,i,n,a,t.tone),S(r,n+.1,0,i+.74,.2,a+.74,e?0xc9c5b8:v),e){for(let e of[-1,1])S(r,n*.56,e*a*.5,i*.8,n*.44,.13,4411479),S(r+e*i*.49,n+.94,0,.29,1.6,a*.8,0xada79d);S(r,n+1.8,0,i+.53,.25,a*.94,0xe0dbcd)}}if(t.court){let e=Math.cos(u+Math.PI/2-(t.south??Math.PI/2))>0?1:-1,r=e,i=-1;for(let n of t.edges){let t=n.nz*y-n.nx*b,a=n.street+Number(n.hidden<1);Math.abs(t)<.85||a<i||(a===i&&t*r<0?r=e:(i=a,r=Math.sign(t)))}let a=Math.min(o*.48,3.1),c=Math.min(1.9,s*.7);for(let e of[-1,1]){let t=e*(o-a/2);S(t,-.33,r*(s+c/2),a,.17,c+.3,9983041),S(t,-.47,r*(s+c),a,.12,.16,7030325);for(let e of[-1,1]){let i=t+e*(a/2-.16);S(i,-1.7,r*(s+c-.1),.18,2.6,.18,8472888),n&&S(i,-2.74,r*(s+c-.1),.29,.55,.29,0xb0a799)}}return}for(let e of t.edges)!e.front||e.long<2||e.hidden>.5||(!w||e.street>w.street||e.street===w.street&&e.long>w.long)&&(w=e);let T=t.style===0&&t.area>45&&a(t.i,21)<.62;if(!t.pitched&&!T&&!m&&o>4&&s>2&&t.area>3.76*o*s){let c=a(t.i,7,31)<.5?1:-1,l=o*.54*c,u=Math.min(o*.55,6),f=Math.min(s*.53,5);if(_(1)<(h?.38:.73)){let e=2.04+.21*_(2);if(S(l,e/2,0,u,e,f,0xbcb9ac),S(l,e+.08,0,u+.4,.16,f+.42,v),n){for(let t of[-1,1])S(l,e-.59,t*f/2,u*.65,.67,.07,4674135);for(let t=-3;t<=3;t++)S(l+t*u/7,e+.18,0,.05,.06,f+.33,0x9faaa8)}}else if(d<3&&(S(l,.44,0,1.34,.88,1.34,8947328),e.tank(r+l*y,g+1.66,i+l*b,.57,1.56,0xb6bec1),x--,n))for(let t of[1.02,1.65,2.31])e.tank(r+l*y,g+t,i+l*b,.59,.045,8752784),x--}for(let n of t.edges)x<=5||m||n.front||n.hidden>0||n.long<3||n.street>=2||w&&Math.abs(n.nx*w.nx+n.nz*w.nz)>.38||(e.box((n.ax+n.bx)/2+n.nx*.021,c+l/2,(n.az+n.bz)/2+n.nz*.021,n.long-.04,l,.07,Math.atan2(n.bz-n.az,n.bx-n.ax),t.tone),x--);if(!w)return;let E=w,D=Math.atan2(E.bz-E.az,E.bx-E.ax),O=(t,n,r,i,a,o,s)=>{e.box(E.bx+E.nz*t+E.nx*r,c+n,E.bz-E.nx*t+E.nz*r,i,a,o,D,s),x--},k=!h&&!m&&d>=2&&E.long>=8.5,Q=k?Math.min(6,Math.floor(E.long/4.2)):1,j=E.long/Q;for(let e=0;e<Q&&x>=2;e++){let t=(e+.5)*j,r=tu[Math.floor(_(10+e)*tu.length)],i=h||d===1?Math.min(2.5,f-.38):f-.48;O(t,i,.42,j-.12,.14,.91,h?v:r),k&&O(t-j/2+.12,(l+f)/2,.09,.21,l-f,.22,r),n&&x>=2&&(O(t,i-.12,.85,j-.12,.15,.09,v),k&&O(t,l+.4,.05,j-.08,.7+_(21+e)*.29,.15,r))}if(C&&n&&E.long>8){let e=Math.min(E.long*.28,4.8);for(let n of[-1,1]){let r=E.long*(.5+.32*n);O(r+n*e*.48,l*.5,.56,.19,l,1.18,t.tone);for(let n=1;n<d&&x>4;n++)O(r,f*n,.56,e,.19,1.23,0xb9b2a6),O(r,f*n+.55,1.08,e,1,.14,_(75)<.6?t.tone:6781568)}}if(m)for(let e=2;e<=d&&x>1;e+=n?1:Math.ceil(d/4))O(E.long/2,f*e-.07,.27,E.long-.22,.16,.58,0xd2cec2);if(!n)return;if(E.street>=2&&d>=2&&x>=3&&_(3)<.53){let e=f+1.65;O(.48,e,1.05,.21,1.62,.84,_(4)<.5?0x9e4840:5405041);for(let t of[-.54,.54])O(.48,e+t,.35,.09,.08,.75,5724758)}let R=E.long/E.bays/ln,N=f/3.2;for(let e=d-1;e>=1&&x>=12;e--)for(let n=0;n<E.bays&&x>=12;n++){let r=nn(t.style,cn(t.style,E.u+n,e,t.seed)),i=e*f,a=e=>(n*ln+e)*R;if(r.cage){let{x0:e,x1:t,y0:n,y1:o}=r.cage,s=(t-e)*R,c=a((e+t)/2);for(let e of[n,o])O(c,i+e*N,.23,s,.055,.48,8486774);for(let e=0;e<=6;e++)O(c+(e/6-.5)*s,i+(o+n)*N/2,.45,.035,(o-n)*N,.045,0xaaa9a3)}for(let e of r.units){if(x<2)break;O(a(e.x+.41),i+(e.y+.28)*N,.18,.81*R,.55*N,.37,0xd1cfc4),O(a(e.x+.28),i+(e.y+.28)*N,.39,.42*R,.43*N,.045,5725788)}}}var G=3491143,K=7897471,q=0xc7c9bc,ru=[9677466,0xb3aca0,0x9aafba,0xc1c4af];function iu(e,t,n,r,i,a,o,s,c,l=!1){if(o<3||i<5||a<2.5)return;Math.cos(s)<0&&(s-=Math.PI);let u=Math.cos(s),d=Math.sin(s);function f(i,a,o,c,l,f,p){e.box(t+i*u-o*d,n+a+l/2,r+i*d+o*u,c,l,f,s,p)}function p(i,a,o,s,c,l){e.tank(t+i*u-o*d,n+a+c/2,r+i*d+o*u,s,c,l)}if(Math.abs(t-3684.6)<1&&Math.abs(r+29457.4)<1&&Math.abs(i-171.8)<1){f(-65,a,-1,40,22-a,32,0xd4d3a5),f(-9,a,-6,72,25-a,24,0xbfc49d),f(56,a,-1,58,26-a,34,0x9ca985);for(let[e,t,n,r]of[[-65,22,40,-1],[-9,25,72,-6],[56,26,58,-1]])f(e,t-.25,r,n+1,.6,e===-9?25:35,K),f(e,t+.35,r,n-9,e===56?3.25:1.2,12,0x9ca985),f(e,t+(e===56?3.6:1.55),r,n-8,.4,13,q);for(let e=0;e<7;e++){let t=-82+e*5.5;f(t,a,15,3.2,10,.25,0xa8ac95);for(let e of[12,15.5,19])f(t,e,15.16,2.9,1.15,.28,G)}for(let e=0;e<11;e++)for(let t of[13,19.5,22.5])f(37+e*4.45,t,16,2.5,1.35,.5,G);f(-10,a,12,64,16-a,12,5992545);for(let e=0;e<10;e++)f(-39+e*6.4,a,18,.38,5.4,.48,G),f(-39+e*6.4,18,6,2.4,5.7,.4,G);f(-10,13.2,18,64,.48,.5,q),f(-10,16,12,65,.55,12.4,G),f(-10,17,14,53,.5,.62,q);for(let e of[-32,-11,10]){f(e,16.55,11,10,1.75,7,K),p(e,18.3,11,3,.5,G),p(e,18.8,11,1,.45,q);for(let t of[-2,2]){p(e+t,16.55,14,.53,11.4,q);for(let n of[19,24,27.5])p(e+t,n,14,.69,.34,K)}}for(let e=0;e<4;e++){let t=24.4+e*4.6;p(t,a,17,2.22,22-a,0xe6e9e8),p(t,22,17,2.28,.38,q)}return}let m=Math.abs(Math.round(t*10)*73856093^Math.round(r*10)*19349663),h=ru[m%4],g=i>=30&&o>=12,_=l?o*.08:0;if(r<-143086&&t<50400&&g&&o>=22&&m%3!=0){let e=Math.min(6,Math.floor(o/9)),t=o/e;for(let n=0;n<e;n++){let e=(n+.5)*t-o*.5,r=a+1.35+_;if(f(0,a,e,i*.3,r-a,t*.49,h),f(0,r,e,i*.32,.21,t*.56,q),f(0,r-1,e+t*.25,i*.28,.85,.16,G),c)for(let n=-3;n<=3;n++)f(i*.045*n,r-1,e+t*.25,.16,1,.28,K)}for(let e of[-1,1])f(i*.5*e,.04,0,.31,a*.54,o*.52,K),f((i*.5+1.4)*e,a*.56,0,3,.25,o*.65,h);return}if(r>85944&&g&&i>44&&m%4!=1){let e=Math.min(12,Math.floor(i/7)),t=.8*i/e,n=m%2?1:-1,r=n*o/2,s=Math.min(5,a*.68);f(0,a-.25,0,i+.8,.46,o+.6,0xe1dfd4),f(0,a,0,.29*i,1.22+_,.28*o,0xc8ccc5),f(0,a+1.22+_,0,.31*i,.19,.31*o,0xedefe7),f(0,s,r+n*2,i*.9,.25,4.4,0xcecec3);for(let i=0;i<e;i++){let l=(i+.5-e*.5)*t;f(l,0,r,.75*t,s-.06,.44,i%4==m%4?G:K),f(l*.35,a+.25+_,.14*o*n,.3*t,.8,.18,G),c&&f(l-t*.46,0,r+n*3.65,.26,s,.26,q)}return}let v=i*(.205+m%5*.021),y=Math.min(4.8,o*.26),b=(g?1.27:.68)+_,x=i*((m>>4)%3-1)*.08;f(x,a,0,v,b,y,h),f(x,a+b,0,v+i*.04,.23,y+o*.05,q);for(let e of[-1,1]){f(x,a+b*.6,e*y/2,v*.92,b*.31,.14,G);let t=e*o/2,n=Math.min(i*.29,5),r=Math.min(a*.53,4.6),s=e*i*.23,l=Math.min(2.8,o*.22);f(s,.04,t,n,r,.33,K),f(s,r+.1,t+e*l*.48,n+1,.26,l,h),f(-s,a*.61,t,i*.42,a*.18,.31,G),f(0,a-.38,t,i+.48,.35,.6,h);let u=Math.min(8,o*.45),d=Math.min(i*.14,3.8),m=Math.min(a*.65,5.5),g=e*(i/2+d*.5-.1);f(g,m,0,d,.22,u,h),f(g,m+.22,0,d+.15,.09,u+.18,q);for(let e of[-1,1])f(e*i*.49,0,t,.24,a,.45,q);if(!c)continue;for(let t of[-1,1]){let n=g+e*d*.4;f(n,0,t*u*.46,.18,m,.18,K),f(n,0,t*u*.46,.34,.51,.34,0xb7ab85)}if(i>=12&&o>=7&&a>=4){let t=e*(i/2-.55),n=o*.23,r=a+_;f(t,a-.48,0,1.8,r-a+1.29,o*.26,h),f(t,r+.81,0,2.1,.18,o*.3,q),f(t+e*.91,r+.13,0,.18,.53,o*.22,G);for(let n=-2;n<=2;n++)f(t+e*1.04,r+.13,o*.05*n,.11,.53,.11,q);let s=e*(i/2+.38);p(s,0,n,.19,r+.66,q),f(s,r+.45,n*.5,.44,.45,n,K),f(s,a*.34,n,.98,.19,.95,K),f(s,a*.84,n,.98,.19,.95,K)}let S=Math.min(12,Math.ceil(i/4));for(let n=0;n<=S;n++)f(-s+i*.42*(n/S-.5),a*.6,t+e*.17,.11,a*.2,.13,q);for(let i=1;i<=6;i++)f(s,r*i/7,t+e*.17,n,.074,.11,0xa4a8a3);for(let i of[-1,1])f(s+i*(n/2+.14),0,t+e*.45,.25,r+.1,.97,K);let C=Math.min(8,Math.ceil(o/5));for(let t=1;t<C;t++)f(e*i/2,0,o*(t/C-.5),.25,a,.2,K)}let S=g?3:1;for(let e=0;e<S;e++){let t=x+v*((e+.5)/S-.5),n=Math.min(y*.39,v*.44/S,1.28);p(t,a+b+.23,0,n,.58,K),p(t,a+b+.81,0,n*.88,.08,G),c&&(p(t,a+b+.89,0,n*.22,.14,q),f(t,a+b+.89,0,n*1.65,.08,.12,q),f(t,a+b+.89,0,.12,.08,n*1.65,q))}if(!g)return;let C=i*.41,w=o*.26,T=Math.min(2,o*.11);p(C,a,w,T,_+2.23,0xd7d8cd),p(C,a+_+2.23,w,T+.1,.21,q),f(C,a+_+1.89,w*.5,.38,.38,w,K),p(C,a,0,.19,_+2.11,K)}var J=192,au=(e,t)=>e*1e4+t,Y=2e3,ou=[0xdad6c7,0xc2b9ac,0xc3c0b6,0xdedbc9,0xc3b2a1,0xaeb7ae,0xb2aca2],su=[9876653,9545390,0xb9bbab,0x9ba9a6,0xac9189,0x99ada4],cu=6e3,lu=(e,t)=>e*1e4+t,X=([e,t])=>lu(e,t);function Z([e,t],n,r){return Math.hypot(Math.max(0,Math.abs((e+.5)*Y-n)-Y/2),Math.max(0,Math.abs((t+.5)*Y-r)-Y/2))}function uu({world:e}){let t=e.scene.getObjectByName(`city`);if(!t||!e.sky||!e.scene.userData.land)return;let n=e.groundHeight,r=new O;r.name=`settlements`,t.add(r),t.userData.setRange(`ultra`);let i=new on,a=l(new N,e.sky.air,`settlements`,dl),o=function(e,t,n){let r=new ii,i=cc(n,r,`roof-fittings`,980,1130),a=new Map,o=new Map,s=new Map,c=1/0,l=1/0,u=(e,t,n,r,i,a)=>{let l=Math.floor(t/J),u=Math.floor(n/J),d=au(l,u),f=o.get(d);f||(f={x:(l+.5)*J,z:(u+.5)*J,lots:new Set,level:-1},o.set(d,f));let p={x:t,z:n,i:r,origin:i,y:a};c=1/0,f.lots.add(p),f.pending=void 0,f.level=-1;let m=s.get(e);m||s.set(e,m=[]),m.push(p)};function d({child:e}){let t=s.get(e);if(t){c=1/0;for(let e of t){let t=au(Math.floor(e.x/J),Math.floor(e.z/J)),n=o.get(t);n.lots.delete(e),n.pending=void 0,n.level=-1,n.lots.size||(n.layer&&i.drop(n.layer),o.delete(t))}s.delete(e)}}function f({child:e}){if(!(e instanceof g)||e.name!==`houses-far`&&e.name!==`houses`||(function(e){let t=e.material;if(Array.isArray(t)||a.has(t))return;let n=e.name===`houses-far`;a.set(t,H(t,`shell-overlap`,e=>{let t=`distance( ( modelMatrix * vec4( aHome.x, 0.0, aHome.y, 1.0 ) ).xz, uSwap.xy )`,r=t+` < uSwap.z`;if(!e.vertexShader.includes(r))throw Error(`HSR shell switch changed`);let i=`varying float vHomeDistance;
`;e.vertexShader=i+e.vertexShader.replace(r,`vHomeDistance < `+(n?`447.`:`505.`)).replace(`vWall = aWall;`,`vHomeDistance = `+t+`; vWall = aWall;`),e.fragmentShader=i+e.fragmentShader.replace(`vec3 paint = vTint.rgb`,`
        float pattern = fract(52.982*fract(dot(gl_FragCoord.xy, vec2(.06711,.00584))));
        float farWeight = smoothstep(447.,505.,vHomeDistance);
        if (pattern ${n?`>=`:`<`} farWeight) discard;
        ${n?`if (pattern < smoothstep(5600.,5980.,vHomeDistance)) discard;`:``}
        vec3 paint = vTint.rgb`)}))}(e),e.name!==`houses-far`))return;let t=e.geometry.userData.homes?.();if(!t)return;let{plots:n}=t;for(let r of t.list)u(e,n.x[r],n.z[r],r,t,n.data.ground[r])}for(let t of e.children)f({child:t});e.addEventListener(`childadded`,f),e.addEventListener(`childremoved`,d);function p(e,n,a){let o=e.layer;if(!n)return o&&i.drop(o),e.layer=void 0,e.level=n,!0;let s=e.pending?.job??r.build(e.x,e.z,i.material,function*(t){let r=0;for(let{x:i,z:a,i:o,origin:s,y:c}of e.lots)if(++r%8==0&&(yield),s instanceof Float32Array){let e=s[o+2],r=s[o+3],l=s[o+4],u=s[o+5],d=s[o+6];if(d===5||d===11&&e>12||d===1&&e>70&&l<15)iu(t,i,c,a,e,l,r,u,n>=3);else if(n>1&&e>6&&r>4&&d<5){let n=Math.sin(i*12+a*17)*e*.2,o=i+Math.cos(u)*n,s=a+Math.sin(u)*n;if(t.box(o,c+l+1,s,e*.28,2.04,r*.28,u,0xc3b9a7),t.box(o,c+l+2.09,s,e*.31,.16,r*.31,u,n>0?7704973:9925994),n>0&&e>9){let r=-Math.sign(n)*e*.32;t.tank(i+Math.cos(u)*r,c+l+.74,a+Math.sin(u)*r,.58,1.5,0xbfc3c0)}}}else{let e=s.plots.kind(o),r=e===`industrial`||e===`shed`;if(!r&&(n<2||!(i>50400&&a<-17e4&&e===`tower`)&&![`house`,`farmhouse`,`apartment`,`shop`].includes(e)))continue;let c=s.houses.get(o);r?c.area>1.9*c.hl*c.hw&&c.hl>4&&c.hw>1.8&&iu(t,c.cx,c.foot,c.cz,c.hl*2,c.high,c.hw*2,c.turn,n>=3,c.pitched):nu(t,c,n===4)}}),c=ri(s,a);return c?(e.pending=void 0,e.level=n,e.layer=c,c.children.length&&t.add(c),i.replace(o,c,a===1/0),!0):(e.pending={level:n,job:s},!1)}return{supplemental(e,t,n,r,i,a){i[a+2]>6&&i[a+3]>3&&u(e,t,r,a,i,n)},remove:d,update(e,t){if(i.update(t===1/0),!(t!==1/0&&Math.abs(c-e.x)+Math.abs(l-e.z)<7)){for(let n of o.values()){let r=e.x-n.x,i=e.z-n.z;if(!n.pending&&n.level<=0&&(Math.abs(r)>1270||Math.abs(i)>1270))continue;let a=Math.sqrt(r*r+i*i),o=a<205?4:a<390?3:a<680?2:+(a<1270);if(n.pending&&n.pending.level!==o&&(n.pending=void 0),n.level!==o&&(performance.now()>=t||!p(n,o,t)))return}c=e.x,l=e.z}},dispose(){e.removeEventListener(`childadded`,f),e.removeEventListener(`childremoved`,d);for(let e of o.values())e.layer&&i.drop(e.layer);for(let e of a.values())e();a.clear(),s.clear(),o.clear(),r.dispose(),i.dispose()}}}(t,r,e.sky.air),s=new URL(`./data/hsr/ultra/`,document.baseURI),u=new Worker(new URL(new URL(`blocks.worker-Bgb3NktO.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),f=new Map,p=new Map,m=new Set,h=new Set,_=new d,y=new F,b=1/0,x=1/0,S=!1,C=[],T=new AbortController,E=ll(async()=>{let e=await fetch(new URL(`h.json`,s),{signal:T.signal});if(!e.ok)throw Error(`Missing building index`);for(let t of await e.json())f.set(X(t),t)},T.signal).catch(e=>{S||(h.add(NaN),console.warn(e))});function D(e){o.remove({child:e.mesh}),r.remove(e.mesh),e.mesh.dispose(),p.delete(X(e.block))}function k(){for(;C.length&&m.size<4;){let e=C.shift(),[t,n]=e;m.add(X(e)),u.postMessage({block:e,url:new URL(`h`+t+`_`+n+`.bin`,s).href})}}u.onmessage=({data:e})=>{let{block:t,houses:n,error:r}=e;if(m.delete(X(t)),r)h.add(X(t)),setTimeout(()=>{h.delete(X(t)),b=1/0},1e4),console.warn(`Building tile`,t,r);else if(Z(t,b,x)<7100){let e=new w(i,a,t[2]);e.position.set(t[0]*Y,0,t[1]*Y),e.matrixAutoUpdate=!1,e.updateMatrix(),p.set(X(t),{mesh:e,block:t,data:n,next:0,fittings:0,min:1/0,max:-1/0,pad:0})}k()};function Q(e){if(!(!f.size||Math.hypot(b-e.x,x-e.z)<120)){b=e.x,x=e.z;for(let e of p.values())Z(e.block,b,x)>7100&&D(e);C.length=0;for(let e=Math.floor(b/Y)-4;e<=Math.floor(b/Y)+4;e++)for(let t=Math.floor(x/Y)-4;t<=Math.floor(x/Y)+4;t++){let n=lu(e,t),r=f.get(n);r&&!p.has(n)&&!m.has(n)&&!h.has(n)&&Z(r,b,x)<6700&&C.push(r)}C.sort((e,t)=>Z(e,b,x)-Z(t,b,x)),k()}}function j(e){for(let t of p.values()){let{mesh:i,data:a,block:o}=t;if(t.next!==o[2]){for(;t.next<o[2];t.next++){if(!(t.next%16)&&performance.now()>=e)return!1;let r=t.next*7,o=a[r],s=a[r+1],c=a[r+2],l=a[r+3],u=a[r+4],d=a[r+5],f=Math.cos(d),p=Math.sin(d),m=a[r+6],h=n(i.position.x+o,i.position.z+s);t.min=Math.min(h-6,t.min),t.max=Math.max(h+u,t.max),t.pad=Math.max(t.pad,c+l);let g=1+Math.min(5,.09*c);_.set(c*f,0,-l*p,o,0,u+g,0,h+(u-g)*.5,c*p,0,l*f,s,0,0,0,1),i.setMatrixAt(t.next,_);let v=m===5||m>=11?su:ou;i.setColorAt(t.next,y.setHex(v[Math.floor(o*17+s*31)%v.length]))}i.boundingSphere=new v,i.boundingSphere.center.set(Y/2,(t.min+t.max)/2,Y/2),i.boundingSphere.radius=Math.hypot(Y+t.pad,Y+t.pad,t.max-t.min)/2,r.add(i)}}return!0}function R(e){for(let t of p.values()){let{block:r,data:i,mesh:a}=t;if(!(t.next<r[2]||t.fittings===t.next||Z(r,b,x)>1720))for(;t.fittings<t.next;t.fittings++){if(!(t.fittings%16)&&performance.now()>=e)return;let r=t.fittings*7,s=a.position.x+i[r],c=a.position.z+i[r+1],l=n(s,c),u=t.fittings*16+13,d=l+(i[r+4]-1-Math.min(5,.09*i[r+2]))*.5;Math.abs(a.instanceMatrix.array[u]-d)>.01&&(a.instanceMatrix.array[u]=d,a.instanceMatrix.needsUpdate=!0,t.min=Math.min(l-6,t.min),t.max=Math.max(l+i[r+4],t.max),a.boundingSphere.center.y=(t.min+t.max)/2,a.boundingSphere.radius=Math.hypot(Y+t.pad,Y+t.pad,t.max-t.min)/2),o.supplemental(a,s,l,c,i,r)}}}let ee=e.scene.userData;return ee.settleHouses=async e=>{await E,Q(e.position);for(let e=0;m.size&&e<3e3;e++)await new Promise(e=>setTimeout(e,10));if(m.size||h.size)throw Error(`Incomplete ultra building tiles`);if(j(1/0),R(1/0),o.update(e.position,1/0),!t.visible)return 0;let n=new c().setFromProjectionMatrix(_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),r=new v,i=0;for(let{mesh:e}of p.values())for(let t=0;t<e.count;t++)e.getMatrixAt(t,_),r.center.setFromMatrixPosition(_).add(e.position),r.radius=.5*Math.hypot(..._.elements.slice(0,12)),Math.hypot(b-r.center.x,x-r.center.z)<cu&&n.intersectsSphere(r)&&i++;return i},{update(e,n=performance.now()+1.5){if(!t.visible)return;Q(e.position);let r=performance.now(),i=r+(n-r)*.55;j(i),R(i),o.update(e.position,n)},dispose(){S=!0,T.abort(),u.terminate(),delete ee.settleHouses;for(let e of p.values())D(e);o.dispose(),i.dispose(),a.dispose(),t.remove(r),t.userData.setRange(`high`)}}}var du=()=>new Date(Date.now()+288e5).getUTCMonth()+1,ed=e=>-Math.log(.05)/function(e,t){return e===`rain`?3800:t===12||t<=2?8300:e===`cloudy`?12e3:14500}(e,du()),td=`
  float toSun = dot(d, uLightDir);
  float day = smoothstep(-.03,.24,uSunDir.y);
  float deck = uCover.y, rain = smoothstep(.7,1.,deck);
  float forwardLight = pow(max(0.,toSun),6.);
  vec2 low = d.xz * 920. * inversesqrt(rise*rise + .0064) + uCover.zw;
  vec2 high = d.xz * 3400. * inversesqrt(rise*rise + .012) + 1.6*uCover.zw;
  mat2 wind = mat2(.86,.51,-.51,.86);
  vec2 stretch = wind * low * vec2(.74,1.42);
  vec2 eddy = texture(uNoise, stretch/17500.).rg - .5;
  float roll = texture(uNoise, stretch/12500. + .12*eddy).r * .74
             + texture(uNoise, low/8400.).g * .2 + texture(uNoise, stretch/3800.).b * .06;
  float sheet = smoothstep(.57-.26*deck,.79-.25*deck,roll);
  vec2 band = wind * high * vec2(.85,1.22);
  vec2 flow = texture(uNoise,band/48000.).rg - .5;
  vec3 p = vec3((band+1700.*flow)/8900.,.46+.28*flow.y);
  vec3 wisps = texture(uNoise,band/23500.).rgb - .5;
  p.xy += wisps.gb*.067;
  float body = texture(uPuff,p).r*.75 + texture(uPuff,p*3.7).r*.25;
  vec3 toward = vec3(wind*uLightDir.xz*.034,.029);
  float front = texture(uPuff,p+toward).r*.75 + texture(uPuff,p*3.7+toward).r*.25;
  float rows = texture(uNoise,band/32000.+.13*flow).r;
  float cells = smoothstep(.43,.63,body*.71+rows*.46+wisps.g*.11);
  float upper = smoothstep(.5-.32*deck,.72-.25*deck,rows) * (.08+.92*cells);
  float visible = smoothstep(.025,.19,rise);
  float column = (sheet*(.09+.67*deck) + upper*(.29+.93*deck)) * visible;
  // A low sun catches the thinner edges. Under a closed deck the rolls
  // read as a soft continuous layer even in a gap between the cells.
  column = mix(column, .92 * visible, rain*.88);
  // Diffuse light between the two decks fills the gaps and softens the
  // shaded edges. Keep clear-day cells and rain at their original contrast.
  float veil = smoothstep(.3,.65,deck) * (1.-rain);
  column = mix(column, .74*visible, .65*veil);
  vec3 diffuse = mix(vec3(.84,.98,1.13), uSunLight*.34 + uTop*.85, .4);
  float shade = clamp(.82+1.68*(body-front)-.18*sheet-.25*rain+.15*wisps.g,.24,1.42);
  vec3 silver = uSunLight * (.10+.25*forwardLight) * max(0.,body-front);
  shade = mix(shade,.74,.65*veil);
  silver *= 1.-.75*veil;
  light = mix(light, (diffuse*shade+silver)*(1.-.45*rain), min(column,.97)*day);
  clear *= (1.-smoothstep(.0,1.,column)) * (1.-deck*.96);
`,nd=`
    shoal = 0.;
    riverBottom = vec3(0.);
    if (riverWet > .001) {
      // Sample across the local flow, not across a fixed world axis. A
      // wider footprint feathers the transition on the inside of the bank.
      vec2 crossFlow = vec2(-riverDrift.y, riverDrift.x);
      float along = length(crossFlow);
      crossFlow = along > .001 ? crossFlow / along : vec2(1.,0.);
      float px = max(length(dx),length(dy));
      float spread = 2.6 + 2.4 * local.g;
      vec2 dd = vec2(max(px,spread),0.);
      vec4 leftBank = painted(at - spread*crossFlow,dd,dd.yx);
      vec4 rightBank = painted(at + spread*crossFlow,dd,dd.yx);
      vec4 shore = leftBank.b < rightBank.b ? leftBank : rightBank;
      float edge = 1.-smoothstep(.55,.985,shore.b);
      vec3 sand = textureGrad(uNoise,PERIOD(at,15.)/15.,dx/15.,dy/15.).rgb;
      float bedHeight = .52*local.r + .28*broad.b + .2*sand.g;
      shoal = riverWet * edge * clamp(.35+.97*bedHeight,0.,1.);
      // The atlas is premultiplied and stores square roots. Strip out
      // residual blue before estimating the submerged gravel colour.
      float damp = waterIn(shore.rgb);
      vec3 dry = tone*(1.-shore.a) + shore.rgb + damp*vec3(.39,.37,.33);
      vec3 pebbles = vec3(.17,.158,.131) * (.34+.83*local.b+.48*sand.b);
      riverBottom = mix(pebbles,clamp(dry*dry,vec3(.04),vec3(.36)),.54*edge);
    }
`,rd=`
    if (riverWet > .001) {
      // Shorter path length at the margin lets the bank show through.
      // Absorption leaves a cool neutral grey in the main channel.
      vec3 transmittance = exp(-vec3(1.65,1.20,1.02) * (1.56-1.18*shoal));
      vec3 sediment = vec3(.064,.079,.072) * (.69+.62*broad.r);
      bed = mix(bed,mix(sediment,riverBottom,transmittance),riverWet);
    }
`,id=`
vec2 currentSlope(vec2 at, vec2 across, float phase, float level) {
  vec2 drift = riverDrift * (.9*phase);
  vec2 p = (at - drift) / 44.;
  vec2 shoulder = across * (.64/44.);
  vec2 wrinkle = textureLod(uNoise,p,level).ba - .5;
  float crest = .5 * wrinkle.x + .25 * (textureLod(uNoise,p+shoulder,level).b
              + textureLod(uNoise,p-shoulder,level).b - 1.);
  return (.32*crest+.11*wrinkle.y)*riverDrift + .15*wrinkle.x*across;
}
`,ad=`
    if (riverWet > .001) {
      float phase = mod(uTime,12.) - 6.;
      float level = clamp(log2(max(.001,grain)*5.82),0.,6.);
      vec2 across = vec2(-riverDrift.y,riverDrift.x);
      vec2 q = PERIOD(at,44.);
      vec2 slope = mix(currentSlope(q,across,phase,level),
                       currentSlope(q,across,phase<0. ? phase+6. : phase-6.,level),
                       smoothstep(0.,6.,abs(phase)));
      rings += (1.-smoothstep(.45,4.,grain)) * riverWet * slope;
    }
`,od=`
    if (riverWet > .001) {
      // Keep the live panorama and hill silhouette. At grazing angles a
      // shallow bank catches less continuous sky than the open current.
      float angle = clamp(1. - c,0.,1.);
      float fresnel = .021 + .979 * pow(angle,5.);
      f = mix(f,.08+.24*f + .68*fresnel,riverWet) * (1.-.65*shoal);
      // Small facets catch open sky even when the mean reflected ray
      // lies behind the distant mountains (Dajia and Daan).
      vec3 ray = reflect(view,n);
      ray.y = abs(ray.y) + .16;
      vec3 sky = textureLod(uPanoB,panoUv(normalize(ray)),2.).rgb;
      seen = mix(seen,sky,.42*riverWet);
      glint *= 1.-.56*shoal;
      seen *= mix(vec3(1.), vec3(.80,.85,.84),riverWet);
    }
`,sd=`
{
  vec3 sight = vTrue - cameraPosition;
  float metres = length(sight.xz);
  // The five affected sheets end at z=-71680. Feather the boundary into
  // the neighbouring survey, preserving the full southern horizon.
  float edge = smoothstep(18000.,26000.,vTrue.x) * (1.-smoothstep(-71680.,-64000.,vTrue.z));
  float visibility = -log(.05) / max(.00001,uHaze.x);
  float reach = min(visibility * 2.6, mix(76000.,${19500 .toFixed(1)},edge));
  float veil = smoothstep(min(.72*reach,visibility),reach,metres);
  if (veil >= 1.) discard;
  if (veil > 0.) {
    // Sample the same moving clouds as the dome. vWorld has already
    // been compressed for the depth buffer, so use the uncompressed ray.
    vec3 ray = normalize(sight);
    vec3 sky = textureLod(uPanoB,panoUv(ray),0.).rgb;
    outgoingLight = mix(outgoingLight,sky,veil);
  }
}
`,cd=`
  float weight = 1. - smoothstep(10., 29., length(vViewPosition));
  if (weight > 0. && form.a > .01) {
    vec3 eye = normalize(cameraPosition - vWorld);
    vec2 slope = vec2(dot(eye.xz, vec2(wallN.z,-wallN.x)),eye.y) / max(.31,dot(eye,wallN));
    float depth = style == 4 ? .045 : style == 3 ? .065 : style == 2 ? .085 : .105;
    vec2 behind = inside - slope*depth / vec2(${ln},${e});
    vec3 rear = vec3((slot+clamp(behind,.004,.996))*.25,layer);
    float glass = textureGrad(uForm,rear,dx,dy).a;
    float edge = (1.-smoothstep(.02,.9,glass))*form.a*weight;
    vec3 frame = textureGrad(uFacade,rear,dx,dy).rgb;
    look.rgb = mix(look.rgb, frame*(.41+.16*max(0.,eye.y)), edge);
    form.a *= 1.-edge;
    form.rg = mix(form.rg,.5+clamp(slope,-1.,1.)*.27,edge);
  }
`,ld=`
{
  float nearHouse = 1.-smoothstep(10.,29.,length(vViewPosition));
  if (nearHouse>0. && !printed) {
    vec3 fibre = texture2D(uNoise,vSkin*vec2(1.74,4.5)).rgb-.5;
    if (layer==1 || abs(vStuff.x-.85)<.005) {
      float bottom = smoothstep(.57,.99,-facing.y);
      float seam = 1.-smoothstep(0.,.055,vSkin.y);
      diffuseColor.rgb *= 1.+nearHouse*(.22*fibre.b-.12*seam-.14*bottom);
      normal = roughen(normal,nearHouse*.065*fibre.rg,vSkin);
    } else if (layer==4) {
      normal = roughen(normal,nearHouse*.041*fibre.gb,vSkin);
      roughnessFactor = clamp(roughnessFactor+nearHouse*(.13*fibre.x-.026),.12,1.);
    }
  }
}
`,ud=`
{
  float local = 1.-smoothstep(9.,29.,distance(cameraPosition,vWorld));
  if (local>0.) {
    vec4 leaf = texture2D(uFineLeaves,vMapUv);
    vec2 tile = floor(vMapUv*vec2(4.,2.));
    bool wood = tile.x==1. && tile.y==0.;
    vec2 uv = fract(vMapUv*vec2(4.,2.));
    vec3 lines = texture2D(uNoise,uv*(wood ? vec2(1.8,.32) : vec2(2.3))).rgb-.5;
    vec3 tone = leaf.rgb * vLeaf * (1.-.25*uWet);
    if (wood) {
      float fissure = smoothstep(.09,.29,lines.g+.12*lines.r);
      tone *= 1.-.27*fissure+.20*lines.b;
    } else {
      float backlight = max(0.,dot(normalize(vWorld-cameraPosition),uSunDir));
      tone *= 1.+.13*lines.b+.11*backlight*(1.-uNight);
    }
    diffuseColor.rgb = mix(diffuseColor.rgb,tone,local);
    // The alpha threshold is coverage corrected at the original texel pitch.
    diffuseColor.a = mix(diffuseColor.a,leafAlpha(map,vMapUv,leaf.a),local);
  }
}
`,dd=`
{
  vec3 c = diffuseColor.rgb;
  float green = smoothstep(.02,.25,(c.g-c.r)/max(c.g,.0001));
  float luma = dot(c,vec3(.2126,.7152,.0722));
  vec3 leaf = mix(vec3(luma),c,.32) * vec3(.47,.48,.31);
  diffuseColor.rgb = mix(c,leaf,green*(1.-uNight));
}
`,ef=e=>`
{
  vec3 c = diffuseColor.rgb;
  float green = smoothstep(.01,.36,(c.g-c.r)/max(c.g,.0001));
  ${e?`green = max(green,.81*smoothstep(.2,.5,a.b)*(1.-paint.a)*(1.-waterShare));`:``}
  float luma = dot(c,vec3(.2126,.7152,.0722));
  vec3 field = mix(vec3(luma),c,.92) * vec3(.36,.43,.26);
  diffuseColor.rgb = mix(c,field,green*(1.-uNight));
}
`;function tf(e,t=ur(768,!0),n){let r={get value(){return new Date(Date.now()+288e5).getUTCMonth()+1}},i=e.userData.groundPaint,a=i&&function(e,t){let n=e.fieldMaterial,r=n.fragmentShader,i=`vec4 fieldLook(`,a=`float patchy =`,o=`/* No two neighbours`;if(![i,a,o].every(e=>r.includes(e)))throw Error(`Field atlas shader changed`);return n.fragmentShader=function(e){let t=e.indexOf(`if ( kind > 55.5 ) {`),n=e.indexOf(`}`,t);if(t<0||n<0)throw Error(`River gravel shader changed`);return e.slice(0,t+20)+ci+e.slice(n)}(r).replace(i,uc+i).replace(a,dc+a).replace(o,el+o),n.uniforms.uFarmMonth=t,n.needsUpdate=!0,e.invalidate(),()=>{n.fragmentShader=r,delete n.uniforms.uFarmMonth,n.needsUpdate=!0,e.invalidate()}}(i,r),o=new Map,s=new Map,c=e.children.filter(e=>[`plants`,`city`,`crops`,`ground`].includes(e.name)),l=({target:e})=>{o.get(e)?.(),o.delete(e),e.removeEventListener(`dispose`,l)},u=({child:e})=>{if(!(e instanceof g)||Array.isArray(e.material))return;if(e.parent?.name===`ground`&&!s.has(e)){let t=e.onBeforeRender;s.set(e,t),e.onBeforeRender=function(...n){o.has(e.material)||u({child:e}),t.call(this,...n)}}let n=e.material;if(o.has(n))return;let i=n.customProgramCacheKey();i===`world-facade`&&o.set(n,H(n,`reveal`,e=>{let t=`form = textureGrad( uForm, at, dx, dy );`;if(!e.fragmentShader.includes(t))throw Error(`HSR facade material changed`);e.fragmentShader=e.fragmentShader.replace(t,t+cd)})),(i===`world-plain-sheet`||i===`world-solid`)&&o.set(n,H(n,`balcony`,e=>{let t=`totalEmissiveRadiance += vTint.rgb`;if(!e.fragmentShader.includes(t))throw Error(`HSR trim material changed`);e.fragmentShader=e.fragmentShader.replace(t,ld+t)})),i===`world-leaf`&&o.set(n,H(n,`canopy`,e=>{e.uniforms.uFineLeaves={value:t},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uFineLeaves;`).replace(`#include <alphatest_fragment>`,ud+dd+`
#include <alphatest_fragment>`)})),(i===`world-grove-card`||i===`world-tree-card`||i===`world-crop`)&&o.set(n,H(n,`foliage`,e=>{let t=`#include <alphatest_fragment>`;e.fragmentShader=e.fragmentShader.replace(t,t+(i===`world-crop`?ef(!1):dd))})),(i===`world-ground-land`||i===`world-ground-far-land`)&&(o.set(n,H(n,`grass`,e=>{let t=`diffuseColor.rgb = tone * tone;`;e.uniforms.uFarmMonth=r,e.fragmentShader=`uniform float uFarmMonth;
`+e.fragmentShader.replace(t,t+ef(!0)+tl),e.fragmentShader=i===`world-ground-land`?function(e){let t=[[`float riverWet;`,`
float shoal;
vec3 riverBottom;`+id],[`waterShare = max(waterShare, riverWet);`,nd],[`float wetPaint = waterIn( paint.rgb );`,`
    wetPaint *= 1.-.32*shoal;`],[`bed = mix(bed, vec3(0.062,0.070,0.052) * (0.74 + 0.5*broad.r), riverWet);`,rd],[`flow = mix(flow, (0.25 * uWind.xz - 1.8 * riverDrift) * uTime, riverWet);`,`
      flow = mix(flow, .25*uWind.xz*uTime, riverWet);`],[`rings *= min( 1.0, 0.02 / max( grain, 1e-4 ) );`,ad]];for(let[n,r]of t){if(!e.includes(n))throw Error(`River terrain shader changed at `+n);e=e.replace(n,n+r)}let n=`outgoingLight = mix( outgoingLight, outgoingLight * ( 1.0 - f ) + seen * f + glint, film );`;if(!e.includes(n))throw Error(`River reflection shader changed`);return e.replace(n,od+n)}(e.fragmentShader):function(e){let t=`outgoingLight = haze( outgoingLight, cameraPosition, vTrue );`;if(!e.includes(t))throw Error(`Distant terrain shader changed`);return e.replace(t,t+sd)}(e.fragmentShader)})),n.addEventListener(`dispose`,l))},d=e.children.find(e=>e.name===`fleet`)?.children.find(e=>e.name===`vehicles`);d instanceof g&&!Array.isArray(d.material)&&d.material.customProgramCacheKey()===`world-plain-sheet`&&(u({child:d}),n?.(d));for(let e of c){for(let t of e.children)u({child:t});e.addEventListener(`childadded`,u)}return()=>{for(let e of c)e.removeEventListener(`childadded`,u);for(let[e,t]of s)e.onBeforeRender=t;s.clear();for(let[e,t]of o)e.removeEventListener(`dispose`,l),t();a?.(),t.dispose()}}function nf(e){let t=e?ir(0):new te,n=e?-.182:un.top,r=-ut-.003;for(let e of[-nr,nr]){t.coat({c:4866876,rough:.78,metal:.29}).box(.19,r-n,.4,0,n,e,0,`tfkes`),t.coat({c:2433569,rough:.85}).box(.184,.003,.158,0,r,e);for(let n of[-1,1]){let i=e+n*.118;t.coat({c:5589310,rough:.75,metal:.3}).box(.15,.022,.035,0,r,e+n*.098).box(.1,.013,.027,0,r,e+n*.15),t.coat({c:3617326,rough:.6,metal:.4});for(let i of[-.045,.045]){let a=0;for(let o=0;o<=8;o++){let s=o/8,c=Math.PI*s,l=.74*Math.cos(c),u=1/Math.hypot(1,l),d=0;for(let f=0;f<=12;f++){let p=f/12*Math.PI*2,m=Math.cos(p),h=n*Math.sin(p)*u,g=-n*l*h,_=t.vertex(i*(1-.3*s*s)+.0085*m,r+.024+.023*Math.sin(c)-.005*s+.0085*h,e+n*(.055+.1*s)+.0085*g,m,h,g,f/12*.053,s*.11);f||(d=_),f&&o&&(t.tri(a+f-1,a+f,_),t.tri(a+f-1,_,_-1))}a=d}}t.tube([0,r,i],[0,r+.064,i],.012,16,.012,!0),t.coat({c:7037529,rough:.56,metal:.48}).tube([0,r+.034,i],[0,r+.056,i],.021,6,.019,!0)}}return t}var rf=`
{
  float nearLine = 1. - smoothstep(12., 29., length(vViewPosition));
  if (nearLine > 0. && !printed) {
    vec4 sand = texture2D(uNoise, vSkin * vec2(2.7, 3.5));
    vec4 pits = texture2D(uNoise, vSkin * 9.);
    vec2 micro = vec2(sand.b, pits.g)-.5;
    if (vStuff.y > .9) {
      float across = vSkin.y-.5;
      float steel = texture2D(uNoise, vSkin*vec2(.23,.096)).b-.5;
      float wear = 1.-smoothstep(.30, .50, abs(across));
      roughnessFactor = mix(roughnessFactor, .27-.105*wear + .12*steel, nearLine);
      normal = roughen(normal, nearLine * vec2(.002*micro.x, .10*across + steel*.018), vSkin);
      diffuseColor.rgb *= 1. + nearLine * (.13*steel + .10*wear);
    } else if (vStuff.y > .74) {
      float fillet = smoothstep(.0,1.,vSkin.y) - .5;
      normal = roughen(normal, nearLine * vec2(0.,fillet*.31), vSkin);
      roughnessFactor += nearLine * (.14*micro.x - .07);
    } else if (vStuff.y > .18) {
      float oxide = nearLine*(.27*micro.x+.22*micro.y);
      diffuseColor.rgb *= 1.+oxide*vec3(1.,.83,.55);
      normal = roughen(normal, .095*nearLine*micro, vSkin);
    } else if (vLayer > 16.5) {
      float speck = .14*micro.x + .12*micro.y;
      float pit = smoothstep(.73, .9, pits.r);
      diffuseColor.rgb *= 1.+nearLine*(speck-.19*pit);
      normal = roughen(normal, nearLine*(.1+.08*pit)*micro, vSkin);
      roughnessFactor = clamp(roughnessFactor+nearLine*speck, .05, 1.);
      if (int(vLayer+.5) == 23) {
        // The slab and the seats share a UV origin. Dirt accumulates at the
        // plate edges and washes off across the ballastless track bed.
        float x = abs(mod(vSkin.x, .625)-.3125);
        float z = abs(abs(1.-vSkin.y)-.75);
        float edge = length(max(vec2(x-.095,z-.20),0.));
        float rust = (1.-smoothstep(.0,.17,edge))*(.72+.35*sand.g);
        float end = 1.-smoothstep(.035,.095,min(vSkin.x,5.-vSkin.x));
        diffuseColor.rgb *= 1. - nearLine*(vec3(.17,.24,.31)*rust+.18*end);
      } else if (int(vLayer+.5) == 21) {
        diffuseColor.rgb *= 1. - nearLine*.26*seam(vSkin.x+.5,1.,.003);
      }
    }
  }
}
`,af=.4/6,of=2560,sf={nangang:{x:.6,z:.6,colour:0xe1e1df,column:0},taipei:{x:.6,z:.3,colour:7236456,column:0},banqiao:{x:.4,z:.4,colour:0xcac6be,column:.05},taoyuan:{x:.3,z:.3,colour:0xcecdc2,column:.3},hsinchu:{x:.35,z:.35,colour:0xb5b8b8,column:0},miaoli:{x:.4,z:.4,colour:0xb9b8b3,column:0,casing:0xb0b7ba},taichung:{x:.4,z:.4,colour:0xb2ab9e,column:0,foldedSeats:!0},changhua:{x:.4,z:.4,colour:0xc0bfbc,column:0,foldedSeats:!0},yunlin:{x:.4,z:.4,colour:0xaaa9a6,column:0,foldedSeats:!0},chiayi:{x:.4,z:.4,colour:0xbab19e,column:0},tainan:{x:.4,z:.8,colour:7763061,column:0},zuoying:{x:.4,z:.4,colour:0xbcb2a6,column:0,diagonal:!0}},cf=`
varying vec3 vSite;
varying vec3 vPier;
uniform sampler2D uPierName;
uniform vec4 uJoint;
uniform vec4 uCourse;
uniform vec3 uPaving;
uniform vec3 uTile;
uniform vec3 uBandTile;
float fleck(vec2 p) {
  vec3 a = fract(p.xyx*vec3(.1031,.1030,.0973));
  a += dot(a, a.yzx + 33.33);
  return fract((a.x+a.y)*a.z)-.5;
}
float detailNoise(vec2 p, float rate) {
  vec2 u = p*rate, f = fract(u);
  f = f*f*(3.-2.*f);
  vec2 i = floor(u);
  return mix(mix(fleck(i),fleck(i+vec2(1.,0.)),f.x),
             mix(fleck(i+vec2(0.,1.)),fleck(i+1.),f.x),f.y)
          * (1. - smoothstep(.6,1.6,length(fwidth(u))));
}
vec2 mortar(vec2 p, vec2 pitch, float width) {
  vec2 q = (fract(p/pitch+.5)-.5)*pitch;
  vec2 aa = max(.0002 + fwidth(p),vec2(.00025));
  vec2 seam = (1.-smoothstep(vec2(width),vec2(width)+aa,abs(q))) * min(vec2(1.),2.*width/aa);
  return seam;
}
`,lf={tile:`
  bool ground = vUp > .85;
  // Only the platform tiles have this vertex tint. Leave the white pylons,
  // illuminated hall, entrance paving and stairwells in their own finishes.
  vec3 bandDelta = vColor.rgb-uBandTile;
  float hot = clamp(dot(bandDelta, vec3(1./3.)),0.,.091);
  bool stripe = length(bandDelta-(abs(uJoint.w)>1.5 ? vec3(hot) : vec3(0.)))<.022;
  // New floors have a 0–12 sRGB step under the lamps. Match that span
  // along the grey axis, so the highlight doesn't interrupt the joints.
  vec3 lift = vColor.rgb-uTile;
  float shine = clamp(dot(lift, vec3(1./3.)),0.,.091);
  bool graded = abs(uJoint.w) > 1.5;
  bool deck = ground && (length(lift-(graded ? vec3(shine) : vec3(0.)))<.022 || stripe);
  vec2 face = ground ? vSite.xz : vec2(vSite.x+vSite.z, vSite.y);
  bool pier = abs(vUp)<.12 && length(vColor.rgb-vec3(.753,.738,.672))<.045;
  bool named = pier && abs(uJoint.z-.05) < .001;
  // The UVs on the four column faces are centred on the pier axis and
  // measured from the local platform height even on the curved islands.
  if (pier) face = vPier.xy;
  vec2 pitch = deck ? uJoint.xy : named ? vec2(uJoint.z,.3) : vec2(max(.15,uJoint.z));
  if (deck && uJoint.w > .5) face = vec2(face.x+face.y,face.x-face.y)*.70710678;
  float grain = detailNoise(face,270.)*.34 + detailNoise(face,96.)*.19;
  float perTile = fleck(floor(face/pitch));
  vec2 cut = mortar(face,pitch,.0023);
  float seam = max(cut.x,cut.y);
  vec3 base = deck && !stripe ? uPaving + vec3(graded ? shine : 0.) : vColor.rgb;
  if (deck && uCourse.x > 0.) {
    float course = abs(fract((face.x-uCourse.z)/uCourse.x+.5)-.5)*uCourse.x;
    float d = max(.002,fwidth(course));
    base *= 1. - uCourse.w*(1.-smoothstep(.5*uCourse.y-d,.5*uCourse.y+d,course));
  }
  float panel = deck || pier ? 1. : 0.;
  if (pier && uJoint.z == 0.) { seam = 0.; perTile = 0.; cut = vec2(0.); }
  vec3 ceramic = base * (1.+grain + perTile*.105 - seam*.43) * (1.-.35*uWet*smoothstep(.55,.95,vBake.x)*max(0.,vUp));
  if (named && abs(vPier.z)>.9 && abs(face.x)<.30 && abs(face.y-1.35)<.15) {
    ceramic = texture2D(uPierName,vec2(face.x,face.y-1.35)/vec2(.6,.3)+.5).rgb;
    cut = vec2(0.);
    seam = 0.;
  }
  diffuseColor.rgb = mix(diffuseColor.rgb*(1.+grain*.64*fade), ceramic, fade*panel);
  roughnessFactor = mix(roughnessFactor, .43 + grain*.24 + .22*seam, fade*panel*(1.-.75*uWet*step(.55,vBake.x)));
  vec2 delta = sign(fract(face/pitch+.5)-.5)*cut;
  vec3 n = normalize(vNormal);
  vec3 t = cross(-dFdy(vViewPosition),n), b = cross(n,-dFdx(vViewPosition));
  vec3 bevel = t*dot(delta,dFdx(face))+b*dot(delta,dFdy(face));
  normal = normalize(mix(normal,n,fade*panel)+fade*panel*.16*bevel/max(.00000001,length(bevel))*length(delta));
`,rib:`
    // Texture coordinates count half a metre per folded panel, independent
    // of panel orientation. Three shallow folds leave a deeper lap at the end.
    float row = fract(vPier.y * 2.);
    float press = min(fract((row-.035)*3./.915),1.-fract((row-.035)*3./.915));
    float fold = (1.-smoothstep(.02,.18,press))*(1.-smoothstep(.01,.08,fwidth(vPier.y)));
    float seam = mortar(vPier.xy, vec2(1.,.5), .003).y;
    float metal = detailNoise(vec2(vPier.x*.14,vPier.y),220.);
    diffuseColor.rgb *= 1.-fade*(.10*fold+.31*seam-.13*metal);
    roughnessFactor += fade*(.11*metal+.06*seam-.09);
  `,stone:`
    vec2 p = abs(vUp)>.85 ? vSite.xz : vec2(vSite.x+vSite.z,vSite.y);
    float grit = .25*detailNoise(p,164.)+.28*detailNoise(p,395.);
    diffuseColor.rgb *= 1.+fade*grit;
    roughnessFactor = clamp(roughnessFactor+.18*fade*grit,.18,1.);
  `,granite:`
    float stone = detailNoise(vSite.xz,341.)*.51 + detailNoise(vSite.xz,93.)*.16;
    diffuseColor.rgb *= 1.+fade*stone;
    roughnessFactor += fade*(stone*.12+.04);
  `,steel:`
    float line = detailNoise(vec2(vSite.x+vSite.z,vSite.y)*vec2(.05,1.),390.);
    roughnessFactor = mix(roughnessFactor,.31+.21*line,fade);
    diffuseColor.rgb *= 1.+fade*.15*line;
  `,paint:`
    vec2 p = vUp > .85 || vUp < -.85 ? vSite.xz : vec2(vSite.x+vSite.z,vSite.y);
    float dust = detailNoise(p,218.);
    float strip = vUp > .85 && abs(vSite.y-1.25)<.48 && vColor.r < .16 ? 1. : 0.;
    diffuseColor.rgb *= 1.+fade*(.09+.31*strip)*dust;
    roughnessFactor += fade*(.079*dust+.17*strip);
  `,concrete:`
    vec2 p = abs(vUp) > .85 ? vSite.xz : vec2(vSite.x+vSite.z,vSite.y);
    float sand = detailNoise(p,110.)*.28 + detailNoise(p,28.)*.13;
    diffuseColor.rgb *= 1.+fade*sand;
    roughnessFactor += fade*.15*sand;
  `,glass:`
    float grazing = 1.-abs(dot(normal,normalize(vViewPosition)));
    diffuseColor.a = mix(diffuseColor.a,min(.78,diffuseColor.a+.27*grazing*grazing),fade);
  `},A=class extends y{density=3};function uf(e,t){let n=new Map,r=(e,t,r)=>{let i=new A;t(i),n.set(e,i.build(r))},a=new A,o=e.forms.map((t,r)=>{let o=new A,s=new A;t.cab&&i(o,a.count?new A:a,s),f(o,s,t),T(o,t),m(o,t,ti),C(o,t);let c=o.build(D(t.cab)),l=e.near[r];return n.set(l.solid,c),n.set(l.glass,s.build()),new x(c,t.cab?at-nt:1/0)});n.set(e.screens,a.build()),r(e.wiper,re);for(let t of[`white`,`red`])r(e.lens[t],e=>ae(e,()=>ne(e,t,!1)));for(let t of[`cab`,`middle`,`wide`]){let r=new A,i=new A;R(r,i,t===`wide`?rt.wide:rt.width,t===`cab`),n.set(e.leaves[t].solid,r.build()),n.set(e.leaves[t].glass,i.build())}for(let n of[0,1])r(e.fine.bogie[n],e=>k(e,t,!!n,!0),D(!1)),r(e.fine.wheels[n],e=>u(e,t,!!n,!0));return r(e.pantograph.fine,e=>dt(e,!0)),r(e.joint,tn),r(e.lowJoint,cp),{sides:o,swap:n,dispose(){for(let e of n.values())e.dispose()}}}var df=(e,t)=>`
{
  float proximity = 1.0 - smoothstep(10., 29., length(vViewPosition));
  vec3 a = abs(vCarN);
  vec2 uv = a.y > max(a.z, a.x) ? vCar.xz : a.x > a.z ? vCar.zy : vCar.xy;
  vec4 rolls = texture2D(uGrain, uv * vec2(.63, 1.38));
  vec4 flecks = texture2D(uGrain, uv * 4.5);
  vec4 runs = texture2D(uGrain, uv * vec2(7., .67));
  vec2 dent = rolls.gb - .5;
  float grain = flecks.b - .5;
  // The clean enamel is a dielectric. Shape the reflected highlight, not
  // the paint colour. Keep the rubber and bare metal out of this layer.
  if (${e} && vSurf.y < .1) {
    coatRough = mix(coatRough, ${t} + dent.x*.034 + grain*.018, proximity);
    coatMetal = mix(coatMetal, .012, proximity);
    coatBump.xy += proximity * (dent * vec2(.006,.011) + (flecks.bg-.5)*.003);
  } else if (vSurf.y > .68) {
    // Turned wheel faces have circular rather than linear machining marks.
    float disc = 1. - smoothstep(.01, .024, abs(vSurf.x - .34));
    float r = length(vCar.xy);
    float lines = sin(2400.*r) * (1. - smoothstep(.0007,.0015,fwidth(r)));
    float groove = mix(flecks.r-.5, lines*.5, disc);
    coatRough = mix(coatRough, max(.135, vSurf.x - .045 + groove*.105), proximity);
    coatBump.x += groove*.025*proximity;
    diffuseColor.rgb *= 1. + (.09 * groove + .17 * disc)*proximity;
  } else if (vSurf.x > .63 && vSurf.y < .35) {
    float low = (1.-smoothstep(.83,1.18,vCar.y)) * step(vCar.y,1.2);
    // Dust on the recesses of the truck and on the apron. Keep tread,
    // rods, polished disc and sprung body above the apron clean.
    float grime = low * proximity * (.22 + .64 * rolls.g + .18 * runs.g);
    float box = 1. - smoothstep(1.3,1.58,abs(vCar.z));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.103,.072,.048)*(.53+flecks.g),
                           grime * (.16 + .34*box));
    diffuseColor.rgb *= 1. + proximity * (.08*grain + .12*dent.x) + .22*grime*box;
    coatRough += proximity * (.085*grain + grime*.04);
    coatBump.xy += (flecks.bg-.5)*(.024 + .06*low)*proximity;
  }
  // Rain runs down the roof slope toward the gutter, not over the clean side.
  if (vCar.y > 3.3 && vSurf.x >= .48 && vCarN.y > .3) {
    float wet = smoothstep(.42,.76,runs.g) * (.45 + .55*rolls.g);
    float rim = smoothstep(.85,1.35,abs(vCar.z));
    float roof = proximity * smoothstep(3.3,3.55,vCar.y);
    diffuseColor.rgb *= 1.-roof*(wet*(.055+.13*rim) + .085*dent.x);
    coatRough += roof*(.08*dent.x - .09*wet);
    coatBump.xy += roof * .028 * dent;
  }
}
`,ep=e=>`
  vec3 viewDir700 = normalize(vViewPosition);
  vec3 rayGlass = reflect(-viewDir700, normal);
  float heightGlass = (vec4(rayGlass,0.) * viewMatrix).y;
  float nearGlass = (1. - smoothstep(12.,29.,length(vViewPosition))) * (1.-vShelter);
  float grazing = pow(1.-clamp(dot(viewDir700, normal),0.,1.), 4.);
  totalSpecular += texture2D(uGlassSky,vec2(.5+heightGlass,.5)).rgb * nearGlass * (.035+${e}*grazing);
  diffuseColor.a = mix(diffuseColor.a, min(.87,diffuseColor.a+.09+.33*grazing), nearGlass);
`,tp=`
{
  vec4 hairline = texture2D(uGrain, gUv * vec2(.6, 6.4));
  vec4 stipple = texture2D(uGrain, gUv*3.);
  float metal = smoothstep(.22,.65,cabMetal);
  float hand = 1. - smoothstep(.3, 2.1, length(vViewPosition));
  if (kind > 5.5 || (kind > 2.5 && kind < 3.5)) {
    vec2 phase = gUv * vec2(3450., 2720.);
    float fade = 1. - smoothstep(1.3,3.,length(fwidth(phase)));
    vec2 yarn = sin(phase);
    diffuseColor.rgb *= 1. + (.15*yarn.x*yarn.y*fade + .14*(stipple.g-.5))*hand;
    bump.xy += .12*fade*yarn*hand;
    cabRough = mix(cabRough,.89,hand);
  } else {
    float line = mix(stipple.b,hairline.r,metal) - .5;
    cabRough = mix(cabRough, clamp(vSurf.x + line*.18 - metal*.06,.15,.9),hand);
    bump.xy += hand * vec2((stipple.b-.5)*.035, line*(.04+.055*metal));
    diffuseColor.rgb *= 1. + hand * (line*.11 + (stipple.g-.5)*.046);
  }
}
`,np=`
{
  vec2 p = vMapUv;
  vec2 pixels = p * vec2(textureSize(map, 0));
  vec2 fade = 1. - smoothstep(vec2(.23),vec2(.55), fwidth(pixels));
  vec2 bars = .5 + .5*cos(pixels*6.2831853);
  vec2 bezel = min(p, 1.-p);
  float edge = 1.-smoothstep(.0,.021,min(bezel.x,bezel.y));
  float facing = clamp(vPanel,0.,1.);
  diffuseColor.rgb *= (1.-.28*edge) * (1.-dot(fade*bars,vec2(.115,.09)));
  diffuseColor.rgb += vec3(.006,.008,.01) * (.5 + 3.*(1.-facing) + p.y*.5);
}
`,rp=`
{
  float reach = 1. - smoothstep(5., 20., length(vViewPosition));
  vec3 a = abs(vCarN);
  vec2 cloth = a.y > max(a.x,a.z) ? vCar.zx : a.x > a.z ? vCar.zy : vCar.xy;
  vec4 yarn = texture2D(uGrain,cloth*3.3);
  vec4 nap = texture2D(uGrain,cloth*1.25);
  vec2 thread = cloth*vec2(3290.,2780.);
  float aa = 1.-smoothstep(1.3,3.,length(fwidth(thread)));
  vec2 ridge = sin(thread);
  if (coatKind > 5.5 || (coatKind > 1.5 && coatKind < 2.5)) {
    // Fine transverse weft over a less regular warp, softened where the
    // oblique footprint spans more than a thread.
    float weft = aa*ridge.x*ridge.y;
    float fibre = .14*weft + .17*(yarn.b-.5) + .16*(nap.g-.5);
    diffuseColor.rgb *= 1. + reach*(fibre-.049);
    coatRough = mix(coatRough,.88 + .08*(yarn.a-.5),reach);
    coatBump.xy += reach * (.13*aa*ridge + .10*(yarn.gb-.5));
  } else if (coatKind > 4.5) {
    diffuseColor.rgb *= 1.+reach*.17*(yarn.g-.5);
    coatBump.xy += reach*.04*(yarn.ba-.5);
  } else if (coatKind < 1.5 && vSurf.z < .01) {
    float metal = smoothstep(.18,.7,coatMetal);
    float grain = mix(yarn.b,nap.r,metal)-.5;
    coatRough += reach*(.12*grain-.056*metal);
    coatBump.xy += reach*(yarn.gb-.5)*(.03+.045*metal);
    diffuseColor.rgb *= 1.+reach*(grain*.087);
  }
}
`;function ip(e,t,n){if(!e.includes(t))throw Error(`700T shader changed at `+t);return e.replace(t,n+`
`+t)}function ap(e){let t=e.customProgramCacheKey,n=e.onBeforeCompile,r=t.call(e),i=r.startsWith(`train-outside`)&&r.includes(`-700-horizon`),a=r.includes(`-700-horizon-clear`),o=r.includes(`-tinted`),s=r.startsWith(`cab-solid`)||r.startsWith(`cab-caps`),c=r.startsWith(`train-saloon-panes`),l=r.startsWith(`train-glass`)&&r.includes(`-700-portal`),u=e instanceof S&&e.map instanceof ue&&e.polygonOffset&&!e.fog&&(e.map.image.width===896||e.map.image.width===1024)&&e.map.image.width*3==e.map.image.height*4;if(!u&&(!(e instanceof ni)||!(i||s||l||c)))return;let d=a?df(`vSurf.x > .13 && vSurf.x < .21`,`min(.157, vSurf.x - .01)`):df(`vSurf.x > .17 && vSurf.x < .21`,`.157`);return e.onBeforeCompile=(t,r)=>{n.call(e,t,r);let a=t.fragmentShader;u?(t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying float vPanel;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPanel = abs(dot(normalize(-mvPosition.xyz), normalize(normalMatrix * normal)));`),a=a.replace(`#include <common>`,`#include <common>
varying float vPanel;`),a=ip(a,`#include <color_fragment>`,np)):l?(t.uniforms.uGlassSky={value:h()},a=a.replace(`#include <common>`,`#include <common>
uniform sampler2D uGlassSky;`),a=ip(a,`vec3 outgoingLight =`,ep(o?`.09`:`.28`))):a=ip(a,`float roughnessFactor = clamp(`,i?d:s?tp:rp),t.fragmentShader=a},e.customProgramCacheKey=()=>r+`-close700`,e.needsUpdate=!0,()=>{e.onBeforeCompile=n,e.customProgramCacheKey=t,e.needsUpdate=!0}}function op({fleet:e,frame:t}){let n=e.own;if(!(n instanceof s))throw Error(`Expected a 700T or a train built like it`);let r=n.stock.tip,i=(n.stock.sharper??uf)(n.kit,n.spec),a=function(e){let t=new Map,n=new d,r=e.stock.cars.map((n,r)=>{let i=new Map,a=e=>`${tt(n).cloth}${e.side}${e.spots.length}${n.business}`;if(!n.fit)for(let e of et(n))for(let t of e.banks)i.has(t)||i.set(t,[]),i.get(t).push(e.x);return Array.from(i,([i,o])=>{t.has(a(i))||t.set(a(i),function(e,t){let n=new oe,r=se(t),i=r.back.length-5;n.coat({c:tt(t).seam,rough:.89,grain:`cloth`});for(let{z:t,width:a}of e.spots)for(let e of[-1,1]){let[o,s]=dn[5],c=r.back.map(([n,c,,l],u)=>{let d=u>=i?r.wing*Math.min(1,(u-i+1)/2):0;return _(r,n,s*c+d,t+e*o*l*(a/2+.004))});ce(n,c,.0018,8),ce(n,r.cushion.map(([n,r,i])=>Q(n,rr+r+(i-r)*1.02,t+e*.8*(a/2-.002))),.0018,8),ce(n,r.back.map(([n,,i,o])=>_(r,n,-i,t+e*.86*o*(a/2+.004))),.0016,8)}return n.build()}(i,n));let s=new w(t.get(a(i)),e.rooms[r].mesh.material,o.length);return s.name=`700T upholstery`,s.visible=!1,{mesh:s,xs:o}})}),i=0;return{update(t,a){for(let o=0;o<r.length;o++){let s=a>0?o:r.length-o-1,c=e.chain.distance(s,t.x,t.y,t.z,it)<8;for(let{mesh:t,xs:l}of r[o])a!==i&&(e.cars[s].root.add(t),t.scale.z=a,l.forEach((e,r)=>t.setMatrixAt(r,n.makeTranslation(a*e,0,0))),t.instanceMatrix.needsUpdate=!0,t.computeBoundingSphere()),t.visible=c}i=a},dispose(){for(let e of r)for(let{mesh:t}of e)t.removeFromParent(),t.dispose();for(let e of t.values())e.dispose()}}}(n),o=new Set,c=[],l=[n,...e.others].filter(e=>e instanceof s&&e.spec.id===n.spec.id).map(e=>{let t=[];e.group.traverse(e=>{if(!(e instanceof g))return;let n=i.swap.get(e.geometry);n&&e instanceof w&&t.push([e,e.geometry,n]);for(let t of Array.isArray(e.material)?e.material:[e.material]){if(o.has(t))continue;o.add(t);let e=ap(t);e&&c.push(e)}});let n=!1;function a(r){if(n!==r){n=r,e.sides=r?i.sides:e.kit.sides;for(let[e,n,i]of t)e.geometry=r?i:n}}return{update(t){if(e.group.visible){for(let i=0;i<e.cars.length;i++)if(e.chain.distance(i,t.x,t.y,t.z,i===0?r:12.25,i===e.cars.length-1?r:12.25)<(n?29:26)){a(!0);return}}a(!1)},reset:()=>a(!1)}});return{update(e){for(let t of l)t.update(e);a.update(e,t.player.dir)},dispose(){for(let e of l)e.reset();for(let e of c)e();a.dispose(),i.dispose()}}}var sp=class{elapsed=0;sample(e){if(e<=33)return this.elapsed=0,!1;let t=this.elapsed;return this.elapsed+=e,t<8e3&&this.elapsed>=8e3}};function n(e){let t=new sp,n=op(e),r=ur(768,!0),i=function(e){let t=e.children.find(e=>e.name===`track`),n=[];for(let e of[`seat`,`sleeper`]){let r=(t?.children.filter(t=>t instanceof w&&t.name===e))?.at(-1);if(!r||Array.isArray(r.material))continue;let i=r.geometry,a=nf(e===`sleeper`).build();r.geometry=a,n.push(()=>{r.geometry=i,a.dispose()}),e===`seat`&&n.push(H(r.material,`rail`,e=>{let t=`totalEmissiveRadiance += vTint.rgb`,n=e.fragmentShader.includes(t)?t:`#include <emissivemap_fragment>`;if(!e.fragmentShader.includes(n))throw Error(`HSR track material changed`);e.fragmentShader=e.fragmentShader.replace(n,rf+`
`+n)}))}return()=>n.forEach(e=>e())}(e.world.scene),a=function(e){let t=e.children.find(e=>e.name===`stations`)?.children[0],n={value:new j},r={value:new F},i={value:new F},a={value:new F},s=function(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#f0ede6`,t.fillRect(0,0,512,256),t.fillStyle=`#322e2a`,t.textAlign=`center`,t.font=`bold 96px "Noto Sans TC", sans-serif`,t.fillText(`板橋`,256,130),t.font=`48px sans-serif`,t.fillText(`Banqiao`,256,203);let n=new ue(e);return n.colorSpace=p,n}(),c={value:new j},l,u,f=new Map,m,h;return{update(e){let p,_=302500;if(t)for(let n of t.children){let t=n.position.distanceToSquared(e);t<_&&sf[n.name]&&(p=n,_=t)}p!==m&&function(e){m=e,h?.dispose(),h=void 0,u?.dispose(),u=void 0,l?.dispose(),l=void 0;let t=e&&sf[e.name];if(!e||!t){n.value.set(0,0,0,0);return}r.value.setHex(t.colour);let p=an[e.name]??an.yunlin;i.value.setHex(ot[e.name]?.tint??p.tile),e.name===`tainan`?a.value.setHex(le):p.rows?a.value.setHex(p.rows.colour):a.value.setRGB(-1,-1,-1),c.value.fromArray(t.course??[0,0,0,0]),n.value.set(t.x,t.z,t.column,ot[e.name]?t.diagonal?2:-2:+!!t.diagonal),e.traverse(p=>{if(!(p instanceof g)||!(p.material instanceof ni))return;let m=p.material,_=m.name.replace(/^station /,``);_===`studs`&&!h&&(h=function(e){let t=new ei(.014,.022,.004,16,1);t.setDrawRange(0,144);let n=new $(new Float32Array(of*4),4),r=new $(new Float32Array(of*4),4);t.setAttribute(`bake`,n),t.setAttribute(`color`,r);let i=new ni({vertexColors:!0,roughness:.73});i.onBeforeCompile=e.material.onBeforeCompile,i.customProgramCacheKey=()=>`ultra-studs`;let a=new w(t,i,of);a.name=`400 mm tactile paving`,a.count=0,a.frustumCulled=!1,a.receiveShadow=!0,a.instanceMatrix.setUsage(o),e.add(a);let s=e.geometry.getIndex(),c=e.geometry.getAttribute(`position`),l=e.geometry.getAttribute(`uv`),u=e.geometry.getAttribute(`bake`),f=e.geometry.getAttribute(`color`),p=new P,m=new P,h=new P,g=new P,_=new P,v=new P,y=new P,b=new P,x=new d,S=new P,C=new P(1/0,0,0);return{update:function(t){if(e.worldToLocal(S.copy(t)),S.distanceToSquared(C)<.12)return;C.copy(S);let i=0;for(let e=0;e+5<s.count;e+=6){let t=s.getX(e),o=s.getX(e+4),d=s.getX(e+5),C=l.getX(o)<l.getX(d)?o:d;if(p.fromBufferAttribute(c,t),m.fromBufferAttribute(c,t+1).sub(p),S.distanceTo(p)>7+m.length())continue;h.fromBufferAttribute(c,C).sub(p);let w=l.getX(t),T=l.getX(t+1),E=l.getY(C)-l.getY(t),D=T-w;if(D<.001||E<.001)continue;v.crossVectors(m,h).normalize(),v.y<0&&v.negate(),_.copy(m).normalize(),y.crossVectors(_,v).normalize();let O=g.copy(S).sub(p).dot(m)/m.lengthSq()*D+w,k=Math.max(w,O-6),Q=Math.min(T,O+6);for(let e=Math.ceil(k/af-.5);(e+.5)*af<Q;e++){let o=((e+.5)*af-w)/D;for(let e=af/2;e+.022<=E&&i<of;e+=af){g.copy(p).addScaledVector(m,o).addScaledVector(h,e/E);let s=Math.min(1,(5.9-g.distanceTo(S))/1.6);if(!(s<=0)){x.makeBasis(_,v,y),x.scale(b.setScalar(s)).setPosition(g.addScaledVector(v,.0019*s)),a.setMatrixAt(i,x);for(let e=0;e<4;e++){let a=u.getComponent(t,e),s=u.getComponent(t+1,e);n.setComponent(i,e,a+(s-a)*o),r.setComponent(i,e,f.getComponent(t,e))}i++}}}}a.count=i;for(let e of[a.instanceMatrix,n,r])e.clearUpdateRanges(),e.addUpdateRange(0,i*e.itemSize),e.needsUpdate=!0},dispose(){a.removeFromParent(),a.dispose(),t.dispose(),i.dispose()}}}(p)),t.foldedSeats&&p.name===e.name+` near steel`&&!l&&(l=function(e){let t=e.geometry.getAttribute(`position`),n=e.geometry.getAttribute(`uv`),r=e.geometry.getAttribute(`bake`),i=[],a=new P,s=new P,c=new P(0,1,0),l=new P,u=Math.hypot(.38,.09);for(let e=0;e+7<t.count;e++){if(n.getX(e)!==0||Math.abs(n.getX(e+1)-.48)>1e-4||Math.abs(n.getY(e+2)-u)>1e-4||Math.abs(t.getY(e+2)-t.getY(e)-.38)>1e-4||Math.abs(n.getX(e+5)-.48)>1e-4||(s.fromBufferAttribute(t,e).sub(a.fromBufferAttribute(t,e+5)),Math.abs(s.length()-.015)>1e-4))continue;s.normalize();let r=new P().fromBufferAttribute(t,e).lerp(a.fromBufferAttribute(t,e+1),.5).addScaledVector(s,-.0075),o=new d().makeBasis(l.crossVectors(c,s),c,s).setPosition(r);i.push({at:r,matrix:o,vertex:e}),e+=7}if(!i.length)return;let f=function(){let e=new sr(dr()).color(0xbac0c4),t=[];for(let e of[-1,1]){let n=[];for(let t=0;t<=5;t++){let r=t*Math.PI/10,i=.352+.02*Math.sin(r);n.push([e*(.212+.02*Math.cos(r)),i,-i*.09/.38])}let r=[[e*.232,-.023,.057],[e*.232,-.022,.021],[e*.232,-.016,.005],[e*.232,-.006,0],...n];t.push(...e<0?r:r.reverse())}return e.tube(t,.008,12,!0),e.build(new Uint8Array(4*e.count))}(),p=new $(new Float32Array(4*i.length),4);f.setAttribute(`bake`,p);let m=new w(f,e.material,i.length);m.name=`Folded seat edging`,m.count=0,m.frustumCulled=!1,m.receiveShadow=!0,m.instanceMatrix.setUsage(o),e.add(m);let h=new P,g=new P(1/0,0,0);return{update(t){if(e.worldToLocal(h.copy(t)),g.distanceToSquared(h)<.36)return;g.copy(h);let n=0;for(let{at:e,matrix:t,vertex:a}of i)if(!(h.distanceToSquared(e)>400)){m.setMatrixAt(n,t);for(let e=0;e<4;e++)p.setComponent(n,e,r.getComponent(a,e));n++}m.count=n,n&&(m.instanceMatrix.needsUpdate=!0,p.needsUpdate=!0)},dispose(){m.removeFromParent(),m.dispose(),f.dispose()}}}(p)),t.casing&&p.name===e.name+` main steel`&&!u&&(u=function(e,t,n){let r=e.geometry,i=r.getAttribute(`uv`),a=r.getAttribute(`position`),o=r.getAttribute(`bake`),s=[];for(let r=0;r+28+1<a.count;r++){if(i.getX(r)!==0||i.getY(r)!==0||Math.abs(a.getY(r)-1.25)>.1)continue;let c=r+28,l=a.getY(r+1)-a.getY(r);if(l<3||Math.abs(i.getX(c)-2*Math.PI*.265)>1e-4)continue;let u=new P().fromBufferAttribute(a,r),d=new P().fromBufferAttribute(a,r+14),f=new P().fromBufferAttribute(a,r+2),p=u.clone().lerp(d,.5);if(Math.abs(u.distanceTo(p)-.265)>1e-4||Math.abs(f.distanceTo(p)-.265)>1e-4)continue;let m=u.clone().sub(p),h=f.sub(p),_=m.x*h.z-m.z*h.x<0,v=new sr(dr()),y=.266;n&&v.color(5723472).lathe(0,0,0,[[y,0],[y,.31],[.2655,.315]],84,!0),v.color(t).lathe(0,0,0,[[.2655,n?.315:0],[y,n?.32:.005],[y,l]],84,!0);let b=new Uint8Array(v.count*4);v.each((e,t,n,i)=>{let a=Math.atan2(_?-i:i,t)*14/(2*Math.PI);a<0&&(a+=14);let s=Math.min(13,Math.floor(a)),c=a-s;for(let t=0;t<4;t++){let i=e=>o.getComponent(e,t),a=e=>i(e)+(i(e+1)-i(e))*n/l,u=r+2*s;b[4*e+t]=Math.round(255*(a(u)*(1-c)+a(u+2)*c))}});let x=new g(v.build(b),e.material);x.name=`Round awning casing`,x.receiveShadow=!0,x.rotation.y=-Math.atan2(m.z,m.x),x.position.copy(p),e.add(x),s.push({mesh:x,centre:p}),r=c+1}let c=new P;return{update(t){e.worldToLocal(c.copy(t));for(let{mesh:e,centre:t}of s)e.visible=c.distanceToSquared(t)<841},dispose(){for(let{mesh:e}of s)e.removeFromParent(),e.geometry.dispose()}}}(p,t.casing,!!t.darkFoot));let v=lf[_];v&&!f.has(m)&&f.set(m,H(m,_,e=>{_===`tile`&&(e.uniforms.uPierName={value:s}),e.uniforms.uPaving=r,e.uniforms.uTile=i,e.uniforms.uBandTile=a,e.uniforms.uJoint=n,e.uniforms.uCourse=c,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSite; varying vec3 vPier;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSite = position; vPier = vec3(uv,normal.z);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+cf).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
            if (uJoint.x > 0. && length(vViewPosition) < 29.) {
              float fade = 1.-smoothstep(9.,29.,length(vViewPosition));
              ${v}
            }`)}))})}(p),h?.update(e),u?.update(e),l?.update(e)},dispose(){h?.dispose(),u?.dispose(),l?.dispose(),s?.dispose();for(let e of f.values())e()}}}(e.world.scene),s=tf(e.world.scene,r,t=>e.renderer.compile(t,e.camera,e.world.scene)),c=uu(e),l=cl(e),u=ra(e),f=oi(e),m=uo(e),h=sc(e,r,m?.shoulder),_=e.world.sky&&function(e,t){let n=e.panorama.material,r=n.fragmentShader,i=e.murk;n.fragmentShader=sn(td),n.needsUpdate=!0,e.murk=1;let a=n.uniforms.uHaze?.value,o=a?.y??1/900;return e.setClimate(function(e,t){return{tint:t,clear:{get heaps(){return function(e,t){return e<6||e>8?0:.28*Math.max(0,Math.min(1,(t-12)/2,(18-t)/2))}(du(),e())},get haze(){return ed(`clear`)},sheet:0,grey:.06,direct:1,wind:.45,shade:.33},cloudy:{heaps:0,sheet:.66,grey:.48,direct:.23,wind:.65,shade:.15,get haze(){return ed(`cloudy`)}},rain:{heaps:0,sheet:1,grey:1,direct:0,wind:1,shade:0,get haze(){return ed(`rain`)}}}}(t,(e,t,n)=>{let r=t===`clear`?Math.min(1,Math.max(0,(n-.025)/.2)):0;a&&(a.y=o+r*(.0025-o)),function(e,t,n){let r=Math.min(1,Math.max(0,(n-.025)/.2));if(r===0)return;let i=r*r*(3-2*r)*.84,a=t!==`clear`,o=t===`rain`?.43:1;for(let t=35;t<72;t++){let r=(t+.5)*2/72-1,s=Math.sin(r*Math.abs(r)*Math.PI/2),c=Math.exp(-11*Math.max(0,s-.02)),l=a?.32+.26*c:.115+.19*c,u=a?.485+.18*c:.315+.13*c,d=a?.67+.09*c:.535+.02*c;for(let r=0;r<48;r++){let a=4*(t*48+r),s=c*(1-r/47)**2*Math.max(0,.68-n),f=i*o;e[a]=I.toHalfFloat(I.fromHalfFloat(e[a])*(1-i)+(l+.75*s)*f),e[a+1]=I.toHalfFloat(I.fromHalfFloat(e[a+1])*(1-i)+(u+.38*s)*f),e[a+2]=I.toHalfFloat(I.fromHalfFloat(e[a+2])*(1-i)+(d+.1*s)*f)}}}(e,t,n)})),()=>{a&&(a.y=o),n.fragmentShader=r,n.needsUpdate=!0,e.murk=i,e.setClimate()}}(e.world.sky,()=>e.frame.conditions.hour),v=[(e,t)=>m?.update(e.position,t),(e,t)=>h?.update(e.position,t),(e,t)=>l?.update(e.position,t),(e,t)=>c?.update(e,t),(e,t)=>u?.update(e.position,t),(e,t)=>f?.update(e.position,t)],y=0;return{update(t=e.camera){let r=performance.now()+2,i=t.position;n.update(i),a.update(i);for(let e=0;e<v.length;e++){let n=performance.now();if(n>=r)break;v[(y+e)%v.length](t,Math.min(r,n+.55))}y=(y+1)%v.length,m?.traffic(i)},slow:e=>t.sample(e),dispose(){f?.dispose(),u?.dispose(),m?.dispose(),h?.dispose(),l?.dispose(),c?.dispose(),_?.(),s(),a.dispose(),i(),n.dispose()}}}function lp(e){return[...e].sort((e,t)=>e-t)[Math.ceil(e.length*.95)-1]??1/0}var up=1e3;async function r(e,t,n){let{renderer:r,fleet:i,world:a,frame:o}=e,s=r.getContext(),c=e.camera.clone(),l=(e,t,n)=>i.own.toWorld(0,new P(e,t,n),new P);c.position.copy(l(18.5,2.9,3.6)),c.aspect=16/9,c.fov=50,c.lookAt(l(12.2,2,0)),c.updateProjectionMatrix(),c.updateMatrixWorld();let u=new ul(1920,1080,{samples:Math.min(4,r.capabilities.maxSamples)}),d=new Uint8Array(4),f={...o,dt:0},p=()=>{let e=r.getRenderTarget(),n=performance.now();try{a.update(f,c),t.update(c),r.setRenderTarget(u),r.render(a.scene,c),r.readRenderTargetPixels(u,960,540,1,1,d)}finally{r.setRenderTarget(e)}return performance.now()-n};try{p();let e=[],t=performance.now();for(;performance.now()-t<3200;){if(!n()||s.isContextLost()||document.hidden)return null;let r=p();performance.now()-t>up&&e.push(r),await new Promise(e=>requestAnimationFrame(e))}return n()&&!s.isContextLost()?lp(e):null}finally{u.dispose(),s.isContextLost()||a.update(f,e.camera)}}export{r as measure,n as prepare};