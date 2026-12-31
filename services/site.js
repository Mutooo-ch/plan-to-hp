(function(){
var D=document,$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))},calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* フォーム */
var f=D.getElementById("f");if(f){var m=D.getElementById("msg"),b=f.querySelector("button");f.addEventListener("submit",function(e){e.preventDefault();b.disabled=true;m.textContent="送信しています…";
fetch(f.action,{method:"POST",headers:{Accept:"application/json"},body:new FormData(f)}).then(function(r){return r.json()}).then(function(d){if(!d.success)throw 0;f.reset();m.textContent="送信しました。内容を確認し、ご連絡します。"}).catch(function(){m.textContent="送信できませんでした。お手数ですが info@plan-to.com までご連絡ください。"}).then(function(){b.disabled=false})})}
/* 事例のカルーセル */
$(".car").forEach(function(r){var u=r.querySelector(".cases"),p=r.querySelector(".pv"),n=r.querySelector(".nx");
function s(d){u.scrollBy({left:d*(u.children[0].getBoundingClientRect().width+20),behavior:calm?"auto":"smooth"})}
function t(){p.disabled=u.scrollLeft<8;n.disabled=u.scrollLeft+u.clientWidth>u.scrollWidth-8;r.classList.toggle("fit",p.disabled&&n.disabled)}
p.onclick=function(){s(-1)};n.onclick=function(){s(1)};u.addEventListener("scroll",t,{passive:true});addEventListener("resize",t);t()});
/* 見出しを1文字ずつ出す（読み上げは元の文のまま） */
var h=D.querySelector(".hero h1");if(h&&!calm){var i=0;h.setAttribute("aria-label",h.textContent);(function w(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType==3){var g=D.createDocumentFragment();c.data.split("").forEach(function(x){var s=D.createElement("span");s.className="cx";s.setAttribute("aria-hidden","true");s.style.setProperty("--d",i++);s.textContent=x;g.appendChild(s)});n.replaceChild(g,c)}else w(c)})})(h)}
/* 回る言葉 */
$(".wheel ul").forEach(function(u){var L=$("li",u),a=0;function s(){u.style.setProperty("--at",a);L.forEach(function(l,j){l.classList.toggle("on",j==a)})}s();if(!calm)setInterval(function(){a=(a+1)%L.length;s()},2100)});
/* 画面に入ったら動かす */
$(".dr svg *").forEach(function(e){e.setAttribute("pathLength",1)});$(".bento").forEach(function(u){$(".rv",u).forEach(function(e,j){e.style.setProperty("--k",j%2)})});
function count(e){var t=e.textContent,n=+t.replace(/,/g,"");if(!(n>=10)||calm)return;var c=/,/.test(t),s=performance.now();(function g(x){var p=Math.min((x-s)/1500,1),v=Math.round(n*(1-Math.pow(1-p,4)));e.textContent=p<1?(c?v.toLocaleString("en-US"):v):t;if(p<1)requestAnimationFrame(g)})(s)}
var io=new IntersectionObserver(function(E){E.forEach(function(x){if(!x.isIntersecting)return;io.unobserve(x.target);if(x.target.tagName=="STRONG")count(x.target);else x.target.classList.add("in")})},{rootMargin:"0px 0px -8% 0px"});$(".rv,.dr,.data strong,.bdg strong").forEach(function(e){io.observe(e)});
/* カーソルを追う光・引き寄せられるボタン */
if(matchMedia("(hover:hover)").matches&&!calm){$(".spot").forEach(function(e){e.addEventListener("pointermove",function(v){var r=e.getBoundingClientRect();e.style.setProperty("--mx",v.clientX-r.left+"px");e.style.setProperty("--my",v.clientY-r.top+"px")})});
$(".mag").forEach(function(e){e.addEventListener("pointermove",function(v){var r=e.getBoundingClientRect();e.style.transform="translate("+(v.clientX-r.left-r.width/2)*.22+"px,"+(v.clientY-r.top-r.height/2)*.35+"px)"});e.addEventListener("pointerleave",function(){e.style.transform=""})})}
/* スクロールに合わせて進むもの */
var li=$(".lines li"),st=$(".stack li"),fl=D.querySelector(".flow"),ph=D.querySelector(".photo"),q=0,cl=function(v){return Math.max(0,Math.min(1,v))};
function sc(){q=0;var H=innerHeight;li.forEach(function(e){var r=e.getBoundingClientRect();e.style.setProperty("--p",cl((H*.9-r.top)/(H*.32)).toFixed(3))});
st.forEach(function(e,j){var n=st[j+1];if(n){var r=e.getBoundingClientRect();e.firstChild.style.setProperty("--s",cl(1-(n.getBoundingClientRect().top-r.top)/r.height).toFixed(3))}});
if(fl){var r=fl.getBoundingClientRect(),v=innerWidth<=800?(H*.72-r.top)/r.height:(H*.88-r.top)/(H*.42),k=cl(v),L=fl.children;fl.style.setProperty("--f",k.toFixed(3));for(var j=0;j<L.length;j++)L[j].classList.toggle("on",k>j/L.length+.01)}
if(ph){var z=ph.getBoundingClientRect();ph.style.setProperty("--y",(cl((H-z.top)/(H+z.height))-.5).toFixed(3))}}
if(!calm){var rq=function(){if(!q)q=requestAnimationFrame(sc)};addEventListener("scroll",rq,{passive:true});addEventListener("resize",rq);sc()}else if(fl)[].forEach.call(fl.children,function(e){e.classList.add("on")});
/* 動く背景（事業ごとに違う模様） */
var MODE={hr:0,ai:1,marketing:2,media:3}[D.body.dataset.m],cs=getComputedStyle(D.documentElement);
function rgb(n){var h=cs.getPropertyValue(n).trim();return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)/255})}
var FS="precision highp float;uniform vec2 R,M;uniform float T;uniform int K;uniform vec3 A,B,C;"+
"float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}"+
"float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}"+
"float fb(vec2 p){return n(p)*.55+n(p*2.1+7.)*.3+n(p*4.3+3.)*.15;}"+
"void main(){vec2 u=gl_FragCoord.xy/R,p=gl_FragCoord.xy/R.y;vec2 m=vec2(M.x*R.x/R.y,M.y);float d=length(p-m);vec3 D=A*.2+vec3(.008,.012,.026),c=D;"+
"if(K==0){vec2 q=p*1.25+vec2(0,T*.05);q+=.55*vec2(fb(q*1.4+T*.07),fb(q*1.4+9.-T*.06));q+=(p-m)*.18*exp(-d*3.);float s=.5+.5*sin(q.x*3.2+q.y*4.6+fb(q*1.3)*3.);float e=.5+.5*sin(q.x*5.2-q.y*2.4+T*.1+s*2.2);c=mix(D,A,smoothstep(.05,.9,s));c=mix(c,B,smoothstep(.45,1.,s*e)*.8);c=mix(c,C,pow(s*e,5.)*.45);}"+
"else if(K==1){float g=30.;vec2 q=p*g,i=floor(q),f=fract(q)-.5;vec2 w=(i+.5)/g;float v=fb(w*2.2+vec2(T*.12,-T*.08));float a=smoothstep(.42,.86,v)*.8+.75*exp(-length(w-m)*5.5);float r=.05+.24*clamp(a,0.,1.);float o=smoothstep(r+.06,r-.03,length(f));c=mix(D,mix(A,B,clamp(a,0.,1.)),.18+.25*v);c=mix(c,mix(B,C,clamp(a*a*.6,0.,1.)),o*(.2+.62*clamp(a,0.,1.)));}"+
"else if(K==2){vec2 q=p*1.5;q.y-=T*.045;float v=fb(q+.4*fb(q*1.6+T*.05))+.16*exp(-d*3.5);float l=abs(fract(v*15.-T*.12)-.5);float e=smoothstep(.13,.02,abs(l-.5+.06));c=mix(D,A*1.25,smoothstep(.25,.75,v));c=mix(c,B,smoothstep(.5,.85,v)*.55);c=mix(c,mix(B,C,v),e*.62);}"+
"else{vec2 q=p;q.x+=.28*sin(q.y*2.3+T*.24);q.y+=.24*sin(q.x*2.7-T*.2);float a=fb(q*1.5+T*.07),b=fb(q*1.9-T*.06+5.);c=mix(vec3(.62,.13,.16),vec3(.93,.36,.13),smoothstep(.25,.6,a));c=mix(c,B,smoothstep(.4,.7,b));c=mix(c,vec3(.8,.14,.3),smoothstep(.5,.8,a)*.6);c=mix(c,C,smoothstep(.62,.95,b+.2*exp(-d*3.))*.55);}"+
"float s=R.x>R.y*1.1?smoothstep(.05,.8,u.x):.42;vec3 Z=K==3?vec3(.2,.035,.075):D*.7;float w=mix(.26,1.,s)*mix(.5,1.,smoothstep(0.,.34,u.y));c=mix(Z,c,w);c+=(h(gl_FragCoord.xy+T)-.5)*.03;gl_FragColor=vec4(c,1);}";
$(".fx").forEach(function(v){var g=v.getContext("webgl",{antialias:false,alpha:false,powerPreference:"low-power"});if(!g){v.remove();return}
function S(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o}var P=g.createProgram();g.attachShader(P,S(g.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"));g.attachShader(P,S(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS)){v.remove();return}g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,"a");var al=g.getAttribLocation(P,"a");g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
var U=function(n){return g.getUniformLocation(P,n)},uT=U("T"),uM=U("M"),on=false,mx=.75,my=.6,tx=mx,ty=my,id=0,last=0;g.uniform1i(U("K"),MODE);[["A","--c"],["B","--c2"],["C","--c3"]].forEach(function(a){g.uniform3fv(U(a[0]),rgb(a[1]))});
function rs(){var k=MODE==1||MODE==2?Math.min(devicePixelRatio||1,1.5):.6;v.width=Math.max(2,v.clientWidth*k);v.height=Math.max(2,v.clientHeight*k);g.viewport(0,0,v.width,v.height);g.uniform2f(U("R"),v.width,v.height);dr(last||6000)}
function dr(t){g.uniform1f(uT,t/1000+4);mx+=(tx-mx)*.05;my+=(ty-my)*.05;g.uniform2f(uM,mx,my);g.drawArrays(g.TRIANGLES,0,3)}
function lp(t){if(!on){id=0;return}if(t-last>30){last=t;dr(t)}id=requestAnimationFrame(lp)}
rs();addEventListener("resize",rs);v.parentNode.addEventListener("pointermove",function(e){var r=v.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=1-(e.clientY-r.top)/r.height});
if(!calm)new IntersectionObserver(function(E){on=E[0].isIntersecting;if(on&&!id)id=requestAnimationFrame(lp)}).observe(v)});
})();
