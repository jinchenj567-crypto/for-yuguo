var Ze=Object.defineProperty;var Ne=(e,r,t)=>r in e?Ze(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var W=(e,r,t)=>Ne(e,typeof r!="symbol"?r+"":r,t);(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const i of n.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function t(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(s){if(s.ep)return;s.ep=!0;const n=t(s);fetch(s.href,n)}})();function G(e,r,t,o,s,n=!1){const i=o/s,d=[];for(let l=0;l<s;l++){const y=r+i*(l+.5),h=l%2===0!==n,c=h?e:e+t,g=h?e+t:e;for(let p=0;p<=6;p++){const m=p/6;d.push([c+(g-c)*m,y+Math.sin(m*Math.PI*2+l)*i*.12])}}return{strokes:[d],width:i*1.6}}function at(e,r){return{strokes:e.map(t=>[t]),width:r}}function Oe(e){const r=[];let t=0;const o=Math.max(2,e.width/3);for(const s of e.strokes){if(s.length===1){r.push({x:s[0][0],y:s[0][1],d:t,start:!0}),t+=e.width*.9;continue}for(let n=0;n<s.length;n++){const[i,d]=s[n];if(n===0){r.push({x:i,y:d,d:t,start:!0});continue}const[l,y]=s[n-1],h=Math.hypot(i-l,d-y),c=Math.max(1,Math.ceil(h/o));for(let g=1;g<=c;g++)t+=h/c,r.push({x:l+(i-l)*g/c,y:y+(d-y)*g/c,d:t,start:!1})}}return{nodes:r,total:Math.max(t,1e-6),width:e.width}}function Ie(e,r){const t=Math.min(1,Math.max(0,r))*e.total,o=e.nodes;let s=0,n=o.length-1;for(;s<n;){const y=s+n+1>>1;o[y].d<=t?s=y:n=y-1}const i=o[s],d=o[Math.min(s+1,o.length-1)];if(d.start||d.d===i.d)return[i.x,i.y];const l=(t-i.d)/(d.d-i.d);return[i.x+(d.x-i.x)*l,i.y+(d.y-i.y)*l]}function Ue(e,r){const[t,o,s,n]=r,i=Math.min(.5,512/Math.max(s,n)),d=document.createElement("canvas");d.width=Math.max(2,Math.ceil(s*i)),d.height=Math.max(2,Math.ceil(n*i));const l=d.getContext("2d");l.fillStyle="#fff",l.fillRect(0,0,d.width,d.height),l.scale(i,i),l.translate(-t,-o),l.lineCap="round",l.lineJoin="round",l.lineWidth=e.width;const y=c=>{const g=Math.round(c/e.total*250);return`rgb(${g},${g},${g})`},h=e.nodes;for(let c=h.length-1;c>=0;c--){const g=h[c],p=h[c+1];p&&!p.start?(l.strokeStyle=y(g.d),l.beginPath(),l.moveTo(g.x,g.y),l.lineTo(p.x,p.y),l.stroke()):g.start&&(!p||p.start)&&(l.fillStyle=y(g.d),l.beginPath(),l.arc(g.x,g.y,e.width/2,0,Math.PI*2),l.fill())}return d}const Ve=4.4,A=e=>e+Ve,Ge=8.9,Y=e=>A(e)+Ge,Z={sketch:[.5,A(6.6)],star:Y(23.5),snow:[Y(24),Y(26.5)],sleigh:Y(27.4),title:Y(26),name:Y(28.5),done:Y(30.2)},oe={sky:[A(6.8),2.6],clouds:[A(9),1],moon:[A(9.5),.6],moonGlow:[A(10),1.2],hills:[A(9.7),.9],townL:[A(10.4),1.2],townR:[A(11.4),1.2],roofs:[A(12.4),.7],ground:[A(12.8),1],groundShade:[A(13.7),.8],treeFoot:[A(14.2),.4],tier0:[A(14.5),.6],tier1:[A(15),.7],tier2:[A(15.6),.8],tier3:[A(16.3),.9],lamp:[A(16),.6],bench:[A(16.5),.6],mailbox:[A(17),.6],snowman:[A(17.4),.6],gifts:[A(17.3),.7],footprints:[A(17.2),1.2],couple:[A(18.4),.7],needles:[A(19.2),1.6],snowCaps:[A(20.8),1.4],ribbon:[A(22.2),1.4],garland:[A(23.6),1.2],baubles:[A(24.8),2],bows:[A(26.8),1.2],ornStars:[A(28),1],windows:[A(29),1.4],branchL:[A(30.2),.8],branchR:[A(30.6),.8],star:[A(31.4),.8],starGlow:[Z.star,.35],warmth:[Z.star,1.8],goldSpatter:[Z.star,.9],skyStars:[Z.star+.4,2.4],treeLights:[Y(23.6),2.6],windowsLit:[Y(24.2),3],windowsGlow:[Y(24.2),3],lampLit:[Y(24.6),.8],lampGlow:[Y(24.6),1.2],mailGlow:[Z.done,.1]},V=(e,r,t,o=!1)=>`transform="translate(${e} ${r}) scale(${o?-t:t} ${t})"`,De=`
  <ellipse cx="0" cy="3" rx="62" ry="8" fill="#8f9cc4" opacity="0.35" filter="url(#wc)" />
  <g filter="url(#wc)">
    <!-- him -->
    <path fill="#2e3550" d="M-37 -40 H-13 V-2 H-37 Z" />
    <path fill="#3e4f7a" d="M-46 -38 L-41 -92 Q-26 -106 -11 -92 L-5 -38 Z" />
    <path fill="#4a3426" d="M-38 -108 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0" />
    <path fill="#c8473b" d="M-40 -96 Q-26 -88 -11 -96 L-12 -90 Q-26 -82 -40 -90 Z" />
    <path fill="#c8473b" d="M-21 -92 L-13 -66 L-19 -64 L-27 -90 Z" />
    <!-- her -->
    <path fill="#4a3a3a" d="M14 -34 H30 V-2 H14 Z" />
    <path fill="#5a3a28" d="M10 -98 Q22 -114 36 -98 L39 -66 Q24 -60 8 -66 Z" />
    <path fill="#c9846f" d="M7 -34 L12 -84 Q24 -95 36 -84 L44 -34 Z" />
    <path fill="#efe2c8" d="M11 -88 Q24 -80 37 -88 L36 -82 Q24 -75 12 -82 Z" />
    <path fill="#f4ede0" d="M10 -100 Q23 -124 37 -100 Z" />
    <circle cx="23.5" cy="-121" r="5.5" fill="#f4ede0" />
    <!-- their hands, meeting -->
    <path fill="none" stroke="#3e4f7a" stroke-width="8" stroke-linecap="round" d="M-9 -86 Q-4 -72 -2 -60" />
    <path fill="none" stroke="#c9846f" stroke-width="7" stroke-linecap="round" d="M11 -80 Q6 -68 2 -60" />
    <circle cx="0" cy="-58" r="5" fill="#c8473b" />
  </g>
  <g filter="url(#ink)" fill="none" stroke="#2f2418" stroke-width="1.2" opacity="0.5">
    <path d="M-46 -38 L-41 -92 Q-26 -106 -11 -92 L-5 -38 Z" />
    <path d="M7 -34 L12 -84 Q24 -95 36 -84 L44 -34 Z" />
    <path d="M10 -100 Q23 -124 37 -100" />
  </g>`,Qe=`
  <ellipse cx="0" cy="3" rx="34" ry="6" fill="#8f9cc4" opacity="0.3" filter="url(#wc)" />
  <g filter="url(#wc)">
    <path fill="#2f3247" d="M-12 0 Q-10 -18 -5 -24 V-262 H5 V-24 Q10 -18 12 0 Z" />
    <path fill="#2f3247" d="M-20 -262 H20 L15 -268 H-15 Z" />
    <path fill="#e9d8a8" d="M-14 -268 L-17 -300 H17 L14 -268 Z" />
    <path fill="#2f3247" d="M-22 -300 L0 -318 L22 -300 Z" />
    <path fill="#fbf6ea" d="M-24 -301 Q-12 -316 0 -320 Q12 -316 24 -301 Q12 -306 0 -308 Q-12 -306 -24 -301 Z" />
  </g>
  <g filter="url(#ink)" fill="none" stroke="#2f2418" stroke-width="1.4" opacity="0.6">
    <path d="M-14 -268 L-17 -300 H17 L14 -268 Z M0 -268 V-300" />
    <path d="M5 -240 Q26 -246 24 -228 Q22 -218 14 -222" />
  </g>`,Be='<path filter="url(#wc)" fill="#f7c65e" d="M-14 -268 L-17 -300 H17 L14 -268 Z" />',We=`
  <circle cx="0" cy="-284" r="78" fill="url(#warm)" />
  <ellipse cx="0" cy="0" rx="90" ry="18" fill="url(#warm)" opacity="0.55" />`,qe=`
  <ellipse cx="70" cy="4" rx="80" ry="7" fill="#8f9cc4" opacity="0.3" filter="url(#wc)" />
  <g filter="url(#wc)">
    <path fill="#6b4a32" d="M6 -40 H134 V-33 H6 Z M8 -72 H132 V-66 H8 Z M8 -58 H132 V-52 H8 Z" />
    <path fill="#3a2a20" d="M12 -33 H18 V0 H12 Z M122 -33 H128 V0 H122 Z M14 -72 H19 V-40 H14 Z M121 -72 H126 V-40 H121 Z" />
    <path fill="#fbf6ea" d="M4 -40 Q20 -50 40 -44 Q70 -52 100 -45 Q120 -50 136 -40 Z" />
    <path fill="#fbf6ea" d="M6 -72 Q30 -80 60 -75 Q100 -82 134 -72 Z" />
  </g>
  <g filter="url(#ink)" fill="none" stroke="#2f2418" stroke-width="1.2" opacity="0.5">
    <path d="M6 -40 H134 V-33 H6 Z M8 -72 H132 V-66 H8 Z" />
  </g>`,Xe=`
  <ellipse cx="4" cy="3" rx="58" ry="9" fill="#8f9cc4" opacity="0.35" filter="url(#wc)" />
  <g filter="url(#wc)">
    <circle cx="0" cy="-44" r="46" fill="#fcfaf3" />
    <path fill="#b9c4e0" opacity="0.5" d="M30 -78 Q52 -44 30 -6 Q40 -44 18 -82 Z" />
    <circle cx="0" cy="-112" r="29" fill="#fcfaf3" />
    <path fill="#b9c4e0" opacity="0.5" d="M18 -134 Q34 -112 18 -88 Q24 -112 10 -136 Z" />
    <path fill="#c8473b" d="M-26 -90 Q0 -78 26 -90 L24 -80 Q0 -70 -24 -80 Z" />
    <path fill="#c8473b" d="M10 -82 L22 -52 L14 -50 L4 -80 Z" />
    <path fill="#c8473b" d="M-26 -126 Q0 -164 26 -126 Q0 -132 -26 -126 Z" />
    <path fill="#f4ede0" d="M-27 -128 Q0 -136 27 -128 L26 -121 Q0 -128 -26 -121 Z" />
    <circle cx="0" cy="-154" r="7" fill="#f4ede0" />
    <path fill="#e3863b" d="M-2 -110 L22 -106 L-2 -103 Z" />
  </g>
  <g fill="#2a2420">
    <circle cx="-10" cy="-117" r="3" /><circle cx="8" cy="-118" r="3" />
    <circle cx="0" cy="-58" r="3.5" /><circle cx="0" cy="-40" r="3.5" /><circle cx="0" cy="-22" r="3.5" />
  </g>
  <g filter="url(#ink)" fill="none" stroke="#3a2a1e" stroke-width="2.4" stroke-linecap="round" opacity="0.8">
    <path d="M-40 -64 L-78 -92 M-64 -82 L-70 -100 M-62 -80 L-82 -80" />
    <path d="M40 -64 L76 -88 M62 -79 L70 -96" />
  </g>`,je=`
  <ellipse cx="6" cy="3" rx="44" ry="7" fill="#8f9cc4" opacity="0.35" filter="url(#wc)" />
  <g filter="url(#wc)">
    <path fill="#6b4a32" d="M-5 0 V-112 H7 V0 Z" />
    <path fill="#c8473b" d="M-42 -112 V-150 Q-42 -176 -16 -176 H34 Q58 -176 58 -150 V-112 Z" />
    <path fill="#a8382f" d="M-42 -112 V-150 Q-42 -176 -24 -176 Q-30 -150 -30 -112 Z" />
    <path fill="#fbf6ea" d="M-46 -160 Q-30 -186 0 -182 Q36 -188 62 -158 Q40 -172 0 -170 Q-28 -172 -46 -160 Z" />
    <path fill="#e2a94a" d="M50 -132 V-196 H55 V-132 Z" />
    <path fill="#e8b448" d="M55 -196 H80 L74 -186 L80 -176 H55 Z" />
  </g>
  <g filter="url(#ink)" fill="none" stroke="#2f2418" stroke-width="1.3" opacity="0.55">
    <path d="M-42 -112 V-150 Q-42 -176 -16 -176 H34 Q58 -176 58 -150 V-112 Z" />
    <path d="M-30 -112 Q-30 -150 -24 -176" />
  </g>`;function re(e){let r=e;const t=()=>(r=r*16807%2147483647)/2147483647;let o="",s="";const n=[[-20,-10,120,40,250,70],[-20,20,70,100,150,170],[-10,-20,170,10,320,18]];for(const[d,l,y,h,c,g]of n){s+=`<path d="M${d} ${l} Q${y} ${h} ${c} ${g}" />`;for(let p=0;p<26;p++){const m=.08+p/26*.9,v=(1-m)*(1-m)*d+2*(1-m)*m*y+m*m*c,k=(1-m)*(1-m)*l+2*(1-m)*m*h+m*m*g,$=22*(1-m*.5);for(const S of[-1,1]){const M=Math.atan2(g-l,c-d)+S*(.9+t()*.4);o+=`<path d="M${v.toFixed(1)} ${k.toFixed(1)} l${(Math.cos(M)*$).toFixed(1)} ${(Math.sin(M)*$).toFixed(1)}" />`}}}const i=(d,l,y)=>`<path transform="translate(${d} ${l}) rotate(${y})" d="M0 0 C6 -8 12 -6 16 -12 C18 -6 24 -6 28 -10 C28 -4 34 -2 40 -2 C34 2 28 2 28 8 C24 4 18 4 16 10 C12 4 6 6 0 0 Z" />`;return`
    <g filter="url(#wc)" fill="none" stroke="#2c6e4a" stroke-width="3.4" stroke-linecap="round" opacity="0.85">${o}</g>
    <g filter="url(#wc)" fill="none" stroke="#9cc985" stroke-width="1.6" stroke-linecap="round" opacity="0.5" transform="translate(-3 -2)">${o}</g>
    <g filter="url(#ink)" fill="none" stroke="#3a2a1e" stroke-width="2" opacity="0.7">${s}</g>
    <g filter="url(#wc)" fill="#2f6a46">${i(140,64,10)}${i(146,70,70)}${i(132,70,140)}</g>
    <g filter="url(#wc)" fill="#c8473b"><circle cx="140" cy="72" r="7" /><circle cx="152" cy="76" r="6" /><circle cx="144" cy="83" r="6.5" /></g>`}const Ye=`
  <g filter="url(#ink)" fill="#26335c" opacity="0.88">
    <path d="M-60 -4 L-58 -22 L-26 -22 Q-18 -32 -10 -22 L-8 -4 Z" />
    <circle cx="-40" cy="-29" r="6" />
    <path d="M-46 -24 Q-40 -38 -32 -24 Z" fill="#a8382f" />
    ${[0,1,2].map(e=>{const r=14+e*34;return`<ellipse cx="${r}" cy="-16" rx="12" ry="5" />
        <path d="M${r+9} -18 L${r+15} -28 L${r+20} -27 L${r+14} -16 Z" />
        <path d="M${r+15} -28 l-3 -7 m3 7 l3 -8 m-1 4 l4 -2" stroke="#26335c" stroke-width="1.6" fill="none" />
        <path d="M${r-8} -14 l-5 9 M${r-4} -14 l2 9 M${r+4} -14 l-3 9 M${r+8} -14 l4 9" stroke="#26335c" stroke-width="2" fill="none" />`}).join("")}
  </g>
  <path filter="url(#ink)" d="M-66 0 Q-62 4 -40 4 H-8 Q0 4 2 -2" fill="none" stroke="#d9a441" stroke-width="2.2" stroke-linecap="round" />
  <path filter="url(#ink)" d="M-10 -14 Q20 -10 92 -18" fill="none" stroke="#d9a441" stroke-width="1" opacity="0.8" />`,ye=7.5,Ut=Z.sleigh,$e=42;function xe(e,r){if(r<Ut)return null;const t=(r-Ut)%$e/ye;if(t>1)return null;const o=e.portrait?520:760,s=e.moon[0]-o*.3+o*t,n=e.moon[1]+70-Math.sin(t*Math.PI)*70-t*30;return[s,n]}function ze(e){const{W:r,H:t,portrait:o,groundY:s,cx:n}=e,i=1.25,d=o?[n+175,s+255]:[n+Math.min(320,r*.21),s+158],l=o?[70,s+120]:[r*.13,s+128],y=o?[285,s+335]:[r-Math.max(125,r*.12),s+135],h=o?.95:1,c=o?.95:1,g=o?[110,s+345]:[l[0]-85,s+150],p=o?.95:.85,m=[g[0]-50*p,g[1]-200*p,135*p,205*p],v=[];if(v.push({name:"lamp",box:[l[0]-100*h,l[1]-330*h,200*h,345*h],blend:"normal",body:`<g ${V(l[0],l[1],h)}>${Qe}</g>`,reveal:{kind:"brush",spec:G(l[0]-30*h,l[1]-325*h,60*h,330*h,5)},t0:5,dur:1.2,rough:.25,soft:.06}),!o){const E=[l[0]+40,l[1]+6];v.push({name:"bench",box:[E[0]-20,E[1]-90,180,110],blend:"normal",body:`<g ${V(E[0],E[1],1)}>${qe}</g>`,reveal:{kind:"brush",spec:G(E[0],E[1]-80,140,85,2)},t0:5.6,dur:1,rough:.3})}v.push({name:"mailbox",box:[g[0]-60*p,g[1]-205*p,150*p,215*p],blend:"normal",body:`<g ${V(g[0],g[1],p)}>${je}</g>`,reveal:{kind:"brush",spec:G(g[0]-50*p,g[1]-200*p,135*p,205*p,3)},t0:5.4,dur:1.1,rough:.3}),v.push({name:"snowman",box:[y[0]-100*c,y[1]-175*c,200*c,190*c],blend:"normal",body:`<g ${V(y[0],y[1],c)}>${Xe}</g>`,reveal:{kind:"brush",spec:G(y[0]-60*c,y[1]-170*c,120*c,175*c,3)},t0:6,dur:1.3,rough:.35});const k=[],$=[],S=[d[0]-(o?150:330),t+12],M=[S[0]+40,d[1]+(t-d[1])*.6],_=[d[0]-70,d[1]+30],U=[d[0]-4,d[1]+6],z=(E,I)=>(1-E)**3*S[I]+3*(1-E)**2*E*M[I]+3*(1-E)*E*E*_[I]+E**3*U[I],H=11;for(let E=0;E<H;E++){const I=E/H,D=z(I,0),Mt=z(I,1),T=z(I+.01,0)-D,O=z(I+.01,1)-Mt,P=Math.hypot(T,O)||1,X=-O/P,it=T/P,vt=Math.atan2(O,T)*180/Math.PI+90,Lt=(9-I*3.5)*i*.8;for(const[ct,gt]of[[-1,E%2],[1,(E+1)%2]]){const ft=D+X*ct*13*i+X*(gt?4:-4),dt=Mt+it*ct*13*i+it*(gt?4:-4);k.push([ft,dt]),$.push(`<ellipse cx="${ft.toFixed(1)}" cy="${dt.toFixed(1)}" rx="${(Lt*.5).toFixed(1)}" ry="${Lt.toFixed(1)}" transform="rotate(${vt.toFixed(0)} ${ft.toFixed(1)} ${dt.toFixed(1)})" />`)}}v.push({name:"footprints",box:[Math.min(S[0],U[0])-40,U[1]-30,Math.abs(U[0]-S[0])+120,t-U[1]+60],blend:"multiply",body:`<g fill="#8f9cc4" opacity="0.55" filter="url(#wc)">${$.join("")}</g>`,reveal:{kind:"brush",spec:{strokes:k.map(E=>[E]),width:16*i}},t0:0,dur:1}),v.push({name:"couple",box:[d[0]-75*i,d[1]-135*i,150*i,150*i],blend:"normal",body:`<g ${V(d[0],d[1],i)}>${De}</g>`,reveal:{kind:"brush",spec:G(d[0]-55*i,d[1]-130*i,110*i,135*i,3)},t0:8.9,dur:1.1,rough:.3,soft:.08});const rt=[{name:"lampLit",box:[l[0]-30*h,l[1]-310*h,60*h,50*h],blend:"normal",body:`<g ${V(l[0],l[1],h)}>${Be}</g>`,reveal:{kind:"radial",c:[l[0],l[1]-284*h],r:30},t0:10,dur:.5,rough:.3},{name:"lampGlow",box:[l[0]-100*h,l[1]-370*h,200*h,395*h],blend:"screen",body:`<g ${V(l[0],l[1],h)}>${We}</g>`,reveal:{kind:"radial",c:[l[0],l[1]-284*h],r:400},t0:10,dur:.8,rough:.2,alpha:E=>.85+.08*Math.sin(E*3.1)*Math.sin(E*1.7)}];rt.push({name:"mailGlow",box:[g[0]-110*p,g[1]-260*p,230*p,200*p],blend:"screen",body:`<g ${V(g[0],g[1],p)}><ellipse cx="10" cy="-160" rx="90" ry="70" fill="url(#warm)" /></g>`,reveal:{kind:"radial",c:[g[0],g[1]-150*p],r:1e9},t0:13.2,dur:.1,alpha:E=>E<Z.done?0:Math.min(1,(E-Z.done)/1.5)*(.25+.35*(.5+.5*Math.sin(E*2.4)))});const N=o?.8:1,F=[{name:"branchL",box:[0,0,360*N,220*N],blend:"normal",body:`<g ${V(0,0,N)}>${re(11)}</g>`,reveal:{kind:"radial",c:[0,0],r:360*N},t0:7.2,dur:1.2,rough:.3},{name:"branchR",box:[r-360*N,0,360*N,220*N],blend:"normal",body:`<g ${V(r,0,N,!0)}>${re(29)}</g>`,reveal:{kind:"radial",c:[r,0],r:360*N},t0:7.4,dur:1.2,rough:.3}],K=o?.9:1,nt={name:"sleigh",box:[-75*K,-45*K,180*K,58*K],blend:"normal",body:`<g ${V(0,0,K)}>${Ye}</g>`,reveal:{kind:"radial",c:[0,0],r:1e9},t0:-10,dur:.1,move:E=>xe(e,E),alpha:E=>{const I=(E-Ut)%$e/ye;return Math.min(1,I*8,(1-I)*8)}},q=(E,I,D)=>`M${E-D} ${I} a${D} ${D} 0 1 0 ${2*D} 0 a${D} ${D} 0 1 0 ${-2*D} 0`,J=[{d:"M-12 0 Q-10 -18 -5 -24 V-262 H5 V-24 Q10 -18 12 0",tf:V(l[0],l[1],h)},{d:"M-14 -268 L-17 -300 H17 L14 -268 Z M-22 -300 L0 -318 L22 -300",tf:V(l[0],l[1],h)},...o?[]:[{d:"M6 -40 H134 V-33 H6 Z M8 -72 H132 V-66 H8 Z M15 -33 V0 M125 -33 V0",tf:V(l[0]+40,l[1]+6,1)}],{d:"M-42 -112 V-150 Q-42 -176 -16 -176 H34 Q58 -176 58 -150 V-112 Z M0 -112 V0 M52 -132 V-196 H80 L74 -186 L80 -176 H55",tf:V(g[0],g[1],p)},{d:q(0,-44,46)+" "+q(0,-112,29),tf:V(y[0],y[1],c)},{d:"M-46 -38 L-41 -92 Q-26 -106 -11 -92 L-5 -38 Z "+q(-25,-108,13),tf:V(d[0],d[1],i)},{d:"M7 -34 L12 -84 Q24 -95 36 -84 L44 -34 Z M10 -100 Q23 -124 37 -100 Z",tf:V(d[0],d[1],i)}];return{fg:v,lit:rt,corners:F,sleigh:nt,mailbox:m,sketch:J}}function xt(e){let r=e%2147483647;return r<=0&&(r+=2147483646),()=>(r=r*16807%2147483647)/2147483647}const Ke=`
  <filter id="wc" x="-20%" y="-20%" width="140%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed="3" result="warp" />
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="22" xChannelSelector="R" yChannelSelector="G" result="shape" />
    <feGaussianBlur in="shape" stdDeviation="1.4" result="soft" />
    <feMorphology in="soft" operator="erode" radius="4" result="inner" />
    <feGaussianBlur in="inner" stdDeviation="5" result="innerSoft" />
    <feComposite in="soft" in2="innerSoft" operator="arithmetic" k1="0" k2="1.35" k3="-0.55" k4="0" result="rimmed" />
    <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="7" result="grain" />
    <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.55 0.62" result="grainA" />
    <feComposite in="grainA" in2="soft" operator="in" result="grainIn" />
    <feComposite in="rimmed" in2="grainIn" operator="out" />
  </filter>
  <filter id="wcBig" x="-20%" y="-20%" width="140%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.008" numOctaves="4" seed="11" result="warp" />
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="60" xChannelSelector="R" yChannelSelector="G" result="shape" />
    <feGaussianBlur in="shape" stdDeviation="3" result="soft" />
    <feTurbulence type="fractalNoise" baseFrequency="0.005" numOctaves="3" seed="21" result="bloom" />
    <feColorMatrix in="bloom" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.55 1.12" result="bloomA" />
    <feComposite in="soft" in2="bloomA" operator="in" />
  </filter>
  <filter id="wcText" x="-10%" y="-20%" width="120%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="8" result="warp" />
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="5" xChannelSelector="R" yChannelSelector="G" result="shape" />
    <feGaussianBlur in="shape" stdDeviation="0.5" result="soft" />
    <feMorphology in="soft" operator="erode" radius="1.2" result="inner" />
    <feGaussianBlur in="inner" stdDeviation="1.6" result="innerSoft" />
    <feComposite in="soft" in2="innerSoft" operator="arithmetic" k1="0" k2="1.3" k3="-0.45" k4="0" result="rimmed" />
    <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="17" result="grain" />
    <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.5 0.55" result="grainA" />
    <feComposite in="grainA" in2="soft" operator="in" result="grainIn" />
    <feComposite in="rimmed" in2="grainIn" operator="out" />
  </filter>
  <filter id="ink" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="5" result="w" />
    <feDisplacementMap in="SourceGraphic" in2="w" scale="3" xChannelSelector="R" yChannelSelector="G" />
  </filter>
  <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="14" /></filter>
  <filter id="paper" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="4" result="fine" />
    <feColorMatrix in="fine" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.48  0 0 0 0 0.38  0 0 0 -0.9 0.62" result="fibres" />
    <feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="2" seed="9" result="tone" />
    <feColorMatrix in="tone" type="matrix" values="0 0 0 0 0.62  0 0 0 0 0.52  0 0 0 0 0.40  0 0 0 -1.3 0.75" result="blot" />
    <feMerge><feMergeNode in="blot" /><feMergeNode in="fibres" /></feMerge>
  </filter>
  <radialGradient id="warm" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#ffd977" stop-opacity="0.95" />
    <stop offset="1" stop-color="#ffb347" stop-opacity="0" />
  </radialGradient>
`;function ne(e,r){const[t,o,s,n]=e.box,i=Math.max(1,Math.round(s*r)),d=Math.max(1,Math.round(n*r));return{pw:i,ph:d,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${d}" viewBox="${t} ${o} ${s} ${n}" preserveAspectRatio="none"><defs>${Ke}</defs>${e.body}</svg>`}}const se=[["#5b6a9b","M70 700 V560 L130 505 L190 560 V700 Z"],["#6e7aa8","M180 700 V590 L240 540 L300 590 V700 Z"],["#4f5d8c","M290 700 V535 L330 470 L370 535 V700 Z"],["#7d87b1","M360 705 V600 L415 555 L470 600 V705 Z"]],ie=[["#6e7aa8","M980 705 V595 L1040 545 L1100 595 V705 Z"],["#4f5d8c","M1090 705 V540 L1135 470 L1180 540 V705 Z"],["#5b6a9b","M1170 705 V575 L1240 515 L1310 575 V705 Z"],["#7d87b1","M1300 705 V610 L1360 565 L1420 610 V705 Z"]],Je=["M62 566 L130 500 L198 566 L186 572 L130 520 L74 572 Z","M172 596 L240 535 L308 596 L296 601 L240 553 L184 601 Z","M282 540 L330 464 L378 540 L366 544 L330 486 L294 544 Z","M352 606 L415 549 L478 606 L466 611 L415 567 L364 611 Z"],to=["M972 601 L1040 540 L1108 601 L1096 606 L1040 558 L984 606 Z","M1082 545 L1135 464 L1188 545 L1176 549 L1135 486 L1094 549 Z","M1162 581 L1240 509 L1318 581 L1306 586 L1240 528 L1174 586 Z","M1292 616 L1360 559 L1428 616 L1416 621 L1360 577 L1304 621 Z"],ae=[[152,500,14,60],[440,552,12,52]],le=[[1066,535,13,60],[1272,506,14,56]],eo=[[156,664,18,36],[264,668,18,32],[344,670,16,30],[432,672,18,30]],oo=[[1064,668,18,34],[1152,670,16,32],[1274,666,18,36],[1386,674,16,30]],St=[[116,596,28,30],[228,622,24,26],[320,576,20,28],[404,628,22,24]],Rt=[[1028,628,24,26],[1124,586,22,30],[1226,606,28,30],[1348,638,22,24]],st=[[170,360,130],[290,500,195],[420,620,250],[540,712,300]];function bt(e,r,t){const o=Math.round(t/34);let s=`M0 ${e} C${t*.18} ${e+(r-e)*.35} ${t*.6} ${r-40} ${t} ${r}`;for(let n=1;n<=o;n++){const i=t-2*t*(n-1)/o,d=t-2*t*n/o;s+=` Q${((i+d)/2).toFixed(1)} ${r+22+n%2*8} ${d.toFixed(1)} ${r-4}`}return s+=` C${-t*.6} ${r-40} ${-t*.18} ${e+(r-e)*.35} 0 ${e} Z`,s}const wt=(e,r,t)=>{let o="";for(let s=0;s<10;s++){const n=-Math.PI/2+s*Math.PI/5,i=s%2?t*.42:t;o+=`${s?"L":"M"}${(e+Math.cos(n)*i).toFixed(1)} ${(r+Math.sin(n)*i).toFixed(1)} `}return o+"Z"};function ro(e){const r=e<.85,t=r?760:Math.max(1100,900*e),o=t/e,s=r?o*.76:o*.775,n=r?1.1:.86,i=t/2,l=s+(r?40:22)-712*n,y=(a,f)=>[i+a*n,l+f*n],h=`transform="translate(${i} ${l}) scale(${n})"`,c=r?.62:1,g=s-700*c+8,p=`transform="translate(0 ${g}) scale(${c})"`,m=`transform="translate(${t-1440*c} ${g}) scale(${c})"`,v=xt(1225),k=r?o*.14:78,$=[],S=[0,0,t,o],M=s-70;let _="";for(let a=t+60;a>=-60;a-=120)_+=` L${a} ${(M+Math.sin(a*.013)*22+(v()-.5)*34).toFixed(0)}`;$.push({name:"sky",box:[0,0,t,M+90],blend:"multiply",body:`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1d3166" /><stop offset="0.45" stop-color="#4f5f95" />
        <stop offset="0.78" stop-color="#b39ab8" /><stop offset="1" stop-color="#efc6b0" /></linearGradient></defs>
      <path filter="url(#wcBig)" fill="url(#sky)" opacity="0.92" d="M-60 -60 H${t+60}${_} Z" />`,reveal:{kind:"brush",spec:G(0,-20,t,M+60,5)},t0:.5,dur:2.6,rough:.35,soft:.1,wet:.25,res:.5});const U=r?[[t*.22,o*.2],[t*.72,o*.37]]:[[t*.17,o*.2],[t*.6,o*.13],[t*.88,o*.33]],z=(a,f)=>[[0,0,95,26],[-62,9,62,20],[58,7,72,22],[10,-15,52,20]].map(([u,x,b,L])=>`<ellipse cx="${a+u}" cy="${f+x}" rx="${b}" ry="${L}" />`).join("");$.push({name:"clouds",box:[0,0,t,M],blend:"normal",body:`<defs><filter id="cloudSoft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="9" /></filter></defs>
      <g filter="url(#cloudSoft)" fill="#ece6f6" opacity="0.26">${U.map(([a,f])=>z(a,f)).join("")}</g>`,reveal:{kind:"brush",spec:G(0,o*.05,t,o*.36,3)},t0:3,dur:1,res:.5});const H=r?[t-130,o*.27]:[t-330,170],rt={W:t,H:o,portrait:r,groundY:s,cx:i,moon:H},N=ze(rt);$.push({name:"moon",box:[H[0]-80,H[1]-80,160,160],blend:"normal",body:`<circle cx="${H[0]}" cy="${H[1]}" r="46" fill="#fcf5e1" filter="url(#wc)" />`,reveal:{kind:"brush",spec:G(H[0]-52,H[1]-52,104,104,3)},t0:2.2,dur:1.2,rough:.5}),$.push({name:"moonGlow",box:[H[0]-130,H[1]-130,260,260],blend:"screen",body:`<defs><radialGradient id="halo" cx="0.5" cy="0.5" r="0.5"><stop offset="0.3" stop-color="#fff8e4" stop-opacity="0.6" />
        <stop offset="1" stop-color="#e8e0ff" stop-opacity="0" /></radialGradient></defs>
      <circle cx="${H[0]}" cy="${H[1]}" r="125" fill="url(#halo)" />`,reveal:{kind:"radial",c:H,r:130},t0:2.8,dur:1.5,rough:.2}),$.push(N.sleigh);const F=s-115,K=`M-40 ${F+75} C${t*.11} ${F-15} ${t*.21} ${F+25} ${t*.3} ${F}
      C${t*.39} ${F-27} ${t*.44} ${F+25} ${t*.53} ${F+15} C${t*.63} ${F+3} ${t*.69} ${F-35} ${t*.79} ${F-5}
      C${t*.88} ${F+21} ${t*.94} ${F-15} ${t+40} ${F+15}`;$.push({name:"hills",box:[0,F-40,t,200],blend:"multiply",body:`<path filter="url(#wc)" fill="#8a93bf" opacity="0.55" d="M-40 ${F+75} C${t*.11} ${F-15} ${t*.21} ${F+25} ${t*.3} ${F}
      C${t*.39} ${F-27} ${t*.44} ${F+25} ${t*.53} ${F+15} C${t*.63} ${F+3} ${t*.69} ${F-35} ${t*.79} ${F-5}
      C${t*.88} ${F+21} ${t*.94} ${F-15} ${t+40} ${F+15} V${F+150} H-40 Z" />`,reveal:{kind:"brush",spec:G(0,F-30,t,150,2)},t0:2.6,dur:1.5,rough:.3,res:.6});const nt=(a,f,u,x,b)=>`<g ${f} filter="url(#wc)" opacity="0.85">
      ${u.map(([L,R,w,C])=>`<rect x="${L}" y="${R}" width="${w}" height="${C}" fill="#4a5482" />`).join("")}
      ${a.map(([L,R])=>`<path fill="${L}" d="${R}" />`).join("")}
      ${x.map(([L,R,w,C])=>`<path fill="#3a3352" d="M${L} ${R+C} V${R+w/2} A${w/2} ${w/2} 0 0 1 ${L+w} ${R+w/2} V${R+C} Z" />`).join("")}
    </g>
    <g ${f}>${b.map(L=>{const[R,w,C]=x[L];return`<circle cx="${R+C/2}" cy="${w+12}" r="6" fill="none" stroke="#2f6a46" stroke-width="3.2" filter="url(#wc)" />
          <circle cx="${R+C/2}" cy="${w+17}" r="2.4" fill="#c8473b" />`}).join("")}</g>`,q=[0,g+440*c,520*c,300*c],J=[t-500*c,g+440*c,500*c,300*c];$.push({name:"townL",box:q,blend:"multiply",body:nt(se,p,ae,eo,[1]),reveal:{kind:"brush",spec:G(q[0],q[1],q[2],q[3],3)},t0:3.2,dur:1.5,rough:.4}),$.push({name:"townR",box:J,blend:"multiply",body:nt(ie,m,le,oo,[2]),reveal:{kind:"brush",spec:G(J[0],J[1],J[2],J[3],3,!0)},t0:3.4,dur:1.5,rough:.4});const E=(a,f)=>`<g ${f} filter="url(#wc)" fill="#fbf6ea" opacity="0.95">${a.map(u=>`<path d="${u}" />`).join("")}</g>`;$.push({name:"roofs",box:[0,g+440*c,t,200*c],blend:"normal",body:E(Je,p)+E(to,m),reveal:{kind:"brush",spec:G(0,g+450*c,t,180*c,2)},t0:4.4,dur:.9,rough:.5});const I=[...St.map(([a,f,u,x])=>[(a+u/2)*c,g+(f+x/2)*c]),...Rt.map(([a,f,u,x])=>[t-1440*c+(a+u/2)*c,g+(f+x/2)*c])],D=oe.townR[0]+1.5;[...ae.map(([a,f,u])=>[(a+u/2)*c,g+f*c]),...le.map(([a,f,u])=>[t-1440*c+(a+u/2)*c,g+f*c])].forEach(([a,f],u)=>{for(const x of[0,.5]){const b=L=>(L*.22+x+u*.17)%1;$.push({name:`smoke${u}${x?"b":"a"}`,box:[a-32*c,f-60*c,64*c,72*c],blend:"normal",body:`<defs><filter id="puff" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${4*c}" /></filter></defs>
          <g filter="url(#puff)" fill="#eeedf6" opacity="0.55" transform="translate(${a} ${f}) scale(${c})">
            <circle cx="0" cy="-4" r="8" /><circle cx="6" cy="-18" r="11" /><circle cx="-3" cy="-36" r="13" />
          </g>`,reveal:{kind:"radial",c:[0,0],r:1e9},t0:-10,dur:.1,move:L=>L<D?null:[Math.sin(b(L)*3+u)*7*c,-b(L)*46*c],alpha:L=>Math.min(1,(L-D)/2)*Math.sin(b(L)*Math.PI)})}});const T=(a,f,u,x)=>`<g ${f}>${a.map(([b,L,R,w])=>x?`<circle cx="${b+R/2}" cy="${L+w/2}" r="${R+8}" fill="url(#warm)" />`:`<rect x="${b}" y="${L}" width="${R}" height="${w}" rx="3" fill="${u}" filter="url(#wc)" />`).join("")}</g>`;$.push({name:"windows",box:[0,g+540*c,t,140*c],blend:"normal",body:T(St,p,"#e9d8a8",!1)+T(Rt,m,"#e9d8a8",!1),reveal:{kind:"brush",spec:at(I,44*c)},t0:4.6,dur:.8,rough:.6}),$.push({name:"windowsLit",box:[0,g+540*c,t,140*c],blend:"normal",body:T(St,p,"#f7c65e",!1)+T(Rt,m,"#f7c65e",!1),reveal:{kind:"brush",spec:at(I,44*c)},t0:10,dur:1.6,rough:1.2,soft:.02}),$.push({name:"windowsGlow",box:[0,g+500*c,t,220*c],blend:"screen",body:T(St,p,"",!0)+T(Rt,m,"",!0),reveal:{kind:"brush",spec:at(I,90*c)},t0:10,dur:1.6,rough:1.2,soft:.02,twinkle:!0});let O="";for(let a=-40;a<=t+40;a+=160)O+=` L${a} ${(s-4+Math.sin(a*.01)*12+(v()-.5)*10).toFixed(0)}`;$.push({name:"ground",box:[0,s-40,t,o-s+40],blend:"normal",body:`<path filter="url(#wc)" fill="#fbf7ee" d="M-40 ${o+40}${O} L${t+40} ${o+40} Z" />`,reveal:{kind:"brush",spec:G(0,s-30,t,o-s+30,3)},t0:3.9,dur:1.1,rough:.3,res:.6}),$.push({name:"groundShade",box:[0,s-10,t,o-s+10],blend:"multiply",body:`<defs><filter id="drift" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="9" /></filter></defs>
      <g filter="url(#drift)" fill="#9fb0d6" opacity="0.38">
        <ellipse cx="${t*.16}" cy="${s+22}" rx="${t*.2}" ry="15" />
        <ellipse cx="${t*.84}" cy="${s+22}" rx="${t*.2}" ry="15" />
        <ellipse cx="${t*.5}" cy="${s+(o-s)*.5}" rx="${t*.34}" ry="${(o-s)*.09}" />
        <ellipse cx="${t*.15}" cy="${o-(o-s)*.18}" rx="${t*.24}" ry="${(o-s)*.07}" />
        <ellipse cx="${t*.86}" cy="${o-(o-s)*.22}" rx="${t*.22}" ry="${(o-s)*.06}" />
      </g>
      <g filter="url(#wc)" fill="none" stroke="#b7c2e0" stroke-width="5" stroke-linecap="round" opacity="0.4">
        <path d="M${t*.04} ${s+(o-s)*.3} Q${t*.2} ${s+(o-s)*.24} ${t*.36} ${s+(o-s)*.32}" />
        <path d="M${t*.62} ${s+(o-s)*.36} Q${t*.78} ${s+(o-s)*.3} ${t*.96} ${s+(o-s)*.38}" />
      </g>`,reveal:{kind:"brush",spec:G(0,s-10,t,o-s+10,3)},t0:4.6,dur:1.4,rough:.3,res:.6});const P=(a,f,u)=>{const[x,b]=y(-u-30,a-30),[L,R]=y(u+30,f+40);return[x,b,L-x,R-b]};$.push({name:"treeFoot",box:P(680,770,270),blend:"multiply",body:`<g ${h} filter="url(#wc)"><ellipse cx="0" cy="742" rx="250" ry="26" fill="#7f8fbf" opacity="0.35" />
      <rect x="-18" y="706" width="36" height="22" fill="#7a5233" /></g>`,reveal:{kind:"brush",spec:G(...P(680,770,270),1)},t0:5.1,dur:.8,rough:.4});const X=(a,f,u)=>{const b=[];for(let L=0;L<4;L++){const R=(L+.6)/4,w=a+(f-a)*R,C=u*Math.pow(R,.85),B=L%2===0?-1:1;b.push(y(B*C,w),y(-B*C,w+(f-a)*.08))}return{strokes:[b],width:(f-a)/4*1.9*n}};st.forEach(([a,f,u],x)=>{$.push({name:`tier${x}`,box:P(a,f,u),blend:"normal",body:`<defs><clipPath id="c${x}"><path d="${bt(a,f,u+6)}" /></clipPath></defs>
        <g ${h} filter="url(#wc)">
          <path fill="#2f7e52" opacity="0.97" d="${bt(a,f,u)}" />
          <g clip-path="url(#c${x})">
            <path fill="#a6d48c" opacity="0.48" transform="translate(${-u*.3} 0)" d="${bt(a+10,f-4,u*.75)}" />
            <path fill="#1f5a43" opacity="0.45" transform="translate(${u*.45} 0)" d="${bt(a+24,f+10,u*.6)}" />
          </g>
        </g>`,reveal:{kind:"brush",spec:X(a,f,u)},t0:5.4+x*.5,dur:1.1,rough:.45,soft:.12,wet:.3})});const it=xt(2024),vt=(a,f,u,x,b)=>(1-b)**3*a+3*(1-b)**2*b*f+3*(1-b)*b*b*u+b**3*x,Lt=(a,f,u,x,b)=>[b*vt(0,u*.18,u*.6,u,x),vt(a,a+(f-a)*.35,f-40,f,x)],ct=(a,f,u,x)=>u*Math.pow(x,.85)*.88;let gt="";st.forEach(([a,f,u])=>{for(let x=0;x<48;x++){const b=.15+it()*.8,L=a+(f-a)*b,R=(it()*2-1)*ct(a,f,u,b),w=R<0?-1:1,C=5+it()*6,B=it()<.55;gt+=`<path d="M${R.toFixed(1)} ${L.toFixed(1)} q${(w*C*.4).toFixed(1)} ${(C*.3).toFixed(1)} ${(w*C).toFixed(1)} ${C.toFixed(1)}" stroke="${B?"#2c6e4f":"#a3d28b"}" opacity="${B?.34:.55}" />`}}),$.push({name:"needles",box:P(160,730,310),blend:"normal",body:`<g ${h} fill="none" stroke-width="2" stroke-linecap="round" filter="url(#wc)">${gt}</g>`,reveal:{kind:"brush",spec:G(...P(170,715,280),7)},t0:0,dur:1});const ft=[],dt=[];let Ft="";st.forEach(([a,f,u])=>{for(const b of[-1,1]){const L=[];for(let w=0;w<=8;w++)L.push(Lt(a,f,u,.12+w/8*.8,b));const R=L.map(([w,C])=>[w-b*3,C+2]);Ft+=`<path d="M${R.map(([w,C])=>`${w.toFixed(1)} ${C.toFixed(1)}`).join(" L")}" />`,ft.push(R.map(([w,C])=>y(w,C)))}const x=Math.round(u/34);for(let b=0;b<=x;b++){const L=u-2*u*b/x;dt.push(y(L,f-3)),Ft+=`<ellipse cx="${L.toFixed(1)}" cy="${f-3}" rx="7" ry="4" fill="#fbf8f0" stroke="none" />`}}),$.push({name:"snowCaps",box:P(160,730,320),blend:"normal",body:`<g ${h} fill="none" stroke="#fbf8f0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9" filter="url(#wc)">${Ft}</g>`,reveal:{kind:"brush",spec:{strokes:[...ft,...dt.map(a=>[a])],width:14*n}},t0:0,dur:1});const jt=[];let Ct="";st.forEach(([a,f,u],x)=>{const b=a+(f-a)*.3,L=a+(f-a)*.6,R=x%2?-1:1,w=[-R*ct(a,f,u,.3)*.95,b],C=[R*ct(a,f,u,.6)*.95,L],B=[0,(b+L)/2+16],ee=[];for(let $t=0;$t<=10;$t++){const j=$t/10;ee.push([(1-j)**2*w[0]+2*(1-j)*j*B[0]+j*j*C[0],(1-j)**2*w[1]+2*(1-j)*j*B[1]+j*j*C[1]])}Ct+=`<path d="M${w[0]} ${w[1]} Q${B[0]} ${B[1]} ${C[0]} ${C[1]}" />`,jt.push(ee.map(([$t,j])=>y($t,j)))}),$.push({name:"ribbon",box:P(160,730,310),blend:"normal",body:`<g ${h} fill="none" stroke-linecap="round" filter="url(#wc)">
        <g stroke="#c8473b" stroke-width="7" opacity="0.88">${Ct}</g>
        <g stroke="#ee9a8e" stroke-width="2" opacity="0.7" transform="translate(-1 -2)">${Ct}</g>
      </g>`,reveal:{kind:"brush",spec:{strokes:jt,width:14*n}},t0:0,dur:1});const Fe=st.map(([a,f,u])=>{const x=a+(f-a)*.74,b=u*.7,L=[];for(let R=0;R<=12;R++){const w=R/12,C=(1-w)**3*-b+3*(1-w)**2*w*(-b/3)+3*(1-w)*w*w*(b/3)+w**3*b,B=(1-w)**3*x+3*(1-w)**2*w*(x+28)+3*(1-w)*w*w*(x+28)+w**3*(x-16);L.push(y(C,B))}return L}),Ce=st.map(([a,f,u])=>{const x=a+(f-a)*.74,b=u*.7;return`<path d="M${-b} ${x} C${-b/3} ${x+28} ${b/3} ${x+28} ${b} ${x-16}" />`}).join("");$.push({name:"garland",box:P(160,740,310),blend:"normal",body:`<g ${h} filter="url(#ink)" fill="none" stroke="#d6a23f" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity="0.95">${Ce}</g>`,reveal:{kind:"brush",spec:{strokes:Fe,width:16*n}},t0:8,dur:1,rough:.15,soft:.04});const kt=(a,f)=>{const u=xt(f),x=[];return st.forEach(([b,L,R])=>{for(let w=0;w<a;w++){const C=.35+u()*.55,B=b+(L-b)*C;x.push([(u()*2-1)*R*C*.82,B])}}),x},Yt=["#c8473b","#d9a441","#b8566e","#4f8fa0","#c8473b","#e8b448","#d98a9a"],Pt=kt(5,31),Tt=a=>8+a*7%6;$.push({name:"baubles",box:P(160,740,310),blend:"normal",body:`<g ${h}><g filter="url(#wc)">${Pt.map(([a,f],u)=>`<circle cx="${a.toFixed(0)}" cy="${f.toFixed(0)}" r="${Tt(u)}" fill="${Yt[u%Yt.length]}" />`).join("")}</g>${Pt.map(([a,f],u)=>`<circle cx="${(a-Tt(u)*.35).toFixed(1)}" cy="${(f-Tt(u)*.38).toFixed(1)}" r="${(Tt(u)*.28).toFixed(1)}" fill="#fffaf0" opacity="0.75" />`).join("")}</g>`,reveal:{kind:"brush",spec:at(Pt.map(([a,f])=>y(a,f)),30*n)},t0:8.3,dur:1,rough:.9,soft:.04});const zt=kt(2,51),Pe='<path d="M0 0 C-6 -9 -17 -7 -15 2 C-13 9 -4 5 0 0 C4 5 13 9 15 2 C17 -7 6 -9 0 0 Z" /><path d="M-1 1 L-6 14 L-2 12 L0 15 Z M1 1 L6 14 L2 12 L0 15 Z" />';$.push({name:"bows",box:P(160,740,310),blend:"normal",body:`<g ${h} fill="#b8352c" filter="url(#wc)">${zt.map(([a,f])=>`<g transform="translate(${a.toFixed(0)} ${(f-6).toFixed(0)})">${Pe}</g>`).join("")}</g>`,reveal:{kind:"brush",spec:at(zt.map(([a,f])=>y(a,f-4)),38*n)},t0:0,dur:1});const _t=kt(1,61);$.push({name:"ornStars",box:P(160,740,310),blend:"normal",body:`<g ${h}><g fill="#e8b448" filter="url(#wc)">${_t.map(([a,f])=>`<path d="${wt(a,f,10)}" />`).join("")}</g>
      <g fill="none" stroke="#8a5a1c" stroke-width="1" opacity="0.6" filter="url(#ink)">${_t.map(([a,f])=>`<path d="${wt(a,f,10)}" />`).join("")}</g></g>`,reveal:{kind:"brush",spec:at(_t.map(([a,f])=>y(a,f)),30*n)},t0:0,dur:1});const Kt=kt(6,77);$.push({name:"treeLights",box:P(140,760,330),blend:"screen",body:`<g ${h}>${Kt.map(([a,f])=>`<circle cx="${a.toFixed(0)}" cy="${f.toFixed(0)}" r="17" fill="url(#warm)" />`).join("")}</g>`,reveal:{kind:"brush",spec:at(Kt.map(([a,f])=>y(a,f)),44*n)},t0:9.6,dur:1.4,rough:.4,twinkle:!0});const yt=[[-250,690,96,70,"#c8473b"],[-140,710,70,52,"#e8c06a"],[90,698,84,64,"#5f8fb0"],[180,716,64,46,"#d98a9a"]];$.push({name:"gifts",box:P(660,770,280),blend:"normal",body:`<g ${h}>
      <g filter="url(#wc)">${yt.map(([a,f,u,x,b])=>`<rect x="${a}" y="${f}" width="${u}" height="${x}" fill="${b}" opacity="0.9" />`).join("")}</g>
      <g filter="url(#wc)" fill="#f6eedb" opacity="0.95">${yt.map(([a,f,u,x])=>`<rect x="${a+u*.44}" y="${f}" width="${u*.13}" height="${x}" />`).join("")}</g>
      <g filter="url(#ink)" fill="none" stroke="#3a2a1e" stroke-width="1.3" opacity="0.6">
        ${yt.map(([a,f,u,x])=>`<rect x="${a}" y="${f}" width="${u}" height="${x}" />`).join("")}
        ${yt.map(([a,f,u])=>{const x=a+u*.5;return`<path d="M${x} ${f} C${x-18} ${f-22} ${x-34} ${f-14} ${x} ${f} C${x+20} ${f-20} ${x+30} ${f-10} ${x} ${f}" />`}).join("")}
      </g></g>`,reveal:{kind:"brush",spec:G(...P(660,770,280),2)},t0:8.6,dur:.9,rough:.5}),$.push(...N.fg,...N.lit);const Q=y(0,172);$.push({name:"star",box:[Q[0]-70*n,Q[1]-70*n,140*n,140*n],blend:"normal",body:`<g ${h}><path filter="url(#wc)" fill="#e8b448" d="${wt(0,172,46)}" />
      <path filter="url(#ink)" fill="none" stroke="#7a4f1c" stroke-width="1.4" opacity="0.7" d="${wt(0,172,46)}" /></g>`,reveal:{kind:"radial",c:Q,r:50*n},t0:9,dur:.5,rough:.4}),$.push({name:"starGlow",box:[Q[0]-160,Q[1]-160,320,320],blend:"screen",body:`<circle cx="${Q[0]}" cy="${Q[1]}" r="150" fill="url(#warm)" />`,reveal:{kind:"radial",c:Q,r:160},t0:9.6,dur:.35,rough:.2,alpha:a=>a<Z.star?0:.75+1.6*Math.exp(-(a-Z.star)*2.2)+.12*Math.sin(a*2.1)});const Jt=Math.hypot(t,o);$.push({name:"warmth",box:S,blend:"screen",body:`<defs><radialGradient id="wash" gradientUnits="userSpaceOnUse" cx="${Q[0]}" cy="${Q[1]}" r="${Jt*.75}">
        <stop offset="0" stop-color="#ffcf7a" stop-opacity="0.75" /><stop offset="0.35" stop-color="#f4a86a" stop-opacity="0.32" />
        <stop offset="1" stop-color="#e88f6a" stop-opacity="0" /></radialGradient></defs>
      <rect width="${t}" height="${o}" fill="url(#wash)" />`,reveal:{kind:"radial",c:Q,r:Jt*.8},t0:9.6,dur:1.8,rough:.25,soft:.25,res:.35,alpha:a=>a<Z.star?0:.28+.72*Math.exp(-(a-Z.star)*.7)});const Et=xt(4711);let Ht="";for(let a=0;a<160&&Ht.split("<").length<46;a++){const f=Et()*t,u=20+Et()*(M*.62);Math.abs(f-t/2)<t*.27&&u<k+150||Math.hypot(f-H[0],u-H[1])<95||(Ht+=Et()<.2?`<path d="M${f} ${u-5} L${f+1.2} ${u-1.2} L${f+5} ${u} L${f+1.2} ${u+1.2} L${f} ${u+5} L${f-1.2} ${u+1.2} L${f-5} ${u} L${f-1.2} ${u-1.2} Z" />`:`<circle cx="${f.toFixed(0)}" cy="${u.toFixed(0)}" r="${(1.1+Et()*1.3).toFixed(1)}" />`)}$.push({name:"skyStars",box:[0,0,t,M],blend:"screen",body:`<g fill="#fff3d2">${Ht}</g>`,reveal:{kind:"radial",c:Q,r:Math.hypot(t,o)*.9},t0:0,dur:2.4,rough:.3,twinkle:!0,res:.8});const ut=xt(909);let te="";for(let a=0;a<90;a++){const f=ut()*Math.PI*2,u=Math.pow(ut(),.8)*(r?460:540),x=Q[0]+Math.cos(f)*u*1.2,b=Q[1]+Math.sin(f)*u*.8+60;if(b>o-10||b<10)continue;const L=ut()<.08;te+=`<circle cx="${x.toFixed(0)}" cy="${b.toFixed(0)}" r="${(L?2.5+ut()*2:.7+ut()*1.2).toFixed(1)}" opacity="${(.55+ut()*.45).toFixed(2)}" />`}$.push({name:"goldSpatter",box:S,blend:"normal",body:`<g fill="#e6b54c" filter="url(#ink)">${te}</g>`,reveal:{kind:"radial",c:Q,r:r?760:900},t0:9.6,dur:.9,rough:.3,soft:.05,res:.6}),$.push(...N.corners),$.push({name:"paper",box:S,blend:"multiply",body:`<defs><radialGradient id="vig" cx="0.5" cy="0.48" r="0.75"><stop offset="0.6" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#6b4a2a" stop-opacity="0.18" /></radialGradient></defs>
      <rect width="${t}" height="${o}" filter="url(#paper)" opacity="0.26" /><rect width="${t}" height="${o}" fill="url(#vig)" />`,reveal:{kind:"dir",from:[0,0],to:[0,o]},t0:-10,dur:.1,res:.5});const _e=(a,f,u)=>`M${a-u} ${f} a${u} ${u} 0 1 0 ${2*u} 0 a${u} ${u} 0 1 0 ${-2*u} 0`,He=[{d:K,tf:""},{d:"M"+O.trim().slice(1),tf:""},{d:_e(H[0],H[1],46),tf:""},...se.map(([,a])=>({d:a,tf:p})),...ie.map(([,a])=>({d:a,tf:m})),...st.map(([a,f,u])=>({d:bt(a,f,u),tf:h})),{d:wt(0,172,46),tf:h},...yt.map(([a,f,u,x])=>({d:`M${a} ${f} h${u} v${x} h${-u} Z`,tf:h})),...N.sketch];for(const a of $){const f=oe[a.name];f&&([a.t0,a.dur]=f),a.reveal.kind==="brush"&&(a.rough=.05,a.soft=.05,["treeLights","windowsLit","windowsGlow"].includes(a.name)||(a.tool??(a.tool="brush")),a.wet=.12)}return{W:t,H:o,portrait:r,layers:$,star:Q,tree:{cx:i,top:l+160*n,base:l+712*n,half:300*n},titleY:k,ctx:rt,mailbox:N.mailbox,sketch:He}}const no=`
attribute vec2 aQuad;
uniform vec4 uBox;
uniform vec2 uView;
varying vec2 vUv;
varying vec2 vP;
void main() {
  vUv = aQuad;
  vP = uBox.xy + aQuad * uBox.zw;
  gl_Position = vec4(vP.x / uView.x * 2.0 - 1.0, 1.0 - vP.y / uView.y * 2.0, 0.0, 1.0);
}`,so=`
precision highp float;
uniform sampler2D uTex;
uniform sampler2D uNoise;
uniform sampler2D uMask;
uniform float uP;
uniform float uRough;
uniform float uSoft;
uniform float uWet;
uniform float uAlpha;
uniform float uMode;
uniform float uFresh;
uniform float uTwinkle;
uniform float uTime;
uniform vec2 uFrom;
uniform vec2 uAxis;
uniform vec2 uC;
uniform float uR;
uniform vec4 uTint;
varying vec2 vUv;
varying vec2 vP;
void main() {
  vec4 c = texture2D(uTex, vUv);
  if (uTint.a > 0.0) c.rgb = uTint.rgb;
  float s = uMode > 1.5 ? texture2D(uMask, vUv).r : uMode < 0.5 ? dot(vP - uFrom, uAxis) : length(vP - uC) / uR;
  float n = texture2D(uNoise, vP / 420.0).r * 0.65 + texture2D(uNoise, vP / 120.0 + 0.37).r * 0.35;
  float v = s + (n - 0.5) * uRough;
  float m = 1.0 - smoothstep(uP - uSoft, uP, v);
  // pigment pools along the drying front
  float rim = exp(-pow((uP - uSoft * 0.6 - v) / (uSoft * 0.8 + 0.01), 2.0)) * uFresh;
  vec3 col = c.rgb * (1.0 - uWet * rim);
  float a = c.a * m * uAlpha;
  if (uTwinkle > 0.5) {
    float tw = texture2D(uNoise, vP / 90.0).r;
    a *= 0.62 + 0.38 * sin(uTime * (1.6 + tw * 2.0) + tw * 40.0);
  }
  gl_FragColor = vec4(col * a, a);
}`,io=`
attribute vec4 aSeed;
uniform vec2 uView;
uniform float uTime;
uniform float uPx;
uniform float uKind; // 0 snow, 1 gold flecks
uniform vec2 uOrigin;
uniform float uAge;
uniform float uSpread;
uniform float uOn;
varying float vA;
varying float vZ;
void main() {
  vec2 p;
  float size;
  vZ = aSeed.z;
  if (uKind < 0.5) {
    p.x = aSeed.x * uView.x + sin(uTime * (0.4 + aSeed.w * 0.5) + aSeed.w * 6.283) * 16.0 * (0.5 + aSeed.z);
    p.y = mod(aSeed.y * (uView.y + 40.0) + uTime * (18.0 + aSeed.z * 34.0), uView.y + 40.0) - 20.0;
    size = 1.6 + aSeed.z * aSeed.z * 5.5;
    vA = uOn * (0.55 + 0.45 * aSeed.w);
  } else {
    float ang = aSeed.x * 6.2832;
    float sp = 0.25 + aSeed.y * 0.75;
    float age = max(0.0, uAge - aSeed.w * 0.25);
    float r = uSpread * sp * (1.0 - exp(-2.4 * age));
    p = uOrigin + vec2(cos(ang), sin(ang) * 0.8) * r;
    p += vec2(sin(age * 1.3 + aSeed.w * 9.0) * 10.0, age * age * 3.0 + age * 10.0);
    size = 3.0 + aSeed.z * 7.0;
    float tw = 0.55 + 0.45 * sin(age * 7.0 + aSeed.w * 40.0);
    vA = smoothstep(0.0, 0.08, age) * (1.0 - smoothstep(2.6, 5.0, age)) * tw * uOn;
  }
  gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0);
  gl_PointSize = size * uPx;
}`,ao=`
precision highp float;
uniform float uKind;
varying float vA;
varying float vZ;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float d = length(q);
  float a;
  vec3 col;
  if (uKind < 0.5) {
    a = smoothstep(0.5, 0.3, d);
    col = vec3(1.0, 0.99, 0.965);
  } else {
    // a tiny four-point glint of gold leaf
    float core = smoothstep(0.22, 0.0, d);
    float rays = max(exp(-abs(q.x) * 40.0) * smoothstep(0.5, 0.0, abs(q.y)), exp(-abs(q.y) * 40.0) * smoothstep(0.5, 0.0, abs(q.x)));
    a = clamp(core + rays * 0.9, 0.0, 1.0);
    col = mix(vec3(0.93, 0.72, 0.3), vec3(1.0, 0.95, 0.78), core * (0.4 + vZ * 0.6));
  }
  a *= vA;
  gl_FragColor = vec4(col * a, a);
}`;function ce(e,r,t){const o=e.createProgram();for(const[i,d]of[[e.VERTEX_SHADER,r],[e.FRAGMENT_SHADER,t]]){const l=e.createShader(i);if(e.shaderSource(l,d),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(l)||"shader");e.attachShader(o,l)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(o)||"link");const s={},n=e.getProgramParameter(o,e.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const d=e.getActiveUniform(o,i).name;s[d]=e.getUniformLocation(o,d)}return{p:o,u:s}}function lo(e){const t=new Uint8Array(65536),o=(l,y)=>{const h=new Float32Array(l*l);let c=y;for(let g=0;g<h.length;g++)h[g]=(c=c*16807%2147483647)/2147483647;return h},s=[4,8,16,32,64].map((l,y)=>({g:l,v:o(l,7+y*13),w:Math.pow(.55,y)})),n=s.reduce((l,y)=>l+y.w,0),i=l=>l*l*(3-2*l);for(let l=0;l<256;l++)for(let y=0;y<256;y++){let h=0;for(const{g:c,v:g,w:p}of s){const m=y/256*c,v=l/256*c,k=Math.floor(m),$=Math.floor(v),S=i(m-k),M=i(v-$),_=(H,rt)=>g[(rt%c+c)%c*c+(H%c+c)%c],U=_(k,$)+(_(k+1,$)-_(k,$))*S,z=_(k,$+1)+(_(k+1,$+1)-_(k,$+1))*S;h+=(U+(z-U)*M)*p}t[l*256+y]=Math.round(h/n*255)}const d=e.createTexture();return e.bindTexture(e.TEXTURE_2D,d),e.texImage2D(e.TEXTURE_2D,0,e.LUMINANCE,256,256,0,e.LUMINANCE,e.UNSIGNED_BYTE,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),d}const be=e=>1-Math.pow(1-Math.min(1,Math.max(0,e)),2.2);function co(e,r){const t=(r-e.t0)/e.dur;if(t<=0||t>=1)return null;const o=e.rough??.3,s=e.soft??.08;return-s*.5+be(t)*(1+s+o*.5)}class fo{constructor(r,t){W(this,"gl");W(this,"layerProg");W(this,"pointProg");W(this,"quad");W(this,"noise");W(this,"seeds");W(this,"seedCount",0);W(this,"snowCount");W(this,"layers",[]);W(this,"dabTex",null);W(this,"painting",null);W(this,"bursts",[]);W(this,"dabs",[]);this.canvas=r;const o=r.getContext("webgl",{alpha:!1,antialias:!1,premultipliedAlpha:!0,preserveDrawingBuffer:new URLSearchParams(location.search).has("capture")});if(!o)throw new Error("webgl");this.gl=o,this.layerProg=ce(o,no,so),this.pointProg=ce(o,io,ao),this.quad=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.quad),o.bufferData(o.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),o.STATIC_DRAW),this.noise=lo(o),this.snowCount=t?170:280;const n=this.snowCount+140,i=new Float32Array(n*4);let d=4242;const l=()=>(d=d*16807%2147483647)/2147483647;for(let y=0;y<n;y++)i.set([l(),l(),l(),l()],y*4);this.seeds=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.seeds),o.bufferData(o.ARRAY_BUFFER,i,o.STATIC_DRAW),this.seedCount=n}texture(r){const t=this.gl,o=t.createTexture();return t.bindTexture(t.TEXTURE_2D,o),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),o}setPainting(r,t){for(const o of this.layers)this.gl.deleteTexture(o.tex),o.layer.mask&&this.gl.deleteTexture(o.layer.mask);this.painting=r,this.layers=t}blend(r){const t=this.gl;r==="multiply"?t.blendFunc(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA):r==="screen"?t.blendFunc(t.ONE,t.ONE_MINUS_SRC_COLOR):t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA)}drawLayer(r,t,o,s,n){const i=this.gl,{u:d}=this.layerProg,l=r.rough??.3,y=r.soft??.08,h=(o-r.t0)/r.dur;if(h<=0)return;const c=-y-l*.5+be(h)*(1+y*2+l),g=n??(r.alpha?r.alpha(o):1);if(g<=.001)return;let[p,m,v,k]=r.box;if(r.move){const $=r.move(o);if(!$)return;p+=$[0],m+=$[1]}if(this.blend(r.blend),i.uniform4f(d.uBox,p,m,v,k),i.uniform1f(d.uP,c),i.uniform1f(d.uRough,l),i.uniform1f(d.uSoft,y),i.uniform1f(d.uWet,r.wet??.18),i.uniform1f(d.uAlpha,g),i.uniform1f(d.uFresh,.35+.65*(1-Math.min(1,Math.max(0,(h-1)/1.5)))),i.uniform1f(d.uTwinkle,r.twinkle?1:0),r.reveal.kind==="brush"&&r.mask)i.uniform1f(d.uMode,2),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,r.mask);else if(r.reveal.kind==="dir"){const[$,S]=r.reveal.from,M=r.reveal.to[0]-$,_=r.reveal.to[1]-S,U=M*M+_*_||1;i.uniform1f(d.uMode,0),i.uniform2f(d.uFrom,$,S),i.uniform2f(d.uAxis,M/U,_/U)}else r.reveal.kind==="radial"&&(i.uniform1f(d.uMode,1),i.uniform2f(d.uC,...r.reveal.c),i.uniform1f(d.uR,r.reveal.r));i.uniform4f(d.uTint,(s==null?void 0:s[0])??0,(s==null?void 0:s[1])??0,(s==null?void 0:s[2])??0,s?1:0),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,t),i.drawArrays(i.TRIANGLE_STRIP,0,4)}render(r,t,o,s){const n=this.gl,i=this.painting;if(!i)return;n.viewport(0,0,this.canvas.width,this.canvas.height),n.clearColor(.957,.925,.863,1),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);const{p:d,u:l}=this.layerProg;n.useProgram(d),n.bindBuffer(n.ARRAY_BUFFER,this.quad);const y=n.getAttribLocation(d,"aQuad");n.enableVertexAttribArray(y),n.vertexAttribPointer(y,2,n.FLOAT,!1,0,0),n.uniform2f(l.uView,i.W,i.H),n.uniform1f(l.uTime,t),n.uniform1i(l.uTex,0),n.uniform1i(l.uNoise,1),n.uniform1i(l.uMask,2),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.noise);const h=this.layers.find(m=>m.layer.name==="paper");for(const m of this.layers)m!==h&&this.drawLayer(m.layer,m.tex,r);if(this.dabTex){this.dabs=this.dabs.filter(m=>t-m.t<6);for(const m of this.dabs){const v=t-m.t,k={name:"dab",box:[m.x-m.r*1.3,m.y-m.r*1.3,m.r*2.6,m.r*2.6],body:"",blend:"multiply",reveal:{kind:"radial",c:[m.x,m.y],r:m.r*1.25},t0:0,dur:.9,rough:.5,soft:.12,wet:.35};this.drawLayer(k,this.dabTex,v,m.color,.5*(1-Math.min(1,Math.max(0,(v-2)/4))))}}h&&this.drawLayer(h.layer,h.tex,r);const c=this.pointProg;n.useProgram(c.p),n.bindBuffer(n.ARRAY_BUFFER,this.seeds);const g=n.getAttribLocation(c.p,"aSeed");n.enableVertexAttribArray(g),n.vertexAttribPointer(g,4,n.FLOAT,!1,0,0),n.uniform2f(c.u.uView,i.W,i.H),n.uniform1f(c.u.uTime,t),n.uniform1f(c.u.uPx,this.canvas.width/i.W),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),o>0&&(n.uniform1f(c.u.uKind,0),n.uniform1f(c.u.uOn,o),n.drawArrays(n.POINTS,0,this.snowCount)),n.uniform1f(c.u.uKind,1);const p=this.snowCount;s>0&&s<5.5&&(n.uniform2f(c.u.uOrigin,...i.star),n.uniform1f(c.u.uAge,s),n.uniform1f(c.u.uSpread,i.portrait?380:470),n.uniform1f(c.u.uOn,1),n.drawArrays(n.POINTS,p,140)),this.bursts=this.bursts.filter(m=>t-m.t<5.5);for(const m of this.bursts)n.uniform2f(c.u.uOrigin,m.x,m.y),n.uniform1f(c.u.uAge,t-m.t),n.uniform1f(c.u.uSpread,m.spread),n.uniform1f(c.u.uOn,.9),n.drawArrays(n.POINTS,p+m.offset,m.count)}}const pt={name:"Yuguo",signature:"",lockHint:"",open:"轻触 打开"},Zt="Merry Christmas",Nt=Z.title;function uo(e){const r=document.createElement("canvas").getContext("2d");r.font="400 100px 'Great Vibes', cursive";const t=r.measureText(Zt).width,o=Math.min(e.portrait?118:100,e.W*.88/t*100),s=t*o/100,n=s+o*.9,i=o*1.9,d=e.W/2-n/2,l=e.titleY-i/2,y=3,h=(T,O=`400 ${o}px 'Great Vibes', cursive`)=>{const P=document.createElement("canvas");P.width=Math.ceil(n*y),P.height=Math.ceil(i*y);const X=P.getContext("2d");return X.scale(y,y),X.font=O,X.textAlign="center",X.textBaseline="middle",T(X,n/2,i/2+o*.06),P.toDataURL("image/png")},c=h((T,O,P)=>{T.fillStyle="#fff",T.fillText(Zt,O,P)}),g=h((T,O,P)=>{T.strokeStyle="#6b4318",T.lineWidth=o*.012,T.lineJoin="round",T.strokeText(Zt,O,P)}),p=T=>`<image href="${T}" x="${d}" y="${l}" width="${n}" height="${i}" preserveAspectRatio="none" />`,m={kind:"dir",from:[d+o*.3,0],to:[d+n-o*.3,0]},v=o*.9,k=o*.62,$=`400 ${k}px 'Great Vibes', cursive`,S=e.titleY+o*(e.portrait?.86:1),M={x:d,y:S-i/2,w:n,h:i},U=`<image href="${h((T,O)=>{T.fillStyle="#fff",T.fillText(pt.name,O,i/2)},$)}" x="${M.x}" y="${M.y}" width="${M.w}" height="${M.h}" preserveAspectRatio="none" />`,z=Z.name,H={kind:"dir",from:[e.W/2-k*1.4,0],to:[e.W/2+k*1.4,0]},rt=[{name:"nameGlow",box:[M.x,M.y,M.w,M.h],blend:"screen",body:`<defs><filter id="nhalo" x="-30%" y="-60%" width="160%" height="220%">
              <feGaussianBlur stdDeviation="${(k*.22).toFixed(1)}" />
              <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.84  0 0 0 0 0.56  0 0 0 1.4 0" />
            </filter></defs>
            <g filter="url(#nhalo)">${U}</g>`,reveal:H,t0:z-.1,dur:1.6,rough:.2,soft:.15,alpha:T=>.85+.1*Math.sin(T*1.3+1)},{name:"nameWash",box:[M.x,M.y,M.w,M.h],blend:"normal",body:`<defs>
              <linearGradient id="ng" gradientUnits="userSpaceOnUse" x1="0" y1="${S-k*.5}" x2="0" y2="${S+k*.5}">
                <stop offset="0" stop-color="#f7dc98" /><stop offset="0.55" stop-color="#e6ad52" /><stop offset="1" stop-color="#c98439" />
              </linearGradient>
              <mask id="nm">${U}</mask>
            </defs>
            <g filter="url(#wcText)"><rect x="${M.x}" y="${M.y}" width="${M.w}" height="${M.h}" fill="url(#ng)" mask="url(#nm)" /></g>`,reveal:H,t0:z,dur:1.5,tool:"pen",tipAt:T=>[H.from[0]+(H.to[0]-H.from[0])*T,S+k*.12*Math.sin(T*20)],rough:.08,soft:.06}],N=e.portrait?26:22,F=`400 ${N}px 'Noto Serif SC', serif`;r.font=F;const K=e.portrait?pt.signature.split(/\s{2,}/):[pt.signature],nt=Math.max(...K.map(T=>r.measureText(T).width))+N,q=N*1.45,J=q*K.length+N*.6,E=e.portrait?e.W-235:e.W-140,I=e.portrait?e.H-40-J/2:e.H-34,D=[E-nt,I-J/2,nt,J];return(()=>{const T=document.createElement("canvas");T.width=Math.ceil(D[2]*y),T.height=Math.ceil(D[3]*y);const O=T.getContext("2d");return O.scale(y,y),O.font=F,O.textBaseline="middle",O.textAlign="right",O.fillStyle="#5c3f2a",K.forEach((P,X)=>O.fillText(P,nt-N*.5,N*.3+q*(X+.5))),T.toDataURL("image/png")})(),[...[],...rt,{name:"titleGlow",box:[d-v,l-v*.6,n+v*2,i+v*1.2],blend:"screen",body:`<defs><filter id="halo" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="${(o*.14).toFixed(1)}" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.84  0 0 0 0 0.56  0 0 0 1.25 0" />
        </filter></defs>
        <ellipse cx="${e.W/2}" cy="${e.titleY}" rx="${s*.58}" ry="${o*.75}" fill="url(#warm)" opacity="0.5" />
        <g filter="url(#halo)">${p(c)}</g>`,reveal:m,t0:Nt-.2,dur:2.4,rough:.15,soft:.12,alpha:T=>.9+.1*Math.sin(T*1.3)},{name:"titleWash",box:[d,l,n,i],blend:"normal",body:`<defs>
          <linearGradient id="tg" gradientUnits="userSpaceOnUse" x1="0" y1="${l+i*.25}" x2="0" y2="${l+i*.78}">
            <stop offset="0" stop-color="#f7dc98" /><stop offset="0.5" stop-color="#e6ad52" /><stop offset="1" stop-color="#c98439" />
          </linearGradient>
          <mask id="tm">${p(c)}</mask>
        </defs>
        <g filter="url(#wcText)"><rect x="${d}" y="${l}" width="${n}" height="${i}" fill="url(#tg)" mask="url(#tm)" /></g>`,reveal:m,t0:Nt,dur:2.2,tool:"pen",tipAt:T=>[m.from[0]+(m.to[0]-m.from[0])*T,e.titleY+o*.12*Math.sin(T*38)],rough:.06,soft:.04,wet:.3},{name:"titleInk",box:[d,l,n,i],blend:"normal",body:`<g filter="url(#ink)" opacity="0.55">${p(g)}</g>`,reveal:m,t0:Nt+.25,dur:2.2,rough:.04,soft:.03}]}const ho=""+new URL("christmas-knot-instrumental-QkTMREPF.mp3",import.meta.url).href,po=.7;let et=null,Ot=0,ht=!1;function we(){return et||(et=new Audio(ho),et.loop=!0,et.preload="auto",et.setAttribute("playsinline",""),et.volume=0),et}function fe(e,r,t){const o=we();cancelAnimationFrame(Ot);const s=o.volume,n=performance.now(),i=d=>{const l=Math.min(1,(d-n)/r);o.volume=Math.min(1,Math.max(0,s+(e-s)*l)),l<1?Ot=requestAnimationFrame(i):t==null||t()};Ot=requestAnimationFrame(i)}function Me(e){ht=e;const r=we();return e?r.play().then(()=>fe(po,1500),()=>ht=!1):fe(0,500,()=>!ht&&r.pause()),ht}document.addEventListener("visibilitychange",()=>{!et||!ht||(document.hidden?et.pause():et.play().catch(()=>{}))});let It=[];async function mo(e){const r=new Uint8Array(await(await fetch("./sealed.bin",{cache:"force-cache"})).arrayBuffer()),t=r.slice(5,21),o=r.slice(21,33),s=new TextEncoder,n=await crypto.subtle.importKey("raw",s.encode(e.trim().normalize("NFKC")),"PBKDF2",!1,["deriveKey"]),i=await crypto.subtle.deriveKey({name:"PBKDF2",salt:t,iterations:25e4,hash:"SHA-256"},n,{name:"AES-GCM",length:256},!1,["decrypt"]),d=await crypto.subtle.decrypt({name:"AES-GCM",iv:o},i,r.slice(33));return JSON.parse(new TextDecoder().decode(d))}const ve="winter-letter-key",go=()=>{try{return localStorage.getItem(ve)}catch{return null}},yo=`
<svg class="paper" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <filter id="deckle" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="0.9" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="paperTone" cx="0.5" cy="0.4" r="0.8">
      <stop offset="0" stop-color="#fdf8ee" /><stop offset="1" stop-color="#f1e4cc" />
    </radialGradient>
  </defs>
  <rect x="1" y="0.8" width="98" height="98.4" rx="0.6" fill="url(#paperTone)" filter="url(#deckle)" />
  <rect x="3.2" y="2.4" width="93.6" height="95.2" fill="none" stroke="#e7b9a8" stroke-width="0.5" opacity="0.6" filter="url(#deckle)" />
</svg>`,$o=`
<svg class="env-back" viewBox="0 0 300 200" aria-hidden="true"><rect x="2" y="2" width="296" height="196" rx="6" fill="#ead9bb" /></svg>
<svg class="env-front" viewBox="0 0 300 200" aria-hidden="true">
  <path d="M2 196 V64 L150 138 L298 64 V196 Z" fill="#f5ead4" />
  <path d="M2 196 L130 120 M298 196 L170 120" stroke="#d9c29c" stroke-width="1.4" fill="none" />
</svg>
<svg class="env-flap" viewBox="0 0 300 200" aria-hidden="true">
  <path d="M2 2 H298 L150 122 Z" fill="#efdfc2" stroke="#d9c29c" stroke-width="1.2" />
  <g transform="translate(150 116)">
    <circle r="17" fill="#b83a30" />
    <path d="M0 7 C-9 0 -11 -4 -11 -7 C-11 -11 -7 -12 -4 -12 C-2 -12 -1 -10 0 -8 C1 -10 2 -12 4 -12 C7 -12 11 -11 11 -7 C11 -4 9 0 0 7 Z" fill="#e7837a" />
  </g>
</svg>`;function xo(){const e=document.createElement("div");e.id="mail",e.innerHTML=`
    <div class="scrim"></div>
    <div class="envelope">${$o}</div>
    <form class="lock" autocomplete="off">
      <input type="password" placeholder="输入密码，拆开信" aria-label="密码" />
      <button type="submit">拆开</button>
      <p class="hint"></p>
    </form>
    <article class="letter" aria-label="信">
      ${yo}
      <div class="scroll">
        <p class="to"></p>
        <div class="lines"></div>
        <div class="prints"></div>
        <p class="sign"></p>
      </div>
      <button class="close" aria-label="收起">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    </article>
    <div class="lightbox"><img alt="" /></div>`,document.body.appendChild(e);const r=v=>e.querySelector(v),t=r(".envelope"),o=r(".lightbox"),s=r(".lock"),n=r(".lock input"),i=r(".lock .hint");i.textContent=pt.lockHint;let d=!1;const l=({letter:v,photos:k})=>{It=k;const $=M=>M.replace(/&/g,"&amp;").replace(/</g,"&lt;");r(".to").textContent=v.to,r(".lines").innerHTML=v.lines.map(M=>`<p>${$(M)}</p>`).join(""),r(".sign").textContent=v.sign;const S=["rose","sage","gold"];r(".prints").innerHTML=It.map((M,_)=>`<figure class="print" style="--tilt:${_*37%9-4}deg" data-i="${_}">
          <span class="tape ${S[_%3]}"></span>
          <div class="shot${_%3===0?" leak":""}"><img src="${M}" alt="" /></div>
        </figure>`).join(""),d=!0},y=async v=>{try{l(await mo(v));try{localStorage.setItem(ve,v)}catch{}return!0}catch{return!1}};let h=[];const c=(v,k)=>h.push(window.setTimeout(k,v)),g=(v,k)=>{e.classList.contains("on")||(h.forEach(clearTimeout),h=[],e.className="",t.style.setProperty("--from-x",`${v-innerWidth/2}px`),t.style.setProperty("--from-y",`${k-innerHeight/2}px`),r(".scroll").scrollTop=0,e.classList.add("on"),e.offsetWidth,e.classList.add("fly"),c(950,async()=>{const $=go();d||$&&await y($)?p():(e.classList.add("locked"),n.value="",i.textContent=pt.lockHint,setTimeout(()=>n.focus(),300))}))},p=()=>{e.classList.remove("locked"),e.classList.add("flap"),c(550,()=>e.classList.add("rise")),c(1300,()=>e.classList.add("open"))};s.addEventListener("submit",async v=>{if(v.preventDefault(),!n.value.trim())return;s.classList.add("busy");const k=await y(n.value);s.classList.remove("busy"),k?(n.blur(),p()):(i.textContent="好像不对，再想想",s.classList.remove("shake"),s.offsetWidth,s.classList.add("shake"))});const m=()=>{h.forEach(clearTimeout),h=[],e.classList.add("closing"),c(700,()=>e.className="")};return r(".close").addEventListener("click",m),r(".scrim").addEventListener("click",()=>(e.classList.contains("open")||e.classList.contains("locked"))&&m()),r(".prints").addEventListener("click",v=>{const k=v.target.closest(".print");k&&(r(".lightbox img").src=It[Number(k.dataset.i)],o.classList.add("on"))}),o.addEventListener("click",()=>o.classList.remove("on")),{open:g,isOpen:()=>e.classList.contains("on")}}const bo=(e,r,t)=>{const o=Math.min(1,Math.max(0,(t-e)/(r-e)));return o*o*(3-2*o)};function wo(e,r){let t=[],o=null,s=0,n=0,i=!1;function d(h){o=h,e.setAttribute("viewBox",`0 0 ${h.W} ${h.H}`),e.innerHTML=`<defs><filter id="graphite" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="3" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
      </filter></defs>
      <g filter="url(#graphite)" fill="none" stroke="#5b4f46" stroke-linecap="round" stroke-linejoin="round">
        ${h.sketch.map(S=>`<path ${S.tf} d="${S.d}" />`).join("")}
      </g>`;const c=[...e.querySelectorAll("path")].map(S=>{const M=S.getTotalLength(),_=S.getScreenCTM(),U=_?Math.hypot(_.a,_.b):1;return S.style.strokeWidth=String(1.5/U),S.style.strokeDasharray=`${M} ${M}`,S.style.strokeDashoffset=String(M),{el:S,len:M,px:M*U}}),[g,p]=Z.sketch,m=.05,v=c.reduce((S,M)=>S+M.px,0)||1,k=p-g-m*c.length;let $=g;t=c.map(S=>{const M=k*S.px/v,_={el:S.el,len:S.len,a:$,b:$+M,last:-1};return $+=M+m,_})}function l(h,c=0,g=0){if(!h){i&&r.classList.remove("on"),i=!1;return}i||(s=c,n=g);const p=c-s;s+=p*.55,n+=(g-n)*.55,r.dataset.kind=h,r.style.transform=`translate(${s.toFixed(1)}px, ${n.toFixed(1)}px) rotate(${Math.max(-10,Math.min(10,p*.4)).toFixed(1)}deg)`,i||r.classList.add("on"),i=!0}function y(h,c){if(!o)return;for(const p of t){const m=Math.min(1,Math.max(0,(h-p.a)/(p.b-p.a)));m!==p.last&&(p.el.style.strokeDashoffset=String(p.len*(1-m)),p.last=m)}if(e.style.opacity=String(h<Z.sketch[0]?0:.85-.74*bo(Z.sketch[1],Z.sketch[1]+11.4,h)),h>=Z.sketch[0]&&h<=Z.sketch[1]){const p=t.find(m=>h<=m.b)??t[t.length-1];if(p){const m=Math.min(1,Math.max(0,(h-p.a)/(p.b-p.a))),v=p.el.getPointAtLength(p.len*m),k=p.el.getScreenCTM();if(k){const $=v.matrixTransform(k);return l("pencil",$.x,$.y)}}}let g=null;for(const p of c){if(!p.tool)continue;const m=co(p,h);m!==null&&(!g||p.t0>g.l.t0)&&(g={l:p,f:m})}if(g){const{l:p,f:m}=g,v=p.tipAt?p.tipAt(Math.min(1,Math.max(0,m))):p.measured?Ie(p.measured,m):null;if(v)return l(p.tool,v[0]/o.W*innerWidth,v[1]/o.H*innerHeight)}l(null)}return{setPainting:d,update:y}}const Mo=`
<svg class="pencil" viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(1 63) rotate(-50)">
  <path d="M0 0 L14 -5 L14 5 Z" fill="#e8c89c" />
  <path d="M0 0 L5 -1.8 L5 1.8 Z" fill="#3b3530" />
  <rect x="14" y="-5" width="52" height="10" fill="#c8473b" />
  <rect x="14" y="-1.2" width="52" height="2.4" fill="#e06a5c" opacity="0.7" />
  <rect x="66" y="-5.3" width="6" height="10.6" fill="#bdb6aa" />
  <rect x="72" y="-5" width="8" height="10" rx="2" fill="#e9a3a0" />
</g></svg>`,de=e=>`
<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(1 63) rotate(-55)">
  <path d="M0 0 Q7 -5 22 -6 L22 6 Q7 5 0 0 Z" fill="${e}" />
  <rect x="22" y="-5.5" width="10" height="11" rx="1.5" fill="#c9c3b8" />
  <path d="M32 -4.5 L82 -2.6 L82 2.6 L32 4.5 Z" fill="#a8743c" />
  <path d="M32 -2.2 L82 -1 L82 0 L32 0 Z" fill="#c99a62" opacity="0.7" />
</g></svg>`,vo=Mo+de("#2e2620").replace("<svg",'<svg class="brush"')+de("#c9922f").replace("<svg",'<svg class="pen"'),Vt=new URLSearchParams(location.search),Gt=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<600,lt=document.getElementById("paint"),ot=new fo(lt,Gt),Qt=document.getElementById("opener"),Le=document.getElementById("controls"),Dt=document.getElementById("music"),Lo=document.getElementById("replay");document.getElementById("open-text").textContent=pt.open;const ko=xo(),ke=document.getElementById("tool");ke.innerHTML=vo;const Te=wo(document.getElementById("sketch"),ke),Bt=Z.done;let tt=null,mt=-1,At=null,ue="";async function he(e,r,t){const o=URL.createObjectURL(new Blob([e],{type:"image/svg+xml"}));try{const s=new Image;s.src=o,await s.decode();const n=document.createElement("canvas");return n.width=r,n.height=t,n.getContext("2d").drawImage(s,0,0,r,t),n}finally{URL.revokeObjectURL(o)}}async function To(){const e=innerWidth,r=innerHeight,t=Math.min(devicePixelRatio||1,2);lt.width=Math.round(e*t),lt.height=Math.round(r*t);const o=ro(e/r);o.layers.splice(o.layers.findIndex(d=>d.name==="paper"),0,...uo(o));const s=lt.width/o.W,n=Gt?.8:1,i=await Promise.all(o.layers.map(async d=>{let l=s*n*(d.res??1);const y=Math.max(d.box[2],d.box[3])*l;y>2048&&(l*=2048/y);const{svg:h,pw:c,ph:g}=ne(d,l);return{layer:d,tex:ot.texture(await he(h,c,g))}}));if(!ot.dabTex){const d={box:[-130,-130,260,260],body:'<circle cx="0" cy="0" r="95" fill="#fff" filter="url(#wc)" />'},{svg:l,pw:y,ph:h}=ne(d,1);ot.dabTex=ot.texture(await he(l,y,h))}for(const d of o.layers)d.reveal.kind==="brush"&&(d.measured=Oe(d.reveal.spec),d.mask=ot.texture(Ue(d.measured,d.box)));ot.setPainting(o,i),tt=o,Te.setPainting(o)}function Ee(){const e=`${innerWidth}x${innerHeight}`;return e===ue||(ue=e,At=(At??Promise.resolve()).then(To)),At}const Wt=()=>performance.now()/1e3,Se=1.35,qt=()=>Vt.has("t")?Number(Vt.get("t")):mt<0?0:(Wt()-mt/1e3)/Se,Eo=(e,r,t)=>{const o=Math.min(1,Math.max(0,(t-e)/(r-e)));return o*o*(3-2*o)};function Xt(){mt>=0||!tt||(mt=performance.now(),Qt.classList.add("gone"),Me(!0),Dt.classList.toggle("on",!0))}function So(){mt=performance.now(),Le.classList.remove("on")}let pe=0;function Re(){if(requestAnimationFrame(Re),!tt)return;const e=qt(),r=Wt();ot.render(e,r,Eo(Z.snow[0],Z.snow[1],e),(e-Z.star)*Se),Te.update(e,tt.layers);const t=xe(tt.ctx,e);t&&r-pe>.14&&(pe=r,ot.bursts.push({x:t[0]-66,y:t[1]-2,t:r,spread:26,count:7,offset:Math.floor(Math.random()*120)})),Le.classList.toggle("on",e>=Bt)}const me=[[.85,.54,.6],[.89,.69,.31],[.56,.66,.84],[.78,.28,.23]];let Ro=0;lt.addEventListener("pointerup",e=>{if(!tt)return;if(mt<0)return Xt();if(qt()<Bt)return;const r=tt,t=e.clientX/innerWidth*r.W,o=e.clientY/innerHeight*r.H,s=Wt();if(Ae(t,o))return ko.open(e.clientX,e.clientY);ot.dabs.push({x:t,y:o,t:s,r:46+Math.random()*30,color:me[Ro++%me.length]}),ot.bursts.push({x:t,y:o,t:s,spread:120,count:28,offset:Math.floor(Math.random()*110)})});const Ae=(e,r)=>{const[t,o,s,n]=tt.mailbox,i=tt.portrait?30:18;return e>t-i&&e<t+s+i&&r>o-i&&r<o+n+i};lt.addEventListener("pointermove",e=>{if(!tt||qt()<Bt)return;const r=tt;lt.style.cursor=Ae(e.clientX/innerWidth*r.W,e.clientY/innerHeight*r.H)?"pointer":""});Qt.addEventListener("click",Xt);Dt.addEventListener("click",()=>Dt.classList.toggle("on",Me(!ht)));Lo.addEventListener("click",So);let ge=0;addEventListener("resize",()=>{clearTimeout(ge),ge=window.setTimeout(Ee,250)});document.fonts.load("64px 'Great Vibes'").finally(async()=>{await Ee(),Qt.classList.add("ready"),Vt.has("t")&&Xt(),requestAnimationFrame(Re)});
