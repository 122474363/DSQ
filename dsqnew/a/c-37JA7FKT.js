import{a as r,b,c as p,e as W,g as F,h as T,i as j,j as q,k as B}from"./c-SP4BOQII.js";import{a as V,c as k}from"./c-ORUH2ORH.js";import"./c-G4BSDCRG.js";import{a as n}from"./c-FO6YHNHF.js";import{a as H,c as a}from"./c-A3JDTZ4N.js";import"./c-O7Z3SG2Q.js";function Q(s,{zoom:l="",need:h=null}={}){let o=s.levels>1?`这一叠（${s.levels} 层）每分钟`:"一台每分钟",w=c=>a`<li class="gn-mc-row">${c.n?k(c.n):a`<span class="gn-mc-nob"></span>`}<span class="gn-mc-n bl">${c.name}</span><span class="gn-mc-d bl">${c.into?`从${c.sides}取`:`放到${c.sides}`}，臂长 ${c.arm}</span><span class="gn-mc-io bl">${c.into?"进":"出"}</span><span class="gn-mc-v num bl">${n(c.rate,2)}</span></li>`,v=[s.sorters.length?`分拣器：${s.sorters.join("、")}`:"",s.belts.length?`带子：${s.belts.join("、")}`:""].filter(Boolean).join("，");return a`<section class="gn-pw gn-dt">${r(`${s.name} ${s.tag}`)}
<div class="gn-mc-sub"><span class="bl">${s.factory}</span><span class="bl">这组 ${n(s.count)} 台</span></div>
${b(o)}${l?a`<div class="gn-mc-zoom">${H(l)}</div>`:""}
<ul class="gn-mc-rows">${s.rows.map(w)}</ul>
<ul class="gn-dt-kvs">${p("做一次",n(s.time,2),"秒")}${p("这组一共出",n(s.total,1),"/ 分")}${h!=null?p("这条线要",n(h,1),"/ 分"):""}</ul>
${v?a`<p class="gn-pw-f bl">${v}</p>`:""}</section>`}function A(s,l,h){let m=t=>l>1?t/(l-1)*216:0,L=t=>20+104*(1-t/Math.max(1,h)),Z="",i=[];s.forEach((t,e)=>{let $=+m(t.at).toFixed(1),g=+L(t.v).toFixed(1);Z+=e?`H${$}V${g}`:`M${$} ${g}`;let u=s[e+1];u&&t.v>0&&i.push({cx:($+m(u.at))/2,w:m(u.at)-$,py:g,v:t.v})});let x=i.reduce((t,e)=>!t||e.v>t.v?e:t,null),O=i.filter(t=>t===x||t.w>=26),M=[];for(let t of[...O].sort((e,$)=>e===x?-1:$===x?1:$.w-e.w))M.some(e=>Math.abs(e.cx-t.cx)<30&&Math.abs(e.py-t.py)<16)||M.push(t);let S=M.map(t=>`<text class="gn-fl-t" x="${Math.min(202,Math.max(14,t.cx)).toFixed(1)}" y="${(t.py-7).toFixed(1)}">${n(t.v,1)}</text>`).join("");return`<svg class="gn-fl" width="216" height="132" viewBox="0 0 216 132" aria-hidden="true"><path class="gn-fl-b" d="M0 124H216"/><path class="gn-fl-l" d="${Z}"/>${S}</svg>`}function R(s){let l=`最多的一段 ${n(s.max,1)}${s.cap?`，这条带能运 ${n(s.cap)}`:""}`;return a`<section class="gn-pw gn-dt">${r(s.name,s.n?`${s.n} 号线`:"")}
<ul class="gn-dt-kvs">${p("这一段",`L${s.z+1}，${n(s.cells)} 格`)}${p("从哪来",s.from)}${p("到哪去",s.to)}${p("方向",`${s.head} 到 ${s.tail}`)}</ul>
${s.max>0?a`${b("一路运多少","个 / 分钟")}<div class="gn-fl-box" style="--c:${s.n?V(s.n):"var(--ink)"}">${H(A(s.flow,s.length,s.max))}<div class="gn-fl-x"><span class="bl">起点</span><span class="bl">终点</span></div></div>`:""}
<p class="gn-pw-f bl">${s.max>0?a`${l}<br>`:""}图上只亮这一条，再点一下放开</p></section>`}var y=(s,l)=>a`<g transform="translate(${s} ${l})">
<path fill="var(--paper)" d="M0 0q-5 0-5 6v25l-7-8q-4-4-8 0t0 7l13 20v7h30v-6q7-9 7-18V22q0-7-8-6-1-6-9-4-3-6-9-3V5Q4 0 0 0Z"/>
<path d="M4 9v11m9-8v10m9-6v8M-11-2l-6-6M0-7v-9m10 14 7-7"/><path class="solid" d="M-9 55h34v9H-9Z"/></g>`,d=(s,l,h,o)=>a`<li><h3>${l}<span class="num">0${s}</span></h3>
<svg viewBox="0 0 232 158" aria-hidden="true">${h}</svg><p>${o}</p></li>`,J=()=>a`<section class="gn-pw gn-guide">
${r("怎么贴进游戏")}
<ol>
${d(1,"打开蓝图库",a`
<path class="secondary" d="M12 68H220L231 114v26H1v-26ZM1 114h230"/>
${["I","O","P"].map((s,l)=>a`<g transform="translate(${44+l*72} ${l===1?99:88})">
<path fill="var(--paper)" d="M-25-24H25L32 9V22H-32V9Z"/><path d="M-32 9H32"/>
<path class="${l===1?"solid":""}" d="M-25-24H25L27 3H-27Z"/><text class="key ${l===1?"reverse":""}" y="-3">${s}</text></g>`)}
<path class="solid" d="M105 8h22v27h13l-24 26-24-26h13Z"/><path d="M84 39l-9-9m73 9 9-9"/>`,"研究「批量建造」后，复制完整的蓝图代码，回到游戏按字母 O 或数字 0。")}
${d(2,"新建空蓝图",a`
<g class="secondary"><path d="M1 28H231M1 104H231M67 40v49M22 78l25-31M40 78 15 47"/>
<circle cx="19" cy="80" r="7"/><circle cx="43" cy="80" r="7"/>
<path d="M171 42h12l10 4 10-4h12v40h-12l-10 4-10-4h-12ZM193 46v40m9-10h17m-8-9v18"/></g>
<path d="M91 40h29l13 13v39H91ZM120 40v13h13M103 69h20m-10-10v20"/><path class="solid" d="M83 102h58v3H83Z"/>${y(123,86)}`,"点左上角剪刀右边的第一个按钮（纸张加号）。")}
${d(3,"粘贴代码",a`
<path class="secondary" d="M1 28H231M1 80H231M86 39h58v30H86Z"/>
<text x="41" y="59">代码分享</text><text x="115" y="59">复制</text>
<path class="solid" d="M156 39h74v30h-74Z"/><text class="reverse" x="193" y="59">粘贴</text>
<path d="M12 96h22l9 9v30H12ZM34 96v9h9M18 108h11m-11 7h19m-19 7h19M50 114h76l41-40-12 4m12-4-4 12"/>${y(196,78)}`,"单击刚建的空蓝图，在右侧「代码分享」一行点「复制」右边的「粘贴」。")}
${d(4,"保存蓝图",a`
<path d="M5 6h124l19 19v86H5ZM129 6v19h19"/><text x="64" y="29">包含设施</text>
<path class="secondary" d="M16 43h112M16 95h72M25 43v14h20V43m16 0v14h20V43m16 0v14h20V43M25 95V81h20v14m16 0V81h20v14M17 69h110"/>
<path class="solid" d="M103 57h125v33H103Z"/><text class="reverse" x="165" y="79">保存更改</text>${y(181,93)}`,"核对右侧「包含设施」的数量，再点右下角「保存更改」。")}
</ol>
<p class="gn-pw-f">如果选中的是旧蓝图，保存后会覆盖它。</p>
<p>双击保存好的蓝图，在星球上选位置建造。</p></section>`;export{W as ROLE,T as STATION_FLAGS,F as STATION_SETS,j as capOptions,J as importGuide,Q as machineDetail,R as routeDetail,q as stationDetail,B as stationSliders};
