(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e({correctCount:e=0,wrongAttempts:t=0,baseStars:n=3,durationSec:r=0}={}){let i=Math.max(1,Math.min(5,Math.round(Number(n)||3))),a=Math.max(i,Math.round(Number(e)||0)),o=Math.max(0,Math.round(Number(t)||0)),s=Math.max(1,a+o),c=Math.round(a/s*100),l=100;if(o>0){let e=o*4,t=Math.round(.55*(100-e)+.45*Math.max(65,c));l=Math.max(65,Math.min(98,t))}let u=3;u=l>=95?5:l>=82?4:3;let d=`💫 Dũng sĩ Kim Quy Chăm Chỉ`,f=`Con đã rất kiên trì vượt qua thử thách! Con hãy chơi lại thêm một lần để nâng điểm lên 100/100 nhé!`;return l>=95?(d=`🏆 Dũng sĩ Kim Quy Xuất Sắc Tuyệt Đối`,f=`Tuyệt vời quá! Con nắm cực kỳ chắc kiến thức và thao tác thật chính xác ngay từ đầu!`):l>=82&&(d=`🌟 Dũng sĩ Vương Quốc Tài Ba`,f=`Con làm rất tốt! Chỉ cần quan sát kỹ thêm một chút ở vài chi tiết nhỏ là con sẽ đạt tròn 100 điểm!`),{score:l,maxScore:100,percent:l,stars:u,accuracy:c,correctCount:a,totalCount:a,wrongAttempts:o,durationSec:Math.max(0,Math.round(Number(r)||0)),rankLabel:d,advice:f}}function t(e={},t=7){let n=0,r=0,i=t*100;for(let i=1;i<=t;i++){let t=Math.max(0,Math.min(100,Math.round(Number(e[i]||e[`g${i}`]||0))));t>0&&(n+=t,r++)}let a=i>0?Math.round(n/i*100):0;return{totalScore:n,maxTotal:i,completedCount:r,totalChallenges:t,percent:a}}var n={circle:{name:`hình tròn`,color:`#ffd166`,desc:`Đồ vật tròn xoe, không có đoạn nào nên là hình tròn.`},square:{name:`hình vuông`,color:`#9be0ff`,desc:`Đồ vật có 4 đoạn bằng nhau khép kín tạo thành hình vuông.`},triangle:{name:`hình tam giác`,color:`#a5f0b0`,desc:`Đồ vật có 3 đoạn khép kín tạo thành hình tam giác.`},rectangle:{name:`hình chữ nhật`,color:`#ffb3d1`,desc:`Đồ vật có 2 đoạn dài bằng nhau và 2 đoạn ngắn bằng nhau khép kín tạo thành hình chữ nhật.`}};function r(){return`<svg width="46" height="46" viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#38bdf8" stroke="#0284c7" stroke-width="4"/><line x1="30" y1="5" x2="30" y2="55" stroke="#fff" stroke-width="3"/><line x1="5" y1="30" x2="55" y2="30" stroke="#fff" stroke-width="3"/></svg>`}function i(){return`<svg width="46" height="46" viewBox="0 0 60 60"><rect x="6" y="6" width="48" height="48" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="4"/><line x1="30" y1="6" x2="30" y2="54" stroke="#fff" stroke-width="3"/><line x1="6" y1="30" x2="54" y2="30" stroke="#fff" stroke-width="3"/></svg>`}function a(){return`<svg width="46" height="46" viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#334155" stroke="#0f172a" stroke-width="3"/><circle cx="30" cy="30" r="11" fill="#cbd5e1"/><circle cx="30" cy="30" r="4" fill="#334155"/><line x1="30" y1="5" x2="30" y2="55" stroke="#94a3b8" stroke-width="2"/><line x1="5" y1="30" x2="55" y2="30" stroke="#94a3b8" stroke-width="2"/></svg>`}function o(){return`<svg width="46" height="46" viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#fef08a" stroke="#ca8a04" stroke-width="4"/><circle cx="30" cy="30" r="3" fill="#000"/><line x1="30" y1="30" x2="30" y2="13" stroke="#000" stroke-width="4" stroke-linecap="round"/><line x1="30" y1="30" x2="44" y2="30" stroke="#000" stroke-width="3" stroke-linecap="round"/></svg>`}function s(){return`<svg width="46" height="46" viewBox="0 0 60 60"><rect x="6" y="6" width="48" height="48" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="4"/><circle cx="30" cy="30" r="3" fill="#000"/><line x1="30" y1="30" x2="30" y2="13" stroke="#000" stroke-width="4" stroke-linecap="round"/><line x1="30" y1="30" x2="44" y2="30" stroke="#000" stroke-width="3" stroke-linecap="round"/></svg>`}function c(){return`<svg width="46" height="46" viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/><circle cx="30" cy="30" r="17" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/></svg>`}function l(){return`<svg width="46" height="46" viewBox="0 0 60 60"><circle cx="30" cy="30" r="24" fill="#ec4899" stroke="#be185d" stroke-width="3"/><circle cx="23" cy="23" r="3" fill="#ffffff"/><circle cx="37" cy="23" r="3" fill="#ffffff"/><circle cx="23" cy="37" r="3" fill="#ffffff"/><circle cx="37" cy="37" r="3" fill="#ffffff"/></svg>`}function u(){return`<svg width="46" height="46" viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/><rect x="12" y="25" width="36" height="10" rx="2" fill="#ffffff"/></svg>`}function d(){return`<svg width="46" height="46" viewBox="0 0 60 60"><rect x="6" y="6" width="48" height="48" rx="6" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/><text x="30" y="38" font-size="28" font-family="sans-serif" font-weight="bold" text-anchor="middle" fill="#ffffff">i</text></svg>`}function f(){return`<svg width="52" height="38" viewBox="0 0 60 40"><rect x="4" y="4" width="52" height="32" rx="4" fill="#f59e0b" stroke="#b45309" stroke-width="3"/><text x="30" y="26" font-size="16" font-family="sans-serif" font-weight="bold" text-anchor="middle" fill="#ffffff">SALE</text></svg>`}function p(){return`<svg width="46" height="46" viewBox="0 0 60 60"><rect x="6" y="6" width="48" height="48" rx="4" fill="#dc2626" stroke="#991b1b" stroke-width="3"/><rect x="14" y="14" width="32" height="32" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/></svg>`}function m(){return`<svg width="54" height="36" viewBox="0 0 60 40"><rect x="4" y="6" width="52" height="28" rx="4" fill="#dc2626" stroke="#991b1b" stroke-width="3"/><line x1="30" y1="6" x2="30" y2="34" stroke="#991b1b" stroke-width="2"/></svg>`}function ee(){return`<svg width="46" height="46" viewBox="0 0 60 60"><rect x="5" y="5" width="50" height="50" rx="4" fill="#0f172a"/><rect x="9" y="9" width="12" height="12" rx="2" fill="#ef4444"/><rect x="24" y="9" width="12" height="12" rx="2" fill="#3b82f6"/><rect x="39" y="9" width="12" height="12" rx="2" fill="#22c55e"/><rect x="9" y="24" width="12" height="12" rx="2" fill="#eab308"/><rect x="24" y="24" width="12" height="12" rx="2" fill="#ef4444"/><rect x="39" y="24" width="12" height="12" rx="2" fill="#3b82f6"/><rect x="9" y="39" width="12" height="12" rx="2" fill="#22c55e"/><rect x="24" y="39" width="12" height="12" rx="2" fill="#eab308"/><rect x="39" y="39" width="12" height="12" rx="2" fill="#ef4444"/></svg>`}function te(){return`<svg width="46" height="46" viewBox="0 0 60 60"><rect x="6" y="6" width="48" height="48" rx="4" fill="#15803d" stroke="#166534" stroke-width="3"/><line x1="30" y1="6" x2="30" y2="54" stroke="#facc15" stroke-width="4"/><line x1="6" y1="30" x2="54" y2="30" stroke="#facc15" stroke-width="4"/></svg>`}function ne(){return`<svg width="48" height="44" viewBox="0 0 60 50"><polygon points="30,4 4,46 56,46" fill="#f59e0b" stroke="#d97706" stroke-width="3"/><polygon points="30,4 30,46 56,46" fill="#d97706"/></svg>`}function re(){return`<svg width="46" height="46" viewBox="0 0 60 60"><circle cx="30" cy="30" r="16" fill="#eab308" stroke="#ca8a04" stroke-width="2"/><g stroke="#eab308" stroke-width="4" stroke-linecap="round"><line x1="30" y1="4" x2="30" y2="9"/><line x1="30" y1="51" x2="30" y2="56"/><line x1="4" y1="30" x2="9" y2="30"/><line x1="51" y1="30" x2="56" y2="30"/><line x1="11.6" y1="11.6" x2="15.1" y2="15.1"/><line x1="44.9" y1="44.9" x2="48.4" y2="48.4"/><line x1="11.6" y1="48.4" x2="15.1" y2="44.9"/><line x1="44.9" y1="15.1" x2="48.4" y2="11.6"/></g></svg>`}function ie(){return`<svg width="46" height="46" viewBox="0 0 60 60"><rect x="5" y="5" width="50" height="50" rx="6" fill="#f59e0b" stroke="#d97706" stroke-width="3"/><rect x="12" y="12" width="14" height="14" rx="2" fill="#b45309"/><rect x="34" y="12" width="14" height="14" rx="2" fill="#b45309"/><rect x="12" y="34" width="14" height="14" rx="2" fill="#b45309"/><rect x="34" y="34" width="14" height="14" rx="2" fill="#b45309"/></svg>`}function ae(){return`<svg width="46" height="46" viewBox="0 0 60 60"><rect x="5" y="5" width="50" height="50" rx="4" fill="#b45309" stroke="#78350f" stroke-width="3"/><rect x="12" y="12" width="36" height="36" fill="#38bdf8"/><circle cx="21" cy="21" r="4" fill="#fef08a"/><polygon points="12,48 26,30 36,42 42,34 48,48" fill="#22c55e"/></svg>`}function oe(){return`<svg width="46" height="46" viewBox="0 0 60 60"><line x1="14" y1="6" x2="14" y2="54" stroke="#475569" stroke-width="4" stroke-linecap="round"/><polygon points="14,10 52,24 14,38" fill="#ef4444" stroke="#dc2626" stroke-width="2"/></svg>`}function se(){return`<svg width="46" height="46" viewBox="0 0 60 60"><polygon points="8,52 8,12 48,52" fill="#fef08a" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/><polygon points="16,46 16,28 34,46" fill="#ffffff" stroke="#ca8a04" stroke-width="2"/><line x1="8" y1="52" x2="48" y2="52" stroke="#854d0e" stroke-width="2" stroke-dasharray="2,3"/><line x1="8" y1="12" x2="8" y2="52" stroke="#854d0e" stroke-width="2" stroke-dasharray="2,3"/></svg>`}function h(e,t,n=46){return`<svg width="${n}" height="${n}" viewBox="0 0 60 60"><polygon points="${e}" fill="${t}" stroke="${t}" stroke-width="2" stroke-linejoin="round"/></svg>`}var ce=[{id:`tri-deu-do`,label:`Tam giác đỏ`,svg:()=>h(`30,4 4,56 56,56`,`#ef4444`,46),shape:`triangle`},{id:`tri-deu-xanh`,label:`Tam giác xanh dương`,svg:()=>h(`30,6 6,54 54,54`,`#3b82f6`,44),shape:`triangle`},{id:`tri-can-vang`,label:`Tam giác vàng`,svg:()=>h(`30,2 8,58 52,58`,`#f59e0b`,46),shape:`triangle`},{id:`tri-can-tim`,label:`Tam giác tím`,svg:()=>h(`30,4 10,56 50,56`,`#a855f7`,42),shape:`triangle`},{id:`tri-nhon-cam`,label:`Tam giác cam`,svg:()=>h(`30,2 18,58 42,58`,`#f97316`,40),shape:`triangle`},{id:`tri-nhon-hong`,label:`Tam giác hồng`,svg:()=>h(`30,3 20,55 40,55`,`#ec4899`,38),shape:`triangle`},{id:`tri-vuong-lc`,label:`Tam giác xanh lá`,svg:()=>h(`4,56 4,4 56,56`,`#22c55e`,44),shape:`triangle`},{id:`tri-vuong-navy`,label:`Tam giác xanh đậm`,svg:()=>h(`6,54 6,6 54,54`,`#1e40af`,42),shape:`triangle`}],le={circle:[{id:`sun`,svgFn:re,label:`Mặt trời`,isSVG:!0},{id:`moon`,emoji:`🌕`,label:`Mặt trăng`,isSVG:!1},{id:`wheel`,svgFn:a,label:`Bánh xe`,isSVG:!0},{id:`clock_round`,svgFn:o,label:`Đồng hồ`,isSVG:!0},{id:`ball`,emoji:`⚽`,label:`Quả bóng`,isSVG:!1},{id:`plate`,svgFn:c,label:`Cái đĩa`,isSVG:!0},{id:`circle_window`,svgFn:r,label:`Cửa sổ tròn`,isSVG:!0},{id:`traffic_sign`,svgFn:u,label:`Biển báo`,isSVG:!0},{id:`drum`,emoji:`🥁`,label:`Mặt trống`,isSVG:!1},{id:`button`,svgFn:l,label:`Cúc áo`,isSVG:!0},{id:`orange`,emoji:`🍊`,label:`Quả cam`,isSVG:!1},{id:`cookie`,emoji:`🍪`,label:`Bánh quy`,isSVG:!1}],triangle:[{id:`roof`,emoji:`🏠`,label:`Mái nhà`,isSVG:!1},{id:`mountain`,emoji:`⛰️`,label:`Ngọn núi`,isSVG:!1},{id:`pine_tree`,emoji:`🌲`,label:`Cây thông`,isSVG:!1},{id:`flag`,emoji:`🚩`,label:`Lá cờ`,isSVG:!1},{id:`warning_sign`,emoji:`⚠️`,label:`Biển cảnh báo`,isSVG:!1},{id:`pizza_slice`,emoji:`🍕`,label:`Miếng pizza`,isSVG:!1},{id:`tri_flag`,svgFn:oe,label:`Cờ tam giác`,isSVG:!0},{id:`pyramid`,svgFn:ne,label:`Kim tự tháp`,isSVG:!0},{id:`party_hat`,emoji:`🥳`,label:`Mũ chóp`,isSVG:!1},{id:`sail`,emoji:`⛵`,label:`Cánh buồm`,isSVG:!1},{id:`tri_ruler`,svgFn:se,label:`Thước tam giác`,isSVG:!0}],square:[{id:`sq_window`,svgFn:i,label:`Cửa sổ vuông`,isSVG:!0},{id:`sq_tile`,svgFn:p,label:`Viên gạch vuông`,isSVG:!0},{id:`rubik`,svgFn:ee,label:`Khối rubik`,isSVG:!0},{id:`waffle`,svgFn:ie,label:`Bánh waffle`,isSVG:!0},{id:`dice`,emoji:`🎲`,label:`Xúc xắc`,isSVG:!1},{id:`picture`,emoji:`🖼️`,label:`Bức tranh`,isSVG:!1},{id:`banh_chung`,svgFn:te,label:`Bánh chưng`,isSVG:!0},{id:`photo_frame`,svgFn:ae,label:`Khung ảnh vuông`,isSVG:!0},{id:`sq_clock`,svgFn:s,label:`Đồng hồ vuông`,isSVG:!0},{id:`sign_sq`,svgFn:d,label:`Biển hiệu`,isSVG:!0}],rectangle:[{id:`door`,emoji:`🚪`,label:`Cánh cửa`,isSVG:!1},{id:`billboard`,svgFn:f,label:`Bảng hiệu`,isSVG:!0},{id:`book`,emoji:`📕`,label:`Quyển sách`,isSVG:!1},{id:`tv`,emoji:`📺`,label:`Màn hình TV`,isSVG:!1},{id:`computer`,emoji:`🖥️`,label:`Màn hình máy tính`,isSVG:!1},{id:`banknote`,emoji:`💵`,label:`Tờ tiền`,isSVG:!1},{id:`brick_rect`,svgFn:m,label:`Viên gạch`,isSVG:!0},{id:`envelope`,emoji:`✉️`,label:`Bao thư`,isSVG:!1},{id:`rect_window`,emoji:`🪟`,label:`Cửa sổ`,isSVG:!1},{id:`smartphone`,emoji:`📱`,label:`Điện thoại`,isSVG:!1},{id:`ruler`,emoji:`📏`,label:`Thước kẻ`,isSVG:!1},{id:`road`,emoji:`🛣️`,label:`Con đường`,isSVG:!1}]},ue={circle:[{t:`Vì nó tròn xoe, không có đoạn nào`,good:!0},{t:`Vì nó có 4 đoạn bằng nhau khép kín`,good:!1},{t:`Vì nó có 3 đoạn khép kín`,good:!1}],square:[{t:`Vì nó có 4 đoạn bằng nhau khép kín tạo thành hình vuông`,good:!0},{t:`Vì nó tròn xoe, không có đoạn nào`,good:!1},{t:`Vì nó có 3 đoạn khép kín`,good:!1}],triangle:[{t:`Vì nó có 3 đoạn khép kín tạo thành hình tam giác`,good:!0},{t:`Vì nó có 4 đoạn khép kín`,good:!1},{t:`Vì nó tròn xoe`,good:!1}],rectangle:[{t:`Vì nó có 2 đoạn dài bằng nhau và 2 đoạn ngắn bằng nhau khép kín tạo thành hình chữ nhật`,good:!0},{t:`Vì nó chỉ có 3 đoạn khép kín`,good:!1},{t:`Vì nó tròn xoe, không có đoạn nào`,good:!1}]};function g(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}var _={round:1,target:`circle`,found:[],roundCfg:[],totalRounds:4};function de(){return g([`circle`,`square`,`triangle`,`rectangle`]).map(e=>{let t=[];if(e===`triangle`){let e=g(le.triangle).slice(0,2),n=g(ce).slice(0,2);t=[...e,...n.map(e=>({id:e.id,label:e.label,svgFn:e.svg,isSVG:!0}))]}else{let n=le[e];t=g(n).slice(0,4)}return{shape:e,targets:t}})}function fe(e){let t=e.shape,n=e.targets.map(e=>({...e,shape:t})),r=[`circle`,`square`,`triangle`,`rectangle`].filter(e=>e!==t),i=[];return r.forEach((e,t)=>{let n=t===0||t===1?3:2;g(le[e]).slice(0,n).forEach(t=>i.push({...t,shape:e}))}),g([...n,...i])}function pe(){_.round=1,_.roundCfg=de(),_.totalRounds=_.roundCfg.length,me(1)}function me(e){let t=_.roundCfg[e-1];_.target=t.shape,_.found=[],Z(`g1pills`,_.totalRounds,e,[]);let r=document.getElementById(`g1area`),i=n[t.shape].name;r.innerHTML=`
    <div class="prompt-box">🌲 Hãy chạm vào tất cả <b>${i}</b> trong khu vườn!</div>
    <div class="forest-grid" id="g1forest"></div>
  `;let a=fe(t),o=document.getElementById(`g1forest`);a.forEach(e=>{let n=document.createElement(`div`);n.className=`obj-card`,n.id=`obj-`+e.id,n.innerHTML=e.isSVG&&e.svgFn?`<div class="icon-wrap">${e.svgFn()}</div><div class="lbl">${e.label}</div>`:`<div class="icon-wrap">${e.emoji}</div><div class="lbl">${e.label}</div>`,n.addEventListener(`click`,()=>he(e,n,t)),o.appendChild(n)}),K(`Hãy nhìn thật kỹ và chạm vào tất cả các ${i} trong khu vườn nhé các dũng sĩ!`),J(`navRow1`,{onBack:()=>{_.round>1&&(_.round--,me(_.round))},onNext:()=>{_.round<_.totalRounds?(_.round++,me(_.round)):Q(1,4,`Con đã tìm được tất cả các hình trong khu vườn hình học! Thần Rùa Kim Quy rất tự hào!`)},canBack:_.round>1,canNext:!0,nextLabel:_.round<_.totalRounds?`Tiếp tục ➡`:`Hoàn thành ➡`})}function he(e,t,r){_.found.includes(e.id)||(e.shape===_.target?(V(`correct`),_.found.push(e.id),t.classList.add(`found`),t.innerHTML+=`<div class="check-mark">✓</div>`,_.found.length===r.targets.length&&setTimeout(()=>ge(),600)):(V(`wrong`),t.classList.remove(`shake-it`),t.offsetWidth,t.classList.add(`shake-it`),setTimeout(()=>t.classList.remove(`shake-it`),500),K(`Con thử nhìn kỹ ${e.label} nhé: nó có mấy đoạn khép kín hay tròn xoe? Hãy so sánh với ${n[_.target].name} – giống hay khác? Con chọn lại lần nữa xem nào!`)))}function ge(){V(`win`),K(`Con giỏi quá! Con đã tìm đủ các ${n[_.target].name}! Bây giờ Thần Kim Quy hỏi con nhé: Vì sao con biết đây là ${n[_.target].name}?`);let e=document.getElementById(`g1area`);e.innerHTML+=`
    <div class="prompt-box" style="margin-top:16px;">❓ Vì sao con biết đây là <b>${n[_.target].name}</b>?</div>
    <div class="reason-grid" id="g1reasons"></div>
  `;let t=document.getElementById(`g1reasons`);g(ue[_.target]).forEach(e=>{let n=document.createElement(`button`);n.className=`reason-btn`,n.textContent=e.t,n.addEventListener(`click`,()=>_e(n,e)),t.appendChild(n)})}function _e(e,t){t.good?(e.classList.add(`correct`),V(`correct`),document.querySelectorAll(`#g1reasons .reason-btn`).forEach(e=>{e.disabled=!0}),ve()):(e.classList.add(`wrong`),V(`wrong`),setTimeout(()=>e.classList.remove(`wrong`),600),K(`Con thử nhìn kỹ hình này nhé: nó có mấy đoạn khép kín hay tròn xoe? Hãy so sánh với ${n[_.target].name} con vừa tìm được – giống hay khác? Con chọn lại lần nữa xem nào!`))}function ve(){let e=n[_.target].desc;K(`Chính xác! ${e} Dũng sĩ giỏi quá!`,!0,()=>{setTimeout(()=>{_.round<_.totalRounds?(_.round++,me(_.round)):Q(1,4,`Con đã tìm được tất cả các hình trong khu vườn hình học! Thần Rùa Kim Quy rất tự hào!`)},1500)})}var v={step:1,roundPart1:1,chalQ:0,done:[]};function ye(e,t,n){let r=e/2,i=n||{front:`#ef4444`,back:`#a855f7`,top:`#3b82f6`,bottom:`#f97316`,right:`#facc15`,left:`#ec4899`};return`
    <div style="perspective:600px;width:${e+40}px;height:${e+40}px;margin:0 auto">
      <div class="cube3d" style="width:${e}px;height:${e}px;transform-style:preserve-3d;transform:rotateX(-20deg) rotateY(30deg);margin:${r/2}px auto;position:relative">
        <div class="cube-face" style="transform:translateZ(${r}px);background:${i.front};width:${e}px;height:${e}px">
          <span>🌟</span><small>Trước</small>
        </div>
        <div class="cube-face" style="transform:rotateY(180deg) translateZ(${r}px);background:${i.back};width:${e}px;height:${e}px">
          <span>🎈</span><small>Sau</small>
        </div>
        <div class="cube-face" style="transform:rotateX(90deg) translateZ(${r}px);background:${i.top};width:${e}px;height:${e}px">
          <span>☀️</span><small>Trên</small>
        </div>
        <div class="cube-face" style="transform:rotateX(-90deg) translateZ(${r}px);background:${i.bottom};width:${e}px;height:${e}px">
          <span>🍂</span><small>Dưới</small>
        </div>
        <div class="cube-face" style="transform:rotateY(90deg) translateZ(${r}px);background:${i.right};width:${e}px;height:${e}px">
          <span>⭐</span><small>Phải</small>
        </div>
        <div class="cube-face" style="transform:rotateY(-90deg) translateZ(${r}px);background:${i.left};width:${e}px;height:${e}px">
          <span>🌸</span><small>Trái</small>
        </div>
      </div>
      <div style="text-align:center;font-weight:800;color:#6d4a00;margin-top:8px;font-size:1.1rem">${t}</div>
    </div>
  `}function be(e,t,n,r){let i=e/2,a=t/2,o=n/2;return`
    <div style="perspective:600px;width:${e+60}px;height:${t+60}px;margin:0 auto">
      <div class="cube3d" style="width:${e}px;height:${t}px;transform-style:preserve-3d;transform:rotateX(-20deg) rotateY(30deg);margin:${a/2}px auto;position:relative">
        <div class="cube-face box-face" style="transform:translateZ(${o}px);width:${e}px;height:${t}px;background:#ffc46b">
          <span>📦</span><small>Trước</small>
        </div>
        <div class="cube-face box-face" style="transform:rotateY(180deg) translateZ(${o}px);width:${e}px;height:${t}px;background:#e89b3c">
          <span>📦</span><small>Sau</small>
        </div>
        <div class="cube-face box-face" style="transform:rotateX(90deg) translateZ(${a}px);width:${e}px;height:${n}px;background:#ffd999;margin-top:${(t-n)/2}px">
          <span>📦</span><small>Trên</small>
        </div>
        <div class="cube-face box-face" style="transform:rotateX(-90deg) translateZ(${a}px);width:${e}px;height:${n}px;background:#d4860a;margin-top:${(t-n)/2}px">
          <small>Dưới</small>
        </div>
        <div class="cube-face box-face" style="transform:rotateY(90deg) translateZ(${i}px);width:${n}px;height:${t}px;background:#ffb347;margin-left:${(e-n)/2}px">
          <small>Phải</small>
        </div>
        <div class="cube-face box-face" style="transform:rotateY(-90deg) translateZ(${i}px);width:${n}px;height:${t}px;background:#e09530;margin-left:${(e-n)/2}px">
          <small>Trái</small>
        </div>
      </div>
      <div style="text-align:center;font-weight:800;color:#6d4a00;margin-top:8px;font-size:1.1rem">${r}</div>
    </div>
  `}var y=null,b=null,x=null,xe=null,S=null,Se=null,C=null,Ce=4.2,we=1.8,Te=[{key:`front`,name:`Mặt trước`,color:`#ff5555`,hex:16733525,icon:`🌟`,colorName:`đỏ`},{key:`back`,name:`Mặt sau`,color:`#c084fc`,hex:12616956,icon:`🎈`,colorName:`tím`},{key:`top`,name:`Mặt trên`,color:`#60a5fa`,hex:6333946,icon:`☀️`,colorName:`xanh lam`},{key:`bottom`,name:`Mặt dưới`,color:`#fb923c`,hex:16486972,icon:`🍂`,colorName:`cam`},{key:`right`,name:`Mặt bên phải`,color:`#fde047`,hex:16638023,icon:`⭐`,colorName:`vàng`},{key:`left`,name:`Mặt bên trái`,color:`#4ade80`,hex:4906624,icon:`🍀`,colorName:`xanh lá`}],Ee=[{q:`Khi kéo xoay mặt màu đỏ sang bên trái, mặt mới hiện ra trước mắt em có màu gì?`,ansIdx:4,choices:[4,5,1],cubeRotY:0,hint:`Mặt màu đỏ đang ở ngay trước mắt con. Con hãy đặt chuột lên mặt màu đỏ rồi kéo sang bên trái xem mặt màu gì hiện ra nhé!`},{q:`Khi kéo xoay mặt màu xanh lá sang bên phải, mặt mới hiện ra trước mắt em có màu gì?`,ansIdx:1,choices:[1,0,4],cubeRotY:Math.PI/2,hint:`Mặt màu xanh lá đang ở ngay trước mắt con. Con hãy đặt chuột lên mặt màu xanh lá rồi kéo sang bên phải xem mặt màu gì hiện ra nhé!`}];function De(e){if(window.THREE&&window.THREE.OrbitControls){e();return}let t=e=>new Promise(t=>{if(document.querySelector(`script[src="${e}"]`)){t();return}let n=document.createElement(`script`);n.src=e,n.onload=t,document.head.appendChild(n)});t(`https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`).then(()=>t(`https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js`)).then(e)}function Oe(){C=null,Se&&=(cancelAnimationFrame(Se),null),S&&=(S.dispose(),null),x&&=(x.dispose(),x.domElement&&x.domElement.parentNode&&x.domElement.parentNode.removeChild(x.domElement),null),y=null,b=null,xe=null}function ke(){if(!S)return;let e=S.enableDamping;S.enableDamping=!1,S.update(),S.enableDamping=e}function Ae(e){!b||!S||(ke(),C=Math.max(-Math.PI/2,Math.min(Math.PI/2,e)))}function je(e,t={}){Oe();let{cameraPos:n=[2.8,2.2,3.5],cubeRotY:r=0,lockOneFaceHorizontal:i=!1}=t,a=Math.min(e.clientWidth||320,320);y=new THREE.Scene,y.background=new THREE.Color(16777215),b=new THREE.PerspectiveCamera(50,a/280,.1,1e3),b.position.set(n[0],n[1],n[2]),b.lookAt(0,0,0),x=new THREE.WebGLRenderer({antialias:!0,alpha:!0}),x.setSize(a,280),x.setPixelRatio(window.devicePixelRatio),x.domElement.style.borderRadius=`16px`,x.domElement.style.boxShadow=`0 8px 24px rgba(0,0,0,0.2)`,x.domElement.style.cursor=`grab`,e.appendChild(x.domElement);let o=new THREE.AmbientLight(16777215,.8);y.add(o);let s=new THREE.DirectionalLight(16777215,.85);s.position.set(5,8,6),y.add(s);let c=new THREE.GridHelper(6,6,13751771,15067115);c.position.y=-1.05,y.add(c);let l=new THREE.BoxGeometry(2,2,2),u=Te.map(e=>new THREE.MeshPhongMaterial({color:e.hex,transparent:!0,opacity:.95,shininess:100})),d=[u[4],u[5],u[2],u[3],u[0],u[1]];xe=new THREE.Mesh(l,d),xe.rotation.y=r,y.add(xe);let f=new THREE.EdgesGeometry(l),p=new THREE.LineBasicMaterial({color:3355443,linewidth:2});if(xe.add(new THREE.LineSegments(f,p)),S=new THREE.OrbitControls(b,x.domElement),S.enableDamping=!0,S.dampingFactor=.08,S.enablePan=!1,S.enableRotate=!0,i){let e=Math.hypot(n[0],n[1],n[2]),t=Math.acos(n[1]/e);Ce=Math.hypot(n[0],n[2]),we=n[1],S.enableZoom=!1,S.rotateSpeed=.7,S.minPolarAngle=t,S.maxPolarAngle=t,S.minAzimuthAngle=-Math.PI/2,S.maxAzimuthAngle=Math.PI/2,x.domElement.addEventListener(`pointerdown`,()=>{C=null})}else S.enableZoom=!0;function m(){if(Se=requestAnimationFrame(m),C!==null&&b&&S){let e=Math.atan2(b.position.x,b.position.z),t=C-e;if(Math.abs(t)<.008)b.position.set(Math.sin(C)*Ce,we,Math.cos(C)*Ce),b.lookAt(0,0,0),C=null,ke();else{let n=e+t*.2;b.position.set(Math.sin(n)*Ce,we,Math.cos(n)*Ce),b.lookAt(0,0,0)}}else S.update();x.render(y,b)}m()}function Me(){Oe(),v.step=1,v.roundPart1=1,v.chalQ=0,v.done=[],w(1)}function w(e){Oe(),v.step=e,Z(`g2pills`,4,e,v.done),e===1?Ne():e===2?Ie():e===3?Le():e===4&&Re(0)}function Ne(){let e=document.getElementById(`g2area`),t=v.roundPart1%2==1;e.innerHTML=`
    <div class="prompt-box">🧊 Thử thách 2.1: Hãy quan sát và chọn <b>khối lập phương</b>!</div>
    <div class="blocks-stage" id="g2stage">
      <div class="block3d" id="b-left" style="cursor:pointer">
        ${t?ye(110,`Khối A`):be(150,90,70,`Khối A`)}
      </div>
      <div class="block3d" id="b-right" style="cursor:pointer">
        ${t?be(150,90,70,`Khối B`):ye(110,`Khối B`)}
      </div>
    </div>
    <div id="g2ReasonArea"></div>
    <div class="note-sm">💡 Khối lập phương có 6 mặt đều là hình vuông bằng nhau</div>
  `,document.getElementById(`b-left`).addEventListener(`click`,()=>Pe(`left`,t?`cube`:`box`)),document.getElementById(`b-right`).addEventListener(`click`,()=>Pe(`right`,t?`box`:`cube`)),K(`Hãy quan sát kỹ hai khối và bấm vào khối lập phương nhé! Khối lập phương có 6 mặt đều là hình vuông bằng nhau đó!`),J(`navRow2`,{onBack:null,onNext:()=>w(2),canBack:!1,canNext:!0,nextLabel:`Sang Xoay khối 3D ➡`})}function Pe(e,t){if(t===`cube`)V(`correct`),document.getElementById(`b-`+e)?.classList.add(`done`),document.querySelectorAll(`#g2stage .block3d`).forEach(e=>{e.style.pointerEvents=`none`}),Fe();else{V(`wrong`);let t=document.getElementById(`b-`+e);t?.classList.add(`wrongsel`),setTimeout(()=>t?.classList.remove(`wrongsel`),600),K(`Con thử nhìn kỹ khối này nhé: các mặt của nó là hình gì, có bằng nhau không? Hãy so sánh với khối lập phương 6 mặt vuông bằng nhau để chọn lại nhé!`)}}function Fe(){K(`Con chọn chính xác rồi! Giờ Thần Kim Quy hỏi: Khối lập phương có mấy mặt hình vuông?`);let e=document.getElementById(`g2ReasonArea`);e.innerHTML=`
    <div class="prompt-box" style="margin-top:14px">❓ Khối lập phương có mấy mặt hình vuông?</div>
    <div class="reason-grid" id="g2reasons"></div>
  `;let t=[{t:`Có 6 mặt hình vuông bằng nhau`,good:!0},{t:`Có 4 mặt hình vuông và 2 mặt chữ nhật`,good:!1},{t:`Chỉ có 3 mặt hình vuông`,good:!1}],n=document.getElementById(`g2reasons`);t.forEach(e=>{let t=document.createElement(`button`);t.className=`reason-btn`,t.textContent=e.t,t.addEventListener(`click`,()=>{e.good?(t.classList.add(`correct`),V(`correct`),n.querySelectorAll(`.reason-btn`).forEach(e=>e.disabled=!0),q(30),v.done.push(1),K(`Chính xác! Khối lập phương có 6 mặt hình vuông bằng nhau. Dũng sĩ rất xuất sắc!`,!0,()=>{setTimeout(()=>w(2),1200)})):(t.classList.add(`wrong`),V(`wrong`),setTimeout(()=>t.classList.remove(`wrong`),600),K(`Chưa đúng rồi! Con nhớ lại xem: trên, dưới, trước, sau, trái, phải — tất cả có mấy mặt vuông bằng nhau?`))}),n.appendChild(t)})}function Ie(){let e=document.getElementById(`g2area`);e.innerHTML=`
    <div class="prompt-box">🧊 Thử thách 2.2: Con hãy dùng chuột/ngón tay xoay khối 3D để quan sát 6 mặt nhé!</div>
    <div style="display:flex;flex-wrap:wrap;gap:20px;justify-content:center;align-items:center;margin:14px 0">
      <div id="g2ThreeWrap" style="width:320px;height:280px;display:flex;justify-content:center;align-items:center"></div>
      <div style="flex:1 1 260px;max-width:360px">
        <div class="face-legend" style="margin-bottom:12px">
          ${Te.map(e=>`<span class="face-tag" style="background:${e.color}">${e.icon} ${e.colorName}</span>`).join(``)}
        </div>
        <div class="prompt-box" style="font-size:0.95rem;background:#fef3c7;border-color:#f59e0b;color:#92400e">
          🖐️ <b>Cách thực hành:</b> Kéo chuột để xoay khối lập phương sang trái, sang phải, lên trên, xuống dưới!
        </div>
      </div>
    </div>
  `,De(()=>{let e=document.getElementById(`g2ThreeWrap`);e&&je(e)}),K(`Con hãy dùng chuột xoay khối lập phương 3D tự do để khám phá đủ 6 mặt với 6 màu sắc rực rỡ nhé!`),J(`navRow2`,{onBack:()=>w(1),onNext:()=>w(3),canBack:!0,canNext:!0,nextLabel:`Mở bung các mặt ➡`})}function Le(){let e=document.getElementById(`g2area`);e.innerHTML=`
    <div class="prompt-box">📦 Thử thách 2.3: Mở bung khối lập phương ra, con sẽ thấy 6 mặt đều là hình vuông!</div>
    <div class="cube-net-split">
      <!-- Cột trái: Khối mở bung -->
      <div class="cube-net-left">
        <div class="net-cross">
          <div class="net-row">
            <div class="net-empty"></div>
            <div class="net-sq" style="background:#60a5fa">☀️<br><small>Trên</small></div>
            <div class="net-empty"></div>
            <div class="net-empty"></div>
          </div>
          <div class="net-row">
            <div class="net-sq" style="background:#4ade80;color:#052e16">🍀<br><small>Trái</small></div>
            <div class="net-sq" style="background:#ff5555">🌟<br><small>Trước</small></div>
            <div class="net-sq" style="background:#fde047;color:#5b4a00">⭐<br><small>Phải</small></div>
            <div class="net-sq" style="background:#c084fc">🎈<br><small>Sau</small></div>
          </div>
          <div class="net-row">
            <div class="net-empty"></div>
            <div class="net-sq" style="background:#fb923c">🍂<br><small>Dưới</small></div>
            <div class="net-empty"></div>
            <div class="net-empty"></div>
          </div>
        </div>
      </div>
      <!-- Cột phải: Câu hỏi & các chữ đáp án xếp luôn bên cạnh -->
      <div class="cube-net-right">
        <div class="prompt-box" style="font-size:1.15rem;font-weight:800;color:#78350f">
          ❓ Khối lập phương có bao nhiêu mặt?
        </div>
        <div class="choice-pad" id="g2NetChoices" style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="num-choice" data-v="4" style="font-size:1.1rem;padding:12px 22px;border-radius:var(--radius-xl)">4 mặt</button>
          <button class="num-choice" data-v="8" style="font-size:1.1rem;padding:12px 22px;border-radius:var(--radius-xl)">8 mặt</button>
          <button class="num-choice" data-v="6" style="font-size:1.1rem;padding:12px 22px;border-radius:var(--radius-xl);background:#22c55e;color:#fff">6 mặt</button>
        </div>
        <div id="g2NetFb"></div>
      </div>
    </div>
  `;let t=document.getElementById(`g2NetChoices`);t.querySelectorAll(`.num-choice`).forEach(e=>{e.addEventListener(`click`,()=>{Number(e.dataset.v)===6?(e.classList.add(`correct`),V(`correct`),q(40),t.querySelectorAll(`.num-choice`).forEach(e=>e.disabled=!0),document.getElementById(`g2NetFb`).innerHTML=`
          <div style="background:#d1fae5;border-radius:14px;padding:12px;font-weight:800;color:#065f46;text-align:center">
            ✅ Đúng rồi! Khối lập phương có đúng 6 mặt hình vuông bằng nhau!
          </div>
        `,K(`Chính xác! Khi mở bung ra, hình chữ thập có đúng 6 mặt hình vuông bằng nhau!`,!0,()=>{setTimeout(()=>w(4),1400)})):(e.classList.add(`wrong`),V(`wrong`),setTimeout(()=>e.classList.remove(`wrong`),500),K(`Chưa đúng rồi! Con đếm lại các ô vuông trên hình chữ thập bên trái xem có bao nhiêu ô nhé!`))})}),K(`Khối lập phương mở bung ra thành hình chữ thập. Con hãy đếm xem có tất cả bao nhiêu mặt vuông nhé!`),J(`navRow2`,{onBack:()=>w(2),onNext:()=>w(4),canBack:!0,canNext:!0,nextLabel:`Thử thách xoay mặt ➡`})}function Re(e){v.chalQ=e;let t=Ee[e],n=document.getElementById(`g2area`);n.innerHTML=`
    <div class="prompt-box">🎮 Thử thách 2.4 (Câu ${e+1}/2): <b>${t.q}</b></div>
    <div style="display:flex;flex-wrap:wrap;gap:20px;justify-content:center;align-items:center;margin:12px 0">
      <div style="display:flex;flex-direction:column;align-items:center;gap:8px;max-width:340px">
        <div id="g2ThreeWrapChal" style="width:320px;height:270px;display:flex;justify-content:center;align-items:center"></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">
          <button class="action-btn btn-orange" id="g2TurnLeft" style="padding:6px 11px;font-size:0.84rem;min-height:auto">⬅ Xoay trái</button>
          <button class="action-btn btn-blue" id="g2ResetView" style="padding:6px 11px;font-size:0.84rem;min-height:auto">🔄 Ban đầu</button>
          <button class="action-btn btn-orange" id="g2TurnRight" style="padding:6px 11px;font-size:0.84rem;min-height:auto">Xoay phải ➡</button>
        </div>
        <div class="note-sm" style="margin:0;text-align:center">💡 Mỗi bên chỉ xoay tối đa 1 mặt (trái hoặc phải)</div>
      </div>
      <div style="flex:1 1 300px;max-width:380px">
        <div class="prompt-box" style="font-size:0.95rem">❓ Hãy chọn màu con nhìn thấy:</div>
        <div class="reason-grid" id="g2ChalChoices"></div>
        <div id="g2ChalFb" style="margin-top:10px"></div>
      </div>
    </div>
  `,De(()=>{let e=document.getElementById(`g2ThreeWrapChal`);e&&je(e,{cameraPos:[0,1.8,4.2],cubeRotY:t.cubeRotY,lockOneFaceHorizontal:!0})}),document.getElementById(`g2TurnLeft`)?.addEventListener(`click`,()=>{V(`click`),Ae(Math.PI/2)}),document.getElementById(`g2ResetView`)?.addEventListener(`click`,()=>{V(`click`),Ae(0)}),document.getElementById(`g2TurnRight`)?.addEventListener(`click`,()=>{V(`click`),Ae(-Math.PI/2)});let r=t.ansIdx,i=[...t.choices||[r,(r+1)%6,(r+3)%6]].sort(()=>Math.random()-.5),a=document.getElementById(`g2ChalChoices`);i.forEach(n=>{let i=Te[n],o=document.createElement(`button`);o.className=`reason-btn`,o.style.background=i.color,o.style.color=i.colorName===`vàng`?`#5b4a00`:`#fff`,o.style.borderColor=i.color,o.innerHTML=`${i.icon} Màu ${i.colorName}`,o.addEventListener(`click`,()=>{n===r?(o.style.outline=`4px solid #22c55e`,V(`correct`),q(30),a.querySelectorAll(`.reason-btn`).forEach(e=>e.disabled=!0),document.getElementById(`g2ChalFb`).innerHTML=`<div style="background:#d1fae5;border-radius:12px;padding:10px;font-weight:700;color:#065f46;text-align:center">✅ Tuyệt vời! Chính xác! 🌟</div>`,K(`Chính xác! Con quan sát khối 3D rất tinh mắt!`,!0,()=>{setTimeout(()=>{e+1<Ee.length?Re(e+1):(Oe(),Q(2,4,`Con đã chinh phục trọn vẹn Phép màu hình khối! Thần Rùa Kim Quy rất khen ngợi con!`))},1200)})):(V(`wrong`),o.style.opacity=`0.35`,o.disabled=!0,K(`${t.hint} Con dùng chuột xoay khối thử xem nhé!`))}),a.appendChild(o)}),K(`${t.q} Dũng sĩ hãy thử dùng chuột xoay khối 3D để kiểm chứng rồi chọn đáp án nhé!`),J(`navRow2`,{onBack:()=>e>0?Re(e-1):w(3),onNext:()=>{e+1<Ee.length?Re(e+1):(Oe(),Q(2,4,`Con đã chinh phục trọn vẹn Phép màu hình khối! Thần Rùa Kim Quy rất khen ngợi con!`))},canBack:!0,canNext:!0,nextLabel:e+1<Ee.length?`Sang Câu 2 ➡`:`Hoàn thành ➡`})}function ze(e=38){return`<svg width="${e}" height="${e}" viewBox="0 0 60 60">
    <line x1="30" y1="2" x2="30" y2="12" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>
    <circle cx="30" cy="3" r="4" fill="#fbbf24"/>
    <rect x="12" y="12" width="36" height="28" rx="10" fill="#60a5fa"/>
    <rect x="14" y="14" width="32" height="24" rx="8" fill="#93c5fd"/>
    <ellipse cx="22" cy="24" rx="6" ry="7" fill="#fff"/>
    <ellipse cx="38" cy="24" rx="6" ry="7" fill="#fff"/>
    <circle cx="23" cy="25" r="3.5" fill="#1e3a5f"/>
    <circle cx="39" cy="25" r="3.5" fill="#1e3a5f"/>
    <circle cx="24.5" cy="23.5" r="1.2" fill="#fff"/>
    <circle cx="40.5" cy="23.5" r="1.2" fill="#fff"/>
    <ellipse cx="14" cy="30" rx="4" ry="2.5" fill="#fca5a5" opacity="0.7"/>
    <ellipse cx="46" cy="30" rx="4" ry="2.5" fill="#fca5a5" opacity="0.7"/>
    <path d="M23 33 Q30 40 37 33" stroke="#1e3a5f" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <rect x="18" y="42" width="24" height="12" rx="4" fill="#60a5fa"/>
    <rect x="24" y="44" width="4" height="4" rx="1" fill="#fbbf24"/>
    <rect x="32" y="44" width="4" height="4" rx="1" fill="#34d399"/>
    <rect x="6" y="44" width="10" height="5" rx="3" fill="#93c5fd"/>
    <rect x="44" y="44" width="10" height="5" rx="3" fill="#93c5fd"/>
    <rect x="20" y="54" width="8" height="5" rx="2" fill="#3b82f6"/>
    <rect x="32" y="54" width="8" height="5" rx="2" fill="#3b82f6"/>
  </svg>`}var T={round:1,robot:[0,0],star:[2,2],steps:4,moved:0,cmd:[],levels:[],done:[],won:!1,token:0};function Be(){return Ve([[[0,0],[2,2]],[[2,0],[0,2]],[[0,2],[2,0]],[[2,2],[0,0]],[[0,1],[2,1]],[[1,0],[1,2]],[[0,0],[2,0]],[[2,2],[0,2]],[[1,0],[2,2]],[[0,2],[2,1]],[[2,1],[0,0]],[[1,2],[1,0]]]).slice(0,3).map(([e,t])=>({robot:e,star:t,steps:Math.abs(e[0]-t[0])+Math.abs(e[1]-t[1])+1}))}function Ve(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function He(){T.round=1,T.levels=Be(),T.done=[],Ue(1)}function Ue(e){T.token+=1,T.won=!1;let t=T.levels[e-1];T.robot=[...t.robot],T.star=[...t.star],T.steps=t.steps,T.moved=0,T.cmd=[],Z(`g3pills`,3,e,T.done);let n=document.getElementById(`g3area`);n.innerHTML=`
    <!-- BỐ CỤC XẾP NGANG TOÀN BỘ THEO DOCX VÀ ẢNH MINH HỌA -->
    <div class="robot-landscape">
      <!-- Cột 1: Bảng ô lưới 3x3 -->
      <div class="robot-col-grid">
        <div id="g3grid" class="grid3"></div>
      </div>

      <!-- Cột 2: Cụm phím mũi tên & số bước -->
      <div class="robot-col-controls">
        <div class="steps-info" id="g3steps" style="margin:0 0 6px 0">Bước còn lại: <b>${t.steps}</b></div>
        <div class="dir-btns" style="margin:0">
          <div></div>
          <button class="dir-btn" id="dirUp">⬆</button>
          <div></div>
          <button class="dir-btn" id="dirLeft">⬅</button>
          <button class="dir-btn" id="dirDown">⬇</button>
          <button class="dir-btn" id="dirRight">➡</button>
        </div>
        <div class="note-sm" id="g3DirHint" style="margin-top:6px">⬆ Lên · ⬇ Xuống · ⬅ Trái · ➡ Phải</div>
      </div>

      <!-- Cột 3: Câu hỏi vị trí tương đối -->
      <div class="robot-col-question" id="g3express"></div>
    </div>
  `,document.getElementById(`dirUp`)?.addEventListener(`click`,()=>Ke(`up`)),document.getElementById(`dirDown`)?.addEventListener(`click`,()=>Ke(`down`)),document.getElementById(`dirLeft`)?.addEventListener(`click`,()=>Ke(`left`)),document.getElementById(`dirRight`)?.addEventListener(`click`,()=>Ke(`right`)),We(),Ge(t),J(`navRow3`,{onBack:()=>{T.round>1&&(T.round--,Ue(T.round))},onNext:()=>{T.token+=1,T.round<3?(T.round++,Ue(T.round)):Q(3,3,`Con đã chỉ đường cho rô-bốt vượt qua mọi vị trí trên lưới! Thần Rùa Kim Quy rất tự hào!`)},canBack:T.round>1,canNext:!0,nextLabel:T.round<3?`Tiếp tục ➡`:`Hoàn thành ➡`})}function We(){let e=document.getElementById(`g3grid`);if(e){e.innerHTML=``;for(let t=0;t<3;t++)for(let n=0;n<3;n++){let r=document.createElement(`div`);r.className=`cell`,t===T.robot[0]&&n===T.robot[1]?r.innerHTML=ze(34):t===T.star[0]&&n===T.star[1]&&(r.className=`cell star-cell`,r.innerHTML=`⭐`),e.appendChild(r)}}}function Ge(e){let t=e.star[0]-e.robot[0],n=e.star[1]-e.robot[1],r;r=t===0&&n===0?`giữa`:Math.abs(t)>Math.abs(n)?t>0?`dưới`:`trên`:Math.abs(n)>Math.abs(t)?n>0?`phải`:`trái`:t>0?`dưới`:`trên`;let i={trái:`⭐ Bên trái`,phải:`⭐ Bên phải`,trên:`⭐ Bên trên`,dưới:`⭐ Bên dưới`,giữa:`⭐ Ở giữa`},a=Ve([`trái`,`phải`,`trên`,`dưới`,`giữa`].filter(e=>e!==r)).slice(0,3),o=Ve([{t:i[r],g:!0},...a.map(e=>({t:i[e],g:!1}))]),s=document.getElementById(`g3express`);if(!s)return;s.innerHTML=`
    <div style="font-weight:800;font-size:1.05rem;color:#1e3a8a;margin-bottom:8px">
      ❓ Ngôi sao ⭐ đang nằm ở phía nào so với rô-bốt?
    </div>
    <div style="display:flex;flex-direction:column;gap:8px" id="g3q"></div>
  `;let c=document.getElementById(`g3q`);o.forEach(e=>{let t=document.createElement(`button`);t.className=`reason-btn`,t.style.padding=`8px 12px`,t.style.fontSize=`0.95rem`,t.textContent=e.t,t.addEventListener(`click`,()=>{if(e.g){t.classList.add(`correct`),V(`correct`),c.querySelectorAll(`.reason-btn`).forEach(e=>{e.disabled=!0});let e=document.getElementById(`g3DirHint`);e&&(e.innerHTML=`<b style="color:#15803d">👉 Bấm mũi tên đưa rô-bốt tới ô ⭐ nhé!</b>`),K(`Chính xác! Ngôi sao ở ${i[r].replace(`⭐ `,``).toLowerCase()} rô-bốt. Con giỏi quá! Bây giờ hãy điều khiển rô-bốt tới đó nhé!`)}else t.classList.add(`wrong`),V(`wrong`),setTimeout(()=>t.classList.remove(`wrong`),600),K(`Con thử nhìn kỹ rô-bốt và ngôi sao nhé: ngôi sao đang ở phía nào so với rô-bốt? Hãy chọn lại lần nữa xem nào!`)}),c.appendChild(t)}),K(`Thần Kim Quy hỏi con nhé: Ngôi sao đang ở phía nào so với rô-bốt? Hãy trả lời rồi bấm mũi tên dẫn đường nhé!`)}function Ke(e){if(T.won)return;if(T.moved>=T.steps){K(`Con đã hết số bước rồi! Hãy bấm Chơi lại để thử lại nhé.`);return}V(`step`),T.cmd.push(e);let t=T.robot[0],n=T.robot[1];if(e===`up`?t--:e===`down`?t++:e===`left`?n--:e===`right`&&n++,t<0||t>2||n<0||n>2){K(`Rô-bốt đi ra ngoài lưới rồi! Hãy chọn hướng khác nhé.`),T.cmd.pop();return}T.robot=[t,n],T.moved++;let r=document.getElementById(`g3steps`);r&&(r.innerHTML=`Bước còn lại: <b>${T.steps-T.moved}</b>`),We(),T.robot[0]===T.star[0]&&T.robot[1]===T.star[1]?qe():T.moved>=T.steps&&setTimeout(()=>{K(`Ôi, con đã hết bước mà chưa tới ngôi sao. Con thử bấm Chơi lại nhé!`);let e=document.getElementById(`g3express`);e&&(e.innerHTML+=`<div style="margin-top:10px;text-align:center"><button class="action-btn btn-orange" id="g3retry">🔄 Chơi lại</button></div>`,document.getElementById(`g3retry`)?.addEventListener(`click`,()=>Ue(T.round)))},600)}function qe(){if(T.won)return;T.won=!0,V(`win`),T.done.includes(T.round)||T.done.push(T.round),Z(`g3pills`,3,T.round,T.done);let e={up:`Lên`,down:`Xuống`,left:`Trái`,right:`Phải`},t=T.cmd.map(t=>e[t]).join(` → `),n=document.getElementById(`g3DirHint`);n&&(n.innerHTML=`<b style="color:#15803d">🎉 Đã tới ngôi sao! (${t})</b>`);let r=T.token;K(`Chính xác! Rô-bốt đã đến ngôi sao theo đường đi: ${t}. Dũng sĩ rất xuất sắc!`,!0,()=>{setTimeout(()=>{T.token===r&&(T.round<3?(T.round++,Ue(T.round)):Q(3,3,`Con đã chỉ đường cho rô-bốt vượt qua mọi vị trí trên lưới! Thần Rùa Kim Quy rất tự hào!`))},900)})}var E={round:1,PX:20,padEnd:24,objLeft:120,items:[],done:[]},Je=[{id:`banchai`,name:`Bàn chải`,cm:8},{id:`pencil`,name:`Cái bút chì`,cm:8},{id:`comb`,name:`Chiếc lược`,cm:9},{id:`eraser`,name:`Cục tẩy`,cm:4},{id:`lollipop`,name:`Cây kẹo mút`,cm:6},{id:`spoon`,name:`Cái muỗng`,cm:7},{id:`scissors`,name:`Cái kéo`,cm:10}];function Ye(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function Xe(e){let t=``;return e.startsWith(`banchai`)?t=`items/banchai.png`:e.startsWith(`pencil`)?t=`items/pencil.png`:e.startsWith(`comb`)?t=`items/comb.png`:e.startsWith(`eraser`)?t=`items/eraser.png`:e.startsWith(`lollipop`)?t=`items/lollipop.png`:e.startsWith(`spoon`)?t=`items/spoon.png`:e.startsWith(`scissors`)&&(t=`items/scissors.png`),t?`<img src="${t}" alt="${e}" style="max-height:56px;width:100%;object-fit:contain">`:`<svg width="100%" height="36" viewBox="0 0 200 36"><rect x="0" y="4" width="200" height="28" rx="6" fill="#3b82f6"/></svg>`}function Ze(){E.round=1,E.done=[];let e=Ye(Je.filter(e=>e.id!==`banchai`));E.items=[Je[0],...e.slice(0,2)],Qe(1)}function Qe(e){let t=E.items[e-1];Z(`g4pills`,3,e,E.done);let n=document.getElementById(`g4area`);n.innerHTML=`
    <div class="prompt-box">📏 Thử thách 4.${e}: Kéo Thước Thần Kỳ để <b>vạch số 0</b> trùng với đầu <b>${t.name}</b> nhé!</div>
    <div class="measure-scene" id="mscene" style="height:210px"></div>
    <div class="align-msg" id="alignmsg"></div>
    <div id="g4predict" style="margin-top:10px"></div>
  `;let r=document.getElementById(`mscene`),i=t.cm*E.PX,a=document.createElement(`div`);a.className=`m-object`,a.style.left=E.objLeft+`px`,a.style.width=i+`px`,a.style.top=`20px`,a.innerHTML=Xe(t.id),r.appendChild(a);let o=document.createElement(`div`);o.className=`ruler ruler-modern`,o.id=`ruler`;let s=E.padEnd*2+15*E.PX;o.style.width=s+`px`;let c=``;for(let e=0;e<=15;e++){let t=E.padEnd+e*E.PX,n=e%5==0;c+=`<div class="tick" style="left:${t}px;height:${n?24:13}px;top:0;position:absolute;width:${n?3:2}px;background:#78350f"></div>`,c+=`<div class="rnum" style="left:${t}px;top:26px;font-size:14px">${e}</div>`}c+=`<div class="zero-badge" style="left:${E.padEnd}px">0</div>`,o.innerHTML=c,r.appendChild(o);let l=e===1?50:e===2?-40:70,u=E.objLeft-E.padEnd+l;o.style.left=Math.max(10,Math.min(360,u))+`px`,et(o,t),$e(t),J(`navRow4`,{onBack:()=>{E.round>1&&(E.round--,Qe(E.round))},onNext:()=>{E.round<3?(E.round++,Qe(E.round)):Q(4,3,`Con đã thực hành đo các đồ vật bằng thước cm thật chuẩn xác! Thần Rùa Kim Quy rất khen ngợi!`)},canBack:E.round>1,canNext:!0,nextLabel:E.round<3?`Tiếp tục ➡`:`Hoàn thành ➡`})}function $e(e){let t=document.getElementById(`g4predict`);if(!t)return;t.innerHTML=`
    <div class="prompt-box">❓ Con đoán <b>${e.name}</b> dài mấy xăng-ti-mét (cm)?</div>
    <div class="choice-pad" id="g4p"></div>
  `,K(`Hãy dùng chuột kéo thước để vạch số 0 trùng với đầu ${e.name}, và đoán xem ${e.name} dài mấy cm nhé!`);let n=e.cm,r=new Set([n]);for(;r.size<3;){let e=n+(Math.random()>.5?Math.ceil(Math.random()*3):-Math.ceil(Math.random()*3));e>0&&e<=15&&r.add(e)}let i=Ye([...r]),a=document.getElementById(`g4p`);i.forEach(t=>{let r=document.createElement(`button`);r.className=`num-choice`,r.textContent=t+` cm`,r.addEventListener(`click`,()=>{t===n?(r.classList.add(`correct`),V(`correct`),a.querySelectorAll(`.num-choice`).forEach(e=>{e.disabled=!0}),K(`Dự đoán rất hay! ${e.name} dài ${n} cm. Giờ con kéo thước để vạch 0 trùng khít đầu vật nhé!`)):(r.classList.add(`wrong`),V(`wrong`),setTimeout(()=>r.classList.remove(`wrong`),500),K(`Con thử ước lượng lại nhé: xem đuôi của ${e.name} chạm vào khoảng vạch mấy? Chọn lại lần nữa nào!`))}),a.appendChild(r)})}function et(e,t){let n=document.getElementById(`mscene`),r=!1,i=0;e.addEventListener(`pointerdown`,t=>{r=!0,i=t.clientX-e.offsetLeft,e.setPointerCapture(t.pointerId),e.style.cursor=`grabbing`}),e.addEventListener(`pointermove`,t=>{if(!r)return;let a=t.clientX-i;a=Math.max(0,Math.min(n.clientWidth-e.clientWidth,a)),e.style.left=a+`px`}),e.addEventListener(`pointerup`,()=>{r=!1,e.style.cursor=`grab`,tt(e,t)}),e.addEventListener(`pointercancel`,()=>{r=!1,e.style.cursor=`grab`})}function tt(e,t){let n=e.offsetLeft+E.padEnd,r=Math.abs(n-E.objLeft),i=document.getElementById(`alignmsg`);r<=E.PX*.7?(i.textContent=``,V(`correct`),K(`Vạch số 0 đã trùng khít với đầu ${t.name} rồi! Giờ con nhìn xem đuôi ${t.name} chỉ vào vạch số mấy nhé!`),nt(t)):(V(`wrong`),i.textContent=`⚠️ Vạch số 0 phải trùng với đầu ${t.name} nhé! Hãy kéo thước lại.`,K(`Vạch số 0 chưa trùng với đầu ${t.name} rồi. Con kéo thước dịch chuyển thêm một chút nhé!`))}function nt(e){if(document.getElementById(`g4read`))return;document.getElementById(`g4area`).insertAdjacentHTML(`beforeend`,`
    <div class="prompt-box" id="g4read" style="margin-top:12px">❓ Con đọc được ${e.name} dài mấy xăng-ti-mét?</div>
    <div class="choice-pad" id="g4r"></div>
  `);let t=e.cm,n=new Set([t]);for(;n.size<3;){let e=t+(Math.random()>.5?Math.ceil(Math.random()*3):-Math.ceil(Math.random()*3));e>0&&e<=15&&n.add(e)}let r=Ye([...n]),i=document.getElementById(`g4r`);r.forEach(n=>{let r=document.createElement(`button`);r.className=`num-choice`,r.textContent=n+` cm`,r.addEventListener(`click`,()=>{n===t?(r.classList.add(`correct`),V(`correct`),i.querySelectorAll(`.num-choice`).forEach(e=>{e.disabled=!0}),rt(e)):(r.classList.add(`wrong`),V(`wrong`),setTimeout(()=>r.classList.remove(`wrong`),500),K(`Con nhìn kỹ đuôi ${e.name} chạm vào vạch số mấy trên thước nhé! Hãy chọn lại nào!`))}),i.appendChild(r)})}function rt(e){E.done.push(E.round),K(`Chính xác! Vạch số 0 trùng với một đầu, đầu kia chỉ vào vạch số ${e.cm} nên ${e.name} dài ${e.cm} cm. Dũng sĩ rất giỏi!`,!0,()=>{setTimeout(()=>{E.round<3?(E.round++,Qe(E.round)):Q(4,3,`Con đã thực hành đo các đồ vật bằng thước cm thật chuẩn xác! Thần Rùa Kim Quy rất khen ngợi!`)},1200)})}var D={stage:1,hour:12,done:[]};function it(e,t=``){let n=e%12*30,r=50+Math.sin(n*Math.PI/180)*22,i=50-Math.cos(n*Math.PI/180)*22,a=``;for(let e=1;e<=12;e++){let t=e*30*Math.PI/180,n=50+33*Math.sin(t),r=50-33*Math.cos(t)+4.5;a+=`<text x="${n.toFixed(1)}" y="${r.toFixed(1)}" font-size="10.5" font-weight="800" fill="#6b21a8" text-anchor="middle">${e}</text>`}let o=``;for(let e=0;e<60;e++){let t=e*6*Math.PI/180,n=e%5==0,r=n?40:42,i=50+r*Math.sin(t),a=50-r*Math.cos(t),s=50+44*Math.sin(t),c=50-44*Math.cos(t);o+=`<line x1="${i.toFixed(1)}" y1="${a.toFixed(1)}" x2="${s.toFixed(1)}" y2="${c.toFixed(1)}" stroke="#a855f7" stroke-width="${n?1.6:.8}"/>`}return`<svg viewBox="0 0 100 100" width="230" style="filter:drop-shadow(0 6px 12px rgba(124,58,237,0.2))">
    <defs>
      <radialGradient id="clockFace" cx="50%" cy="50%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f5f3ff"/></radialGradient>
    </defs>
    <circle cx="50" cy="50" r="46" fill="url(#clockFace)" stroke="#7c3aed" stroke-width="3.5"/>
    <circle cx="50" cy="50" r="42" fill="none" stroke="#e9d5ff" stroke-width="1"/>
    ${o}
    ${a}
    <!-- Kim giờ (ngắn) -->
    <line x1="50" y1="50" x2="${r.toFixed(1)}" y2="${i.toFixed(1)}" stroke="#1e1b4b" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Kim phút (dài chỉ số 12) -->
    <line x1="50" y1="50" x2="50" y2="14" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="50" cy="50" r="4.2" fill="#7c3aed" stroke="#fff" stroke-width="1"/>
    <text x="50" y="66" font-size="8.5" font-weight="800" fill="#9333ea" text-anchor="middle">${e} giờ đúng</text>
  </svg>`}function at(){D.stage=1,D.hour=12,D.done=[],O(1)}function O(e){D.stage=e,Z(`g5pills`,5,e,D.done),e===1?ot(6,`6 giờ sáng`,`Khoảng thời gian con vừa quay 6 giờ sáng con thường làm gì?`,[{t:`Thức dậy, tập thể dục và chuẩn bị đi học`,good:!0},{t:`Đi ngủ ban đêm`,good:!1},{t:`Ăn bữa cơm trưa`,good:!1}]):e===2?ot(11,`11 giờ trưa`,`Khoảng thời gian con vừa quay 11 giờ trưa con thường làm gì?`,[{t:`Ăn cơm trưa và nghỉ ngơi`,good:!0},{t:`Thức dậy đón bình minh`,good:!1},{t:`Chuẩn bị đi ngủ tối`,good:!1}]):e===3?ot(7,`19 giờ tối (7 giờ tối)`,`Khoảng thời gian con vừa quay 19 giờ tối con có biết ti vi phát sóng chương trình gì quen thuộc?`,[{t:`Chương trình Thời sự 19 giờ`,good:!0},{t:`Phim hoạt hình sáng sớm`,good:!1},{t:`Chương trình tập thể dục buổi sáng`,good:!1}]):e===4?ct(`Thứ Hai`,`ngày mai`,`#f59e0b`,`Thứ Ba`,[`Thứ Tư`,`Thứ Năm`]):e===5&&ct(`Thứ Tư`,`hôm qua`,`#ef4444`,`Thứ Ba`,[`Thứ Hai`,`Chủ Nhật`])}function ot(e,t,n,r){D.hour=12;let i=document.getElementById(`g5area`);i.innerHTML=`
    <div class="prompt-box">🕐 Hãy chỉnh cho Thần Kim Quy <b>${t}</b>! (Kim ngắn chỉ số ${e}, kim dài chỉ số 12)</div>
    <div class="clock-wrap" id="clockBox">${it(D.hour)}</div>
    <div class="clock-btns">
      <button class="action-btn btn-green" id="hourMinus">⏪ Bớt 1 giờ</button>
      <button class="action-btn btn-orange" id="hourPlus">+1 giờ ⏩</button>
      <button class="action-btn btn-blue" id="checkClock">✅ Xong! Kiểm tra</button>
    </div>
    <div id="g5ExpandArea" style="margin-top:14px"></div>
  `,document.getElementById(`hourMinus`)?.addEventListener(`click`,()=>{V(`click`),D.hour=(D.hour-2+12)%12+1,document.getElementById(`clockBox`).innerHTML=it(D.hour)}),document.getElementById(`hourPlus`)?.addEventListener(`click`,()=>{V(`click`),D.hour=D.hour%12+1,document.getElementById(`clockBox`).innerHTML=it(D.hour)}),document.getElementById(`checkClock`)?.addEventListener(`click`,()=>{D.hour===e?(V(`correct`),q(40),document.querySelectorAll(`.clock-btns button`).forEach(e=>e.disabled=!0),K(`Chính xác! Đồng hồ đã chỉ đúng ${t}! Giờ Thần Kim Quy có một câu hỏi mở rộng cho dũng sĩ nhé!`),st(n,r)):(V(`wrong`),K(`Con hãy nhìn kim ngắn nhé: hiện đang chỉ số ${D.hour}. Muốn đúng ${t}, kim ngắn phải chỉ số ${e}. Con bấm nút chỉnh lại xem nào!`))}),K(`Hãy bấm nút để xoay kim đồng hồ cho đúng ${t} nhé! Kim ngắn chỉ số ${e}, kim dài chỉ số 12.`),J(`navRow5`,{onBack:()=>{D.stage>1&&O(D.stage-1)},onNext:()=>{D.stage<5?O(D.stage+1):Q(5,3,`Con đã hiểu rõ xem giờ và các ngày trong tuần! Thần Rùa Kim Quy rất khen ngợi con!`)},canBack:D.stage>1,canNext:!0,nextLabel:D.stage<5?`Tiếp tục ➡`:`Hoàn thành ➡`})}function st(e,t){let n=document.getElementById(`g5ExpandArea`);if(!n)return;n.innerHTML=`
    <div class="prompt-box" style="background:#fffbeb;border-color:#f59e0b;color:#78350f">
      ❓ <b>Câu hỏi mở rộng:</b> ${e}
    </div>
    <div class="reason-grid" id="g5ExpGrid" style="margin-top:10px"></div>
  `;let r=document.getElementById(`g5ExpGrid`);[...t].sort(()=>Math.random()-.5).forEach(e=>{let t=document.createElement(`button`);t.className=`reason-btn`,t.textContent=e.t,t.addEventListener(`click`,()=>{e.good?(t.classList.add(`correct`),V(`correct`),r.querySelectorAll(`.reason-btn`).forEach(e=>e.disabled=!0),D.done.push(D.stage),K(`Chính xác! Con liên hệ thực tế rất tốt. Dũng sĩ xuất sắc lắm!`,!0,()=>{setTimeout(()=>O(D.stage+1),1200)})):(t.classList.add(`wrong`),V(`wrong`),setTimeout(()=>t.classList.remove(`wrong`),500),K(`Chưa đúng rồi! Con nhớ lại thời gian biểu sinh hoạt hàng ngày xem nào!`))}),r.appendChild(t)})}function ct(e,t,n,r,i){let a=document.getElementById(`g5area`),o=[r,...i].sort(()=>Math.random()-.5);a.innerHTML=`
    <div class="prompt-box" style="font-size:1.2rem">
      📅 Hôm nay là <b>${e}</b>. Vậy <span style="color:${n};font-weight:800;text-decoration:underline">${t}</span> là thứ mấy?
    </div>
    <div class="choice-pad" id="g5DayPad" style="margin:20px 0"></div>
  `;let s=document.getElementById(`g5DayPad`);o.forEach(n=>{let i=document.createElement(`button`);i.className=`num-choice`,i.style.width=`auto`,i.style.padding=`10px 22px`,i.style.borderRadius=`var(--radius-xl)`,i.style.fontSize=`1.15rem`,i.textContent=n,i.addEventListener(`click`,()=>{n===r?(i.classList.add(`correct`),V(`correct`),q(30),s.querySelectorAll(`.num-choice`).forEach(e=>e.disabled=!0),D.done.push(D.stage),K(`Chính xác! Hôm nay là ${e} thì ${t} là ${r}. Con nắm rất vững thứ tự các ngày trong tuần!`,!0,()=>{setTimeout(()=>{D.stage<5?O(D.stage+1):Q(5,3,`Con đã hiểu rõ xem giờ và các ngày trong tuần! Thần Rùa Kim Quy rất khen ngợi con!`)},1200)})):(i.classList.add(`wrong`),V(`wrong`),setTimeout(()=>i.classList.remove(`wrong`),500),K(`Con hãy nhớ lại thứ tự các ngày trong tuần nhé: Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy, Chủ Nhật. Hãy chọn lại xem nào!`))}),s.appendChild(i)}),K(`Hôm nay là ${e}. Con hãy đoán xem ${t} là thứ mấy nhé!`),J(`navRow5`,{onBack:()=>{D.stage>1&&O(D.stage-1)},onNext:()=>{D.stage<5?O(D.stage+1):Q(5,3,`Con đã hiểu rõ xem giờ và các ngày trong tuần! Thần Rùa Kim Quy rất khen ngợi con!`)},canBack:D.stage>1,canNext:!0,nextLabel:D.stage<5?`Tiếp tục ➡`:`Hoàn thành ➡`})}var k={currentSample:`boat`,placedPieces:[],done:[]},lt={boat:{name:`Con thuyền`,icon:`⛵`,desc:`Cánh buồm hình tam giác + thân thuyền hình chữ nhật`,svg:`<svg viewBox="0 0 160 140" width="120"><polygon points="75,10 75,90 15,90" fill="#3b82f6"/><rect x="15" y="94" width="60" height="30" rx="3" fill="#f59e0b"/><rect x="79" y="94" width="60" height="30" rx="3" fill="#ef4444"/></svg>`},house:{name:`Ngôi nhà`,icon:`🏠`,desc:`Mái nhà hình tam giác + tường nhà hình vuông / chữ nhật`,svg:`<svg viewBox="0 0 160 140" width="120"><polygon points="80,10 145,70 15,70" fill="#ef4444"/><rect x="25" y="74" width="110" height="55" rx="4" fill="#3b82f6"/><rect x="65" y="88" width="30" height="41" rx="2" fill="#fde047"/></svg>`},tree:{name:`Cây thông`,icon:`🌲`,desc:`Tán cây hình tam giác + thân cây & gốc cây hình chữ nhật`,svg:`<svg viewBox="0 0 160 140" width="120"><polygon points="80,10 135,70 25,70" fill="#22c55e"/><rect x="45" y="72" width="70" height="32" rx="3" fill="#16a34a"/><rect x="65" y="106" width="30" height="28" rx="2" fill="#92400e"/></svg>`}},ut=[{id:`tri_big`,name:`Tam giác xanh`,type:`tri`,pts:`0,70 90,70 45,0`,w:90,h:70,fill:`#3b82f6`},{id:`tri_green`,name:`Tam giác lá`,type:`tri`,pts:`0,60 80,60 40,0`,w:80,h:60,fill:`#22c55e`},{id:`tri_red`,name:`Tam giác đỏ`,type:`tri`,pts:`0,60 80,60 0,0`,w:80,h:60,fill:`#ef4444`},{id:`rect_orange`,name:`Chữ nhật cam`,type:`rect`,w:90,h:46,fill:`#f97316`},{id:`rect_red`,name:`Chữ nhật đỏ`,type:`rect`,w:80,h:42,fill:`#dc2626`},{id:`rect_brown`,name:`Chữ nhật nâu`,type:`rect`,w:42,h:60,fill:`#92400e`},{id:`sq_yellow`,name:`Hình vuông vàng`,type:`rect`,w:56,h:56,fill:`#facc15`}];function dt(){k.currentSample=`boat`,k.placedPieces=[],k.done=[],ft()}function ft(){Z(`g6pills`,3,1,k.done);let e=document.getElementById(`g6area`);e.innerHTML=`
    <div class="prompt-box">
      🧩 Thử thách 6: <b>Ghép mảnh phép màu</b> — Em hãy thỏa sức sáng tạo xếp các hình đã cho thành <b>con thuyền, ngôi nhà, cây thông</b> trên trang giấy trắng nhé!
    </div>

    <div class="creative-canvas-area">
      <!-- Trang giấy trắng sáng tạo -->
      <div class="creative-paper" id="paperCanvas">
        <div style="position:absolute;top:10px;left:14px;color:#cbd5e1;font-weight:800;font-size:0.9rem;pointer-events:none">
          📄 Trang giấy trắng sáng tạo (Kéo các mảnh hình vào đây)
        </div>
      </div>

      <!-- Thanh công cụ & Khay mảnh ghép -->
      <div class="creative-sidebar">
        <!-- Khung gợi ý mẫu -->
        <div class="sample-picker">
          <div style="font-weight:800;font-size:0.85rem;color:#475569">💡 Mẫu hình gợi ý (Bấm để xem mẫu):</div>
          <div class="sample-tabs">
            <button class="sample-tab-btn ${k.currentSample===`boat`?`active`:``}" data-s="boat">⛵ Thuyền buồm</button>
            <button class="sample-tab-btn ${k.currentSample===`house`?`active`:``}" data-s="house">🏠 Ngôi nhà</button>
            <button class="sample-tab-btn ${k.currentSample===`tree`?`active`:``}" data-s="tree">🌲 Cây thông</button>
          </div>
          <div class="sample-preview-box" id="samplePreview">
            ${lt[k.currentSample].svg}
          </div>
          <div style="font-size:0.8rem;color:#64748b;text-align:center" id="sampleDesc">
            ${lt[k.currentSample].desc}
          </div>
        </div>

        <!-- Khay chứa mảnh hình -->
        <div class="brick-palette" style="padding:10px">
          <div style="font-weight:800;font-size:0.85rem;color:#1e293b;margin-bottom:8px">
            🎨 Mảnh ghép hình học (Kéo thả & Bấm để xoay):
          </div>
          <div id="piecesTray" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:90px"></div>
        </div>

        <!-- Các nút chức năng -->
        <div style="display:flex;gap:8px;justify-content:center">
          <button class="action-btn btn-green" id="btnFinishCreative" style="padding:10px 16px;font-size:0.95rem">
            ✨ Xong tác phẩm!
          </button>
          <button class="action-btn btn-orange" id="btnClearPaper" style="padding:10px 14px;font-size:0.95rem">
            🧹 Làm lại
          </button>
        </div>
      </div>
    </div>

    <div id="creativeFeedback" style="margin-top:14px"></div>
  `,document.querySelectorAll(`.sample-tab-btn`).forEach(e=>{e.addEventListener(`click`,()=>{document.querySelectorAll(`.sample-tab-btn`).forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`);let t=e.dataset.s;k.currentSample=t,document.getElementById(`samplePreview`).innerHTML=lt[t].svg,document.getElementById(`sampleDesc`).textContent=lt[t].desc,V(`click`),K(`Con hãy quan sát mẫu ${lt[t].name} và kéo các hình vào trang giấy trắng để sáng tạo theo nhé!`)})}),pt(),document.getElementById(`btnClearPaper`)?.addEventListener(`click`,()=>{V(`click`),pt(),K(`Đã dọn dẹp trang giấy trắng! Con thỏa sức sáng tạo ghép hình mới nhé!`)}),document.getElementById(`btnFinishCreative`)?.addEventListener(`click`,ht),K(`Trang giấy trắng kì diệu đã sẵn sàng! Con hãy kéo thả các mảnh hình tam giác, hình vuông, chữ nhật để sáng tạo thành thuyền buồm, ngôi nhà hoặc cây thông nhé!`),J(`navRow6`,{onBack:null,onNext:()=>ht(),canBack:!1,canNext:!0,nextLabel:`Kiểm chứng kết quả ➡`})}function pt(){let e=document.getElementById(`piecesTray`),t=document.getElementById(`paperCanvas`);!e||!t||(t.querySelectorAll(`.drag-shape`).forEach(e=>e.remove()),e.innerHTML=``,ut.forEach(n=>{let r=document.createElement(`div`);r.className=`drag-shape`,r.id=`p-`+n.id,r.style.width=n.w+`px`,r.style.height=n.h+`px`,r.style.cursor=`grab`,r.style.userSelect=`none`,r.style.touchAction=`none`,r.style.display=`inline-block`,r.style.position=`relative`,r.dataset.rotation=`0`,r.innerHTML=n.type===`tri`?`<svg width="${n.w}" height="${n.h}" viewBox="0 0 ${n.w} ${n.h}">
        <polygon points="${n.pts}" fill="${n.fill}" stroke="#fff" stroke-width="2"/>
      </svg>`:`<svg width="${n.w}" height="${n.h}" viewBox="0 0 ${n.w} ${n.h}">
        <rect width="${n.w}" height="${n.h}" rx="4" fill="${n.fill}" stroke="#fff" stroke-width="2"/>
      </svg>`,r.addEventListener(`click`,e=>{if(r.dataset.dragged===`true`)return;let t=(Number(r.dataset.rotation)+45)%360;r.dataset.rotation=t,r.style.transform=`rotate(${t}deg)`,V(`click`)}),mt(r,t),e.appendChild(r)}))}function mt(e,t){let n=!1,r=0,i=0,a=0,o=0,s=t=>{t.preventDefault(),n=!0,e.dataset.dragged=`false`;let s=t.touches?t.touches[0]:t,d=e.getBoundingClientRect();r=s.clientX-d.left,i=s.clientY-d.top,a=s.clientX,o=s.clientY,e.style.position=`fixed`,e.style.zIndex=`1000`,e.style.cursor=`grabbing`,c(s.clientX,s.clientY),document.addEventListener(`mousemove`,l),document.addEventListener(`touchmove`,l,{passive:!1}),document.addEventListener(`mouseup`,u),document.addEventListener(`touchend`,u)},c=(t,n)=>{e.style.left=t-r+`px`,e.style.top=n-i+`px`},l=t=>{if(!n)return;t.preventDefault();let r=t.touches?t.touches[0]:t;(Math.abs(r.clientX-a)>6||Math.abs(r.clientY-o)>6)&&(e.dataset.dragged=`true`),c(r.clientX,r.clientY)},u=a=>{if(!n)return;n=!1,e.style.cursor=`grab`,document.removeEventListener(`mousemove`,l),document.removeEventListener(`touchmove`,l),document.removeEventListener(`mouseup`,u),document.removeEventListener(`touchend`,u);let o=t.getBoundingClientRect(),s=a.changedTouches?a.changedTouches[0]:a;if(s.clientX>=o.left&&s.clientX<=o.right&&s.clientY>=o.top&&s.clientY<=o.bottom){V(`step`),t.appendChild(e),e.style.position=`absolute`,e.style.zIndex=`10`;let n=e.dataset.rotation||`0`,a=s.clientX-o.left-r,c=s.clientY-o.top-i;e.style.left=Math.max(0,Math.min(t.clientWidth-e.clientWidth,a))+`px`,e.style.top=Math.max(0,Math.min(t.clientHeight-e.clientHeight,c))+`px`,e.style.transform=`rotate(${n}deg)`}};e.addEventListener(`mousedown`,s),e.addEventListener(`touchstart`,s,{passive:!1})}function ht(){if((document.getElementById(`paperCanvas`)?.querySelectorAll(`.drag-shape`).length||0)<2){K(`Dũng sĩ hãy kéo ít nhất 2 hoặc 3 mảnh hình vào trang giấy trắng để tạo thành tác phẩm trước khi hoàn thành nhé!`);return}V(`win`),q(60),k.done.push(1);let e=document.getElementById(`creativeFeedback`);if(e){e.innerHTML=`
      <div class="prompt-box" style="background:#ecfdf5;border-color:#10b981">
        <div style="font-weight:800;font-size:1.15rem;color:#065f46;margin-bottom:8px">
          🎉 Tác phẩm tuyệt đẹp! Giờ Thần Kim Quy hỏi con:
        </div>
        <div style="font-size:1.05rem;color:#1e293b;font-weight:700">
          ❓ Em đã dùng những hình học nào để sáng tạo nên bức tranh của mình?
        </div>
        <div class="reason-grid" id="creativeQOpts" style="margin-top:12px"></div>
      </div>
    `;let t=[{t:`Hình tam giác, hình chữ nhật và hình vuông`,good:!0},{t:`Chỉ dùng hình tròn tròn xoe`,good:!1},{t:`Không dùng hình học nào cả`,good:!1}],n=document.getElementById(`creativeQOpts`);t.forEach(e=>{let t=document.createElement(`button`);t.className=`reason-btn`,t.textContent=e.t,t.addEventListener(`click`,()=>{e.good?(t.classList.add(`correct`),V(`correct`),q(50),n.querySelectorAll(`.reason-btn`).forEach(e=>e.disabled=!0),K(`Chính xác! Con đã vận dụng rất khéo léo các hình tam giác, hình chữ nhật và hình vuông để tạo ra tác phẩm sáng tạo của riêng mình!`,!0,()=>{setTimeout(()=>{Q(6,4,`Con đã hoàn thành bức tranh hình học sáng tạo xuất sắc! Thần Rùa Kim Quy rất tự hào!`)},1200)})):(t.classList.add(`wrong`),V(`wrong`),setTimeout(()=>t.classList.remove(`wrong`),500),K(`Con hãy nhìn lại các mảnh hình trên trang giấy trắng nhé: đó là những hình quen thuộc nào con vừa ghép nhỉ?`))}),n.appendChild(t)})}K(`Tác phẩm thật tuyệt vời! Thần Kim Quy hỏi con: Con đã dùng những hình học nào để ghép nên tác phẩm này?`)}var A={part:1,towerSlots:{},done:[]};function gt(){A.part=1,A.towerSlots={},A.done=[],j(1)}function j(e){A.part=e,Z(`g7pills`,4,e,A.done),e===1?_t():e===2?vt():e===3?St():e===4&&Lt()}function _t(){let e=document.getElementById(`g7area`);e.innerHTML=`
    <div class="prompt-box" style="font-size:0.9rem;color:#64748b">🏆 Ôn tập nhanh · Câu 1/2</div>
    <div class="prompt-box" style="font-size:1.2rem">
      ❓ <b>Khối lập phương</b> có bao nhiêu mặt và các mặt là hình gì?
    </div>
    <div class="reason-grid" id="g7q1Grid" style="margin:20px 0"></div>
  `;let t=[{t:`Có 6 mặt đều là hình vuông bằng nhau`,good:!0},{t:`Có 4 mặt hình vuông và 2 mặt hình chữ nhật`,good:!1},{t:`Có 3 mặt hình tam giác`,good:!1}],n=document.getElementById(`g7q1Grid`);t.forEach(e=>{let t=document.createElement(`button`);t.className=`reason-btn`,t.textContent=e.t,t.addEventListener(`click`,()=>{e.good?(t.classList.add(`correct`),V(`correct`),n.querySelectorAll(`.reason-btn`).forEach(e=>e.disabled=!0),A.done.push(1),K(`Chính xác! Khối lập phương có 6 mặt đều là hình vuông bằng nhau!`,!0,()=>{setTimeout(()=>j(2),1e3)})):(t.classList.add(`wrong`),V(`wrong`),setTimeout(()=>t.classList.remove(`wrong`),500),K(`Con nhớ lại đặc điểm khối lập phương nhé: 6 mặt đều là hình gì bằng nhau?`))}),n.appendChild(t)}),K(`Khởi động Chinh phục đỉnh cao! Khối lập phương có mấy mặt và các mặt là hình gì con nhỉ?`),J(`navRow7`,{onBack:null,onNext:()=>j(2),canBack:!1,canNext:!0,nextLabel:`Sang Câu 2 ➡`})}function vt(){let e=document.getElementById(`g7area`);e.innerHTML=`
    <div class="prompt-box" style="font-size:0.9rem;color:#64748b">🏆 Ôn tập nhanh · Câu 2/2</div>
    <div class="prompt-box" style="font-size:1.2rem">
      ❓ Khi thực hành đo độ dài đồ vật bằng thước kẻ, <b>vạch nào</b> phải trùng với đầu đồ vật?
    </div>
    <div class="reason-grid" id="g7q2Grid" style="margin:20px 0"></div>
  `;let t=[{t:`Vạch số 0 trên thước kẻ`,good:!0},{t:`Vạch số 1 trên thước kẻ`,good:!1},{t:`Mép ngoài cùng của thước kẻ`,good:!1}],n=document.getElementById(`g7q2Grid`);t.forEach(e=>{let t=document.createElement(`button`);t.className=`reason-btn`,t.textContent=e.t,t.addEventListener(`click`,()=>{e.good?(t.classList.add(`correct`),V(`correct`),n.querySelectorAll(`.reason-btn`).forEach(e=>e.disabled=!0),A.done.push(2),K(`Rất chính xác! Luôn luôn đặt vạch số 0 trùng với một đầu đồ vật khi đo!`,!0,()=>{setTimeout(()=>j(3),1e3)})):(t.classList.add(`wrong`),V(`wrong`),setTimeout(()=>t.classList.remove(`wrong`),500),K(`Chưa đúng rồi! Khi đo cm, ta bắt đầu đếm từ vạch số mấy con nhỉ?`))}),n.appendChild(t)}),K(`Khi đo độ dài bằng thước, vạch số mấy phải trùng với một đầu của đồ vật?`),J(`navRow7`,{onBack:()=>j(1),onNext:()=>j(3),canBack:!0,canNext:!0,nextLabel:`Sang Bài 1 (Xếp tháp gạch) ➡`})}var yt={W:68,H:26,dX:20,dY:-12,baseX:42,baseY:168,layerColors:{1:`orange`,2:`gray`,3:`orange`,4:`gray`,5:`orange`}};function bt(e,t){let{W:n,H:r,dX:i,dY:a,baseX:o,baseY:s}=yt,c=o+(5-e)*(n/2),l=s-(5-e)*r,u=c+(t-1)*n,d=l;return{bx:u,by:d,W:n,H:r,dX:i,dY:a,front:`${u},${d} ${u+n},${d} ${u+n},${d+r} ${u},${d+r}`,top:`${u},${d} ${u+i},${d+a} ${u+n+i},${d+a} ${u+n},${d}`,right:`${u+n},${d} ${u+n+i},${d+a} ${u+n+i},${d+r+a} ${u+n},${d+r}`}}function xt(e){let t=e===`orange`,n=t?`url(#gTopOr)`:`url(#gTopGr)`,r=t?`url(#gFrontOr)`:`url(#gFrontGr)`,i=t?`url(#gRightOr)`:`url(#gRightGr)`,a=t?`#fff7ed`:`#f8fafc`;return`
    <svg viewBox="0 0 74 34" class="brick-3d-thumb">
      <defs>
        <linearGradient id="gTopOr" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffb26b"/><stop offset="100%" stop-color="#ea580c"/>
        </linearGradient>
        <linearGradient id="gFrontOr" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#c2410c"/>
        </linearGradient>
        <linearGradient id="gRightOr" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#c2410c"/><stop offset="100%" stop-color="#9a3412"/>
        </linearGradient>
        <linearGradient id="gTopGr" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
        <linearGradient id="gFrontGr" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#64748b"/><stop offset="100%" stop-color="#475569"/>
        </linearGradient>
        <linearGradient id="gRightGr" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#334155"/>
        </linearGradient>
      </defs>
      <!-- Top Face -->
      <polygon points="4,11 18,2 68,2 54,11" fill="${n}" stroke="${a}" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- Right Face -->
      <polygon points="54,11 68,2 68,20 54,29" fill="${i}" stroke="${a}" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- Front Face -->
      <polygon points="4,11 54,11 54,29 4,29" fill="${r}" stroke="${a}" stroke-width="1.8" stroke-linejoin="round"/>
    </svg>
  `}function St(){let e=document.getElementById(`g7area`);A.towerSlots={};for(let e=1;e<=5;e++)for(let t=1;t<=e;t++)A.towerSlots[`${e}-${t}`]=null;let t=``;for(let e=5;e>=1;e--){let n=yt.layerColors[e];for(let r=1;r<=e;r++){let{bx:i,by:a,W:o,H:s,front:c,top:l,right:u}=bt(e,r),d=`${e}-${r}`,f=i+o/2,p=a+s/2+4;t+=`
        <g class="tower-slot-g" id="slot-g-${d}" data-layer="${e}" data-col="${r}" data-key="${d}" data-target="${n}">
          <!-- Top Face -->
          <polygon id="poly-top-${d}" points="${l}" class="slot-poly-top"
            fill="rgba(241, 245, 249, 0.45)" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
          <!-- Right Face -->
          <polygon id="poly-right-${d}" points="${u}" class="slot-poly-right"
            fill="rgba(203, 213, 225, 0.4)" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
          <!-- Front Face -->
          <polygon id="poly-front-${d}" points="${c}" class="slot-poly-front"
            fill="rgba(248, 250, 252, 0.65)" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,2"/>
          <!-- Highlight edge line -->
          <line id="line-hi-${d}" x1="${i}" y1="${a}" x2="${i+o}" y2="${a}"
            stroke="#ffffff" stroke-opacity="0" stroke-width="1.2"/>
          <!-- Text label (mờ khi chưa xếp) -->
          <text id="txt-${d}" x="${f}" y="${p}" font-size="11" font-weight="900"
            font-family="sans-serif" text-anchor="middle" fill="#94a3b8" pointer-events="none">Tầng ${e}</text>
        </g>
      `}}e.innerHTML=`
    <div class="prompt-box">
      🧱 <b>Bài 1:</b> Cho các viên gạch màu nâu (cam) và xám, em hãy xếp thành hình toà tháp 5 tầng (lưu ý dùng hết số gạch để xếp).
    </div>

    <div class="tower-game-wrap">
      <!-- Toà tháp 5 tầng phối cảnh 3D xếp khít -->
      <div class="tower-build-zone">
        <div style="font-weight:800;font-size:0.95rem;color:#b45309;margin-bottom:8px;display:flex;align-items:center;gap:6px">
          🏰 <b>Toà tháp 5 tầng</b> <span>(Kéo gạch vào các tầng xếp khít)</span>
        </div>

        <div class="tower-svg-container" id="towerSvgWrap">
          <svg viewBox="0 0 460 215" id="towerSvg">
            <defs>
              <linearGradient id="gradTopOrange" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffb26b"/><stop offset="100%" stop-color="#ea580c"/>
              </linearGradient>
              <linearGradient id="gradFrontOrange" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#c2410c"/>
              </linearGradient>
              <linearGradient id="gradRightOrange" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#c2410c"/><stop offset="100%" stop-color="#9a3412"/>
              </linearGradient>
              <linearGradient id="gradTopGray" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#64748b"/>
              </linearGradient>
              <linearGradient id="gradFrontGray" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#64748b"/><stop offset="100%" stop-color="#475569"/>
              </linearGradient>
              <linearGradient id="gradRightGray" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#334155"/>
              </linearGradient>
            </defs>
            ${t}
          </svg>
        </div>

        <div style="font-size:0.82rem;color:#64748b;margin-top:8px;font-weight:700">
          💡 <i>Mẹo: Con có thể bấm vào viên gạch đã xếp trên tháp để gỡ ra khay rời!</i>
        </div>
      </div>

      <!-- Khay gạch rời & Điền số -->
      <div class="brick-tray-zone">
        <div class="brick-palette">
          <div class="brick-palette-title">
            <span>🧱 <b>Kho gạch rời</b> (Kéo thả hoặc Bấm vào gạch):</span>
          </div>

          <!-- Nhóm 9 gạch cam -->
          <div class="brick-subgroup">
            <div class="brick-subgroup-lbl">
              <span style="font-size:1.1rem">🟧</span> Gạch màu cam (nâu) — Còn lại: <b id="remBrownCount" style="color:#ea580c">9</b>/9 viên
            </div>
            <div class="brick-3d-grid" id="trayBrownGrid"></div>
          </div>

          <!-- Nhóm 6 gạch xám -->
          <div class="brick-subgroup">
            <div class="brick-subgroup-lbl">
              <span style="font-size:1.1rem">⬛</span> Gạch màu xám — Còn lại: <b id="remGrayCount" style="color:#475569">6</b>/6 viên
            </div>
            <div class="brick-3d-grid" id="trayGrayGrid"></div>
          </div>

          <!-- Các nút thao tác -->
          <div class="brick-actions-row">
            <button class="action-btn btn-blue" id="btnAutoStack" style="padding:8px 16px;font-size:0.88rem;min-height:auto">
              ⚡ Xếp nhanh mẫu tháp
            </button>
            <button class="action-btn btn-orange" id="btnResetTower" style="padding:8px 16px;font-size:0.88rem;min-height:auto">
              🔄 Xếp lại từ đầu
            </button>
          </div>
        </div>

        <!-- Ô điền số theo chuẩn docx -->
        <div class="brick-inputs-box">
          <div style="margin-bottom:8px;font-size:1rem;color:#92400e">❓ <b>Điền số thích hợp vào ô trống:</b></div>
          <div style="line-height:2.1">
            Em đã dùng <input type="number" id="inputBrown" class="number-input-field" min="0" max="20" placeholder="?"> viên gạch màu nâu (cam)<br>
            và <input type="number" id="inputGray" class="number-input-field" min="0" max="20" placeholder="?"> viên gạch màu xám để xếp toà tháp.
          </div>
          <div style="margin-top:12px;text-align:center">
            <button class="action-btn btn-green" id="btnCheckTower" style="padding:10px 24px;font-size:1.05rem;min-height:auto">
              ✅ Kiểm tra kết quả
            </button>
          </div>
        </div>
      </div>
    </div>
    <div id="towerFeedback" style="margin-top:10px"></div>
  `,Ct(),jt(),document.getElementById(`btnAutoStack`)?.addEventListener(`click`,()=>{V(`step`),Nt()}),document.getElementById(`btnResetTower`)?.addEventListener(`click`,()=>{V(`click`),Pt()}),document.getElementById(`btnCheckTower`)?.addEventListener(`click`,It),K(`Bài 1: Cho các viên gạch màu nâu và xám, em hãy kéo thả các viên gạch vào toà tháp 5 tầng và đếm xem đã dùng bao nhiêu viên gạch mỗi loại nhé!`),J(`navRow7`,{onBack:()=>j(2),onNext:()=>j(4),canBack:!0,canNext:!0,nextLabel:`Sang Bài 2 (Đếm lâu đài) ➡`})}function Ct(){let e=document.getElementById(`trayBrownGrid`),t=document.getElementById(`trayGrayGrid`);if(!(!e||!t)){e.innerHTML=``,t.innerHTML=``;for(let t=1;t<=9;t++){let n=document.createElement(`div`);n.className=`brick-3d-item`,n.id=`tray-item-brown-${t}`,n.dataset.color=`orange`,n.dataset.index=t,n.title=`Gạch cam số ${t} (Kéo hoặc Bấm để xếp)`,n.innerHTML=xt(`orange`),wt(n,`orange`),e.appendChild(n)}for(let e=1;e<=6;e++){let n=document.createElement(`div`);n.className=`brick-3d-item`,n.id=`tray-item-gray-${e}`,n.dataset.color=`gray`,n.dataset.index=e,n.title=`Gạch xám số ${e} (Kéo hoặc Bấm để xếp)`,n.innerHTML=xt(`gray`),wt(n,`gray`),t.appendChild(n)}M()}}function wt(e,t){let n=!1,r=!1,i=0,a=0,o=null,s=t=>{e.classList.contains(`is-used`)||(n=!0,r=!1,i=t.clientX,a=t.clientY,window.addEventListener(`pointermove`,c),window.addEventListener(`pointerup`,l),window.addEventListener(`pointercancel`,l))},c=s=>{if(!n)return;let c=s.clientX-i,l=s.clientY-a;!r&&Math.hypot(c,l)>6&&(r=!0,e.classList.add(`is-dragging`),o=document.createElement(`div`),o.className=`brick-drag-ghost`,o.innerHTML=xt(t),document.body.appendChild(o)),r&&o&&(o.style.left=s.clientX+`px`,o.style.top=s.clientY+`px`,Tt(s.clientX,s.clientY,t))},l=i=>{if(n){if(n=!1,window.removeEventListener(`pointermove`,c),window.removeEventListener(`pointerup`,l),window.removeEventListener(`pointercancel`,l),e.classList.remove(`is-dragging`),r){o&&=(o.remove(),null);let n=Dt(i.clientX,i.clientY,t);Et(),n&&(kt(n.dataset.key,t),e.classList.add(`is-used`),M(),V(`step`))}else{let n=Ot(t);n&&(kt(n,t),e.classList.add(`is-used`),M(),V(`step`))}}};e.addEventListener(`pointerdown`,s)}function Tt(e,t,n){Et();let r=Dt(e,t,n);r&&r.classList.add(`hover-target`)}function Et(){document.querySelectorAll(`.tower-slot-g.hover-target`).forEach(e=>{e.classList.remove(`hover-target`)})}function Dt(e,t,n){let r=document.elementsFromPoint(e,t);for(let e of r){let t=e.closest(`.tower-slot-g`);if(t){let e=t.dataset.key;if(!A.towerSlots[e]&&t.dataset.target===n)return t}}let i=document.getElementById(`towerSvg`);if(!i)return null;let a=i.getBoundingClientRect();if(e>=a.left-20&&e<=a.right+20&&t>=a.top-20&&t<=a.bottom+20){let r=null,i=70;return document.querySelectorAll(`.tower-slot-g[data-target="${n}"]`).forEach(n=>{let a=n.dataset.key;if(!A.towerSlots[a]){let a=n.getBoundingClientRect(),o=a.left+a.width/2,s=a.top+a.height/2,c=Math.hypot(e-o,t-s);c<i&&(i=c,r=n)}}),r}return null}function Ot(e){for(let t=5;t>=1;t--)if(yt.layerColors[t]===e)for(let e=1;e<=t;e++){let n=`${t}-${e}`;if(!A.towerSlots[n])return n}return null}function kt(e,t){A.towerSlots[e]=t;let n=document.getElementById(`slot-g-${e}`);if(!n)return;let r=t===`orange`,i=document.getElementById(`poly-top-${e}`),a=document.getElementById(`poly-right-${e}`),o=document.getElementById(`poly-front-${e}`),s=document.getElementById(`line-hi-${e}`),c=document.getElementById(`txt-${e}`),l=r?`#fff7ed`:`#f8fafc`;i&&(i.setAttribute(`fill`,r?`url(#gradTopOrange)`:`url(#gradTopGray)`),i.setAttribute(`stroke`,l),i.setAttribute(`stroke-width`,`2.1`),i.setAttribute(`stroke-linejoin`,`round`),i.removeAttribute(`stroke-dasharray`)),a&&(a.setAttribute(`fill`,r?`url(#gradRightOrange)`:`url(#gradRightGray)`),a.setAttribute(`stroke`,l),a.setAttribute(`stroke-width`,`2.1`),a.setAttribute(`stroke-linejoin`,`round`),a.removeAttribute(`stroke-dasharray`)),o&&(o.setAttribute(`fill`,r?`url(#gradFrontOrange)`:`url(#gradFrontGray)`),o.setAttribute(`stroke`,l),o.setAttribute(`stroke-width`,`2.4`),o.setAttribute(`stroke-linejoin`,`round`),o.removeAttribute(`stroke-dasharray`)),s&&s.setAttribute(`stroke-opacity`,`0`),c&&(c.style.display=`none`),n.classList.add(`is-filled`,`just-snapped`),setTimeout(()=>n.classList.remove(`just-snapped`),400),Ft()}function At(e){let t=A.towerSlots[e];if(!t)return;A.towerSlots[e]=null;let n=document.getElementById(`slot-g-${e}`);if(!n)return;let[r]=e.split(`-`),i=document.getElementById(`poly-top-${e}`),a=document.getElementById(`poly-right-${e}`),o=document.getElementById(`poly-front-${e}`),s=document.getElementById(`line-hi-${e}`),c=document.getElementById(`txt-${e}`);i&&(i.setAttribute(`fill`,`rgba(241, 245, 249, 0.45)`),i.setAttribute(`stroke`,`#94a3b8`),i.setAttribute(`stroke-width`,`1`),i.setAttribute(`stroke-dasharray`,`3,2`)),a&&(a.setAttribute(`fill`,`rgba(203, 213, 225, 0.4)`),a.setAttribute(`stroke`,`#94a3b8`),a.setAttribute(`stroke-width`,`1`),a.setAttribute(`stroke-dasharray`,`3,2`)),o&&(o.setAttribute(`fill`,`rgba(248, 250, 252, 0.65)`),o.setAttribute(`stroke`,`#64748b`),o.setAttribute(`stroke-width`,`1.4`),o.setAttribute(`stroke-dasharray`,`4,2`)),s&&s.setAttribute(`stroke-opacity`,`0`),c&&(c.style.display=``,c.textContent=`Tầng ${r}`),n.classList.remove(`is-filled`),Mt(t),M(),V(`click`)}function jt(){document.querySelectorAll(`.tower-slot-g`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.key;A.towerSlots[t]&&At(t)})})}function Mt(e){let t=e===`orange`?`#trayBrownGrid .brick-3d-item.is-used`:`#trayGrayGrid .brick-3d-item.is-used`,n=document.querySelectorAll(t);n.length>0&&n[n.length-1].classList.remove(`is-used`)}function M(){let e=document.querySelectorAll(`#trayBrownGrid .brick-3d-item:not(.is-used)`).length,t=document.querySelectorAll(`#trayGrayGrid .brick-3d-item:not(.is-used)`).length,n=document.getElementById(`remBrownCount`),r=document.getElementById(`remGrayCount`);n&&(n.textContent=e),r&&(r.textContent=t)}function Nt(){for(let e=1;e<=5;e++){let t=yt.layerColors[e];for(let n=1;n<=e;n++)kt(`${e}-${n}`,t)}document.querySelectorAll(`.brick-3d-item`).forEach(e=>e.classList.add(`is-used`)),M(),K(`Toà tháp 5 tầng đã được xếp hoàn chỉnh khít rịt! Giờ con hãy đếm số viên gạch màu nâu (cam) và màu xám rồi điền vào ô trống nhé!`)}function Pt(){for(let e=1;e<=5;e++)for(let t=1;t<=e;t++)A.towerSlots[`${e}-${t}`]&&At(`${e}-${t}`);document.querySelectorAll(`.brick-3d-item`).forEach(e=>e.classList.remove(`is-used`)),M(),K(`Đã dọn sạch toà tháp! Con hãy tự tay kéo thả các viên gạch vào từng tầng để hoàn thành toà tháp 5 tầng nhé!`)}function Ft(){let e=0;for(let t in A.towerSlots)A.towerSlots[t]&&e++;e===15&&(V(`correct`),K(`Tuyệt vời! Con đã xếp đủ 5 tầng toà tháp với 15 viên gạch! Giờ hãy đếm số viên gạch màu nâu và màu xám rồi điền vào ô trống nhé!`))}function It(){let e=Number(document.getElementById(`inputBrown`)?.value),t=Number(document.getElementById(`inputGray`)?.value),n=document.getElementById(`towerFeedback`);if(e===9&&t===6)V(`correct`),q(50),A.done.push(3),n&&(n.innerHTML=`
        <div style="background:#d1fae5;border-radius:14px;padding:14px;font-weight:800;color:#065f46;text-align:center;box-shadow:0 4px 12px rgba(16,185,129,0.2)">
          ✅ Hoàn toàn chính xác! Em đã dùng 9 viên gạch màu nâu và 6 viên gạch màu xám để xếp toà tháp 5 tầng!
        </div>
      `),K(`Tuyệt đỉnh! Con đã đếm rất chính xác: 9 viên gạch nâu và 6 viên gạch xám, tổng cộng 15 viên gạch!`,!0,()=>{setTimeout(()=>j(4),1400)});else{V(`wrong`);let r=``;r=e!==9&&t!==6?`Con đếm lại cả hai màu nhé: Tầng 1, 3, 5 là gạch nâu (1 + 3 + 5 = 9), Tầng 2, 4 là gạch xám (2 + 4 = 6)!`:e===9?`Số gạch màu xám chưa đúng rồi. Tầng 2 có 2 viên, tầng 4 có 4 viên: 2 + 4 = mấy nhỉ?`:`Số gạch màu nâu chưa đúng rồi. Tầng 1 có 1 viên, tầng 3 có 3 viên, tầng 5 có 5 viên: 1 + 3 + 5 = mấy nhỉ?`,n&&(n.innerHTML=`<div style="background:#fee2e2;border-radius:14px;padding:12px;font-weight:700;color:#991b1b;text-align:center">❌ ${r}</div>`),K(r)}}function Lt(){let e=document.getElementById(`g7area`);e.innerHTML=`
    <div class="prompt-box">
      🏰 <b>Bài 2:</b> Quan sát bức tranh toà lâu đài kì diệu và đếm số lượng các khối hình:
    </div>

    <div class="castle-inspect-wrap">
      <!-- Ảnh toà lâu đài đồ chơi chuẩn docx -->
      <div class="castle-img-card">
        <img src="/assets/castle-blocks.jpg" alt="Toà lâu đài đồ chơi hình khối">
      </div>

      <!-- Khung trả lời câu hỏi -->
      <div class="castle-quiz-card">
        <div class="brick-inputs-box" style="font-size:1.1rem">
          <div style="margin-bottom:12px;color:#1e3a8a;font-size:1.2rem">🏰 <b>Toà lâu đài có:</b></div>
          <div style="margin-bottom:14px">
            Có: <input type="number" id="inputCube" class="number-input-field" min="0" max="30" placeholder="?"> <b>khối lập phương</b>.
          </div>
          <div style="margin-bottom:16px">
            Có: <input type="number" id="inputBox" class="number-input-field" min="0" max="30" placeholder="?"> <b>khối hộp chữ nhật</b>.
          </div>
          <div style="text-align:center">
            <button class="action-btn btn-green" id="btnCheckCastle" style="padding:10px 24px;font-size:1.05rem">
              ✅ Kiểm tra & Hoàn thành
            </button>
          </div>
        </div>
        <div class="note-sm" style="background:#eff6ff;padding:10px;border-radius:10px;border:1px solid #bfdbfe;color:#1e40af">
          💡 <b>Gợi ý của Thần Kim Quy:</b><br>
          - Khối lập phương là các khối vuông (xanh lá, xanh lam, tím mỗi bên 3 khối + 1 vàng ở cột cờ).<br>
          - Khối hộp chữ nhật là các khối đỏ, cam nằm ngang (2 mỗi bên = 4) + 2 cột đứng + 1 xanh lam nằm.
        </div>
      </div>
    </div>
    <div id="castleFeedback" style="margin-top:12px"></div>
  `,document.getElementById(`btnCheckCastle`)?.addEventListener(`click`,Rt),K(`Bài 2: Con hãy quan sát thật kỹ bức tranh lâu đài kì diệu, đếm xem có bao nhiêu khối lập phương và khối hộp chữ nhật nhé!`),J(`navRow7`,{onBack:()=>j(3),onNext:()=>{Q(7,5,`Chúc mừng dũng sĩ đã xuất sắc chinh phục toàn bộ 7 thử thách trong Vương quốc Toán học!`)},canBack:!0,canNext:!0,nextLabel:`Hoàn thành ➡`})}function Rt(){let e=Number(document.getElementById(`inputCube`)?.value),t=Number(document.getElementById(`inputBox`)?.value),n=document.getElementById(`castleFeedback`),r=e===7,i=t===7;if(r&&i)V(`win`),q(120),A.done.push(4),n&&(n.innerHTML=`
        <div style="background:#d1fae5;border-radius:14px;padding:16px;font-weight:800;color:#065f46;text-align:center;font-size:1.15rem">
          🎉 XUẤT SẮC! Dũng sĩ đã đếm rất chính xác: Có ${e} khối lập phương và ${t} khối hộp chữ nhật trong toà lâu đài!
        </div>
      `),K(`Xuất sắc vô cùng! Dũng sĩ đã vượt qua Thử thách cuối cùng: Chinh phục đỉnh cao! Cả 7 điều kì diệu của Vương quốc Toán học đã được mở ra!`,!0,()=>{setTimeout(()=>{Q(7,5,`Chúc mừng dũng sĩ đã xuất sắc chinh phục toàn bộ 7 thử thách trong Vương quốc Toán học!`),setTimeout(()=>{Cn()},1500)},1200)});else{V(`wrong`);let e=``;e=!r&&!i?`Con đếm lại cả hai loại khối nhé: Toà lâu đài có 7 khối lập phương và 7 khối hộp chữ nhật!`:r?`Số khối hộp chữ nhật chưa đúng. Con đếm lại nhé: đỏ + cam nằm ngang 2 mỗi bên = 4, cộng 2 cột đứng + 1 xanh lam nằm = 7 khối!`:`Số khối lập phương chưa đúng. Con đếm lại nhé: xanh lá + xanh lam + tím mỗi bên 3 khối = 6, cộng 1 khối vàng ở cột cờ = 7 khối!`,n&&(n.innerHTML=`<div style="background:#fef3c7;border-radius:14px;padding:12px;font-weight:700;color:#92400e;text-align:center">💡 ${e}</div>`),K(e)}}var zt={apiKey:``,authDomain:``,projectId:``,storageBucket:``,messagingSenderId:``,appId:``};zt.apiKey&&zt.projectId&&zt.appId&&(window.APP_FIREBASE_CONFIG=zt);var N=window.CLASSROOM_SYNC,P=window.QB,Bt=`PHẦN I. TRẮC NGHIỆM (Toán Lớp 1 — Hình học & Đo lường)

Câu 1: Hình nào sau đây có 3 đoạn khép kín tạo thành?
A. Hình tròn
*B. Hình tam giác
C. Hình vuông
D. Hình chữ nhật
Lời giải: Hình tam giác có 3 đoạn khép kín tạo thành.

Câu 2: Hình nào tròn xoe, không có đoạn nào?
*A. Hình tròn
B. Hình vuông
C. Hình tam giác
D. Hình chữ nhật
Lời giải: Hình tròn có dáng tròn xoe, không có đoạn nào.

Câu 3: Khối lập phương (như khối ru-bích) có tất cả bao nhiêu mặt hình vuông?
A. 4 mặt
B. 5 mặt
*C. 6 mặt
D. 8 mặt
Lời giải: Khối lập phương có 6 mặt đều là hình vuông bằng nhau.

Câu 4: Khi đo độ dài bút chì bằng thước xăng-ti-mét ($\\text{cm}$), một đầu bút chì cần đặt trùng với vạch số mấy?
*A. Vạch số 0
B. Vạch số 1
C. Vạch số 5
D. Vạch số 10
Lời giải: Khi đo bằng thước kẻ, luôn đặt một đầu đồ vật sát trùng vạch số 0.

Câu 5: Khi kim ngắn chỉ số 7 và kim dài chỉ số 12, đồng hồ chỉ mấy giờ?
A. 12 giờ
*B. 7 giờ
C. 6 giờ
D. 8 giờ
Lời giải: Kim dài chỉ số 12 là giờ đúng, kim ngắn chỉ số 7 nên là 7 giờ.
`,Vt=`toan1_kydieu_kimquy_state`,F={sound:!0,stars:{1:0,2:0,3:0,4:0,5:0,6:0,7:0},scores:{1:0,2:0,3:0,4:0,5:0,6:0,7:0}},I={gid:null,startedAt:0,correctCount:0,wrongAttempts:0},L=null;function Ht(){try{localStorage.setItem(Vt,JSON.stringify(F))}catch{}}function Ut(){try{let e=localStorage.getItem(Vt);if(e){let t=JSON.parse(e);Object.assign(F,t),F.stars||={1:0,2:0,3:0,4:0,5:0,6:0,7:0},F.scores||={1:0,2:0,3:0,4:0,5:0,6:0,7:0};for(let e=1;e<=7;e++)(F.stars[e]||0)>0&&!(F.scores[e]>0)&&(F.scores[e]=100)}}catch{}}function Wt(){return Object.values(F.stars).reduce((e,t)=>e+t,0)}function Gt(e){return(F.scores[e]||0)>0||(F.stars[e]||0)>0}function Kt(){let e=document.getElementById(`totalStars`);e&&(e.textContent=Wt());let n=t(F.scores,7),r=document.getElementById(`hdrTotalScore`);r&&(r.textContent=n.totalScore);let i=document.getElementById(`homeTotalScoreTxt`);i&&(i.innerHTML=`Tổng hành trình 7 thử thách: <b>${n.totalScore} / ${n.maxTotal} điểm</b> (${n.completedCount}/7 đã hoàn thành)`);let a=document.getElementById(`homeProgFill`);a&&(a.style.width=`${n.percent}%`)}function R(){if(!N)return;let e=N.getProfileLabel(),t=document.getElementById(`btnProfileHeader`);t&&(t.textContent=e.length>28?e.slice(0,27)+`…`:e);let n=document.getElementById(`homeProfileText`);n&&(n.textContent=e)}var z=null;function qt(){if(!z)try{z=new(window.AudioContext||window.webkitAudioContext)}catch{}return z&&z.state===`suspended`&&z.resume(),z}window.addEventListener(`pointerdown`,()=>{z&&z.state===`suspended`&&z.resume(),!Y&&F.sound&&!Jt&&Zt(`home`)},{once:!0});function B(e,t,n,r,i){let a=qt();if(!a)return;let o=a.createOscillator(),s=a.createGain();o.type=n||`sine`,o.frequency.value=e;let c=a.currentTime+(r||0);s.gain.setValueAtTime(1e-4,c),s.gain.exponentialRampToValueAtTime(i||.2,c+.02),s.gain.exponentialRampToValueAtTime(1e-4,c+t),o.connect(s),s.connect(a.destination),o.start(c),o.stop(c+t)}function V(e){Y!=null&&I.gid===Y&&(e===`correct`?I.correctCount+=1:e===`wrong`&&(I.wrongAttempts+=1)),F.sound&&(e===`correct`?(B(523,.12,`triangle`),B(659,.12,`triangle`,.1),B(784,.18,`triangle`,.22),B(1046,.28,`triangle`,.38)):e===`wrong`?(B(200,.18,`sine`),B(160,.22,`sine`,.16)):e===`click`?B(600,.06,`square`,0,.06):e===`step`?B(400,.06,`square`,0,.08):e===`win`&&(B(523,.1,`triangle`),B(659,.1,`triangle`,.1),B(784,.1,`triangle`,.2),B(1046,.35,`triangle`,.3)))}var Jt=null,Yt=0,Xt={home:{tempo:240,notes:[{n:523.25,d:.15,type:`sine`},{n:659.25,d:.15,type:`sine`},{n:783.99,d:.15,type:`sine`},{n:880,d:.22,type:`sine`},{n:1046.5,d:.25,type:`sine`},{n:880,d:.15,type:`sine`},{n:783.99,d:.22,type:`sine`},{n:0,d:.12,type:`sine`}]},1:{tempo:280,notes:[{n:523.25,d:.18,type:`sine`},{n:659.25,d:.18,type:`sine`},{n:783.99,d:.18,type:`sine`},{n:1046.5,d:.28,type:`sine`},{n:880,d:.18,type:`sine`},{n:783.99,d:.18,type:`sine`},{n:659.25,d:.3,type:`sine`},{n:0,d:.15,type:`sine`}]},2:{tempo:320,notes:[{n:392,d:.2,type:`triangle`},{n:493.88,d:.2,type:`triangle`},{n:587.33,d:.2,type:`triangle`},{n:659.25,d:.3,type:`triangle`},{n:587.33,d:.2,type:`triangle`},{n:493.88,d:.2,type:`triangle`},{n:392,d:.35,type:`triangle`},{n:0,d:.15,type:`triangle`}]},3:{tempo:220,notes:[{n:440,d:.12,type:`square`},{n:0,d:.08,type:`square`},{n:554.37,d:.12,type:`square`},{n:0,d:.08,type:`square`},{n:659.25,d:.15,type:`square`},{n:880,d:.22,type:`square`},{n:659.25,d:.15,type:`square`},{n:0,d:.1,type:`square`}]},4:{tempo:300,notes:[{n:440,d:.18,type:`triangle`},{n:493.88,d:.18,type:`triangle`},{n:523.25,d:.18,type:`triangle`},{n:587.33,d:.25,type:`triangle`},{n:523.25,d:.18,type:`triangle`},{n:493.88,d:.18,type:`triangle`},{n:440,d:.3,type:`triangle`},{n:0,d:.15,type:`triangle`}]},5:{tempo:350,notes:[{n:523.25,d:.15,type:`sine`},{n:392,d:.15,type:`sine`},{n:659.25,d:.15,type:`sine`},{n:392,d:.15,type:`sine`},{n:783.99,d:.22,type:`sine`},{n:659.25,d:.18,type:`sine`},{n:523.25,d:.3,type:`sine`},{n:0,d:.15,type:`sine`}]},6:{tempo:360,notes:[{n:392,d:.22,type:`triangle`},{n:440,d:.22,type:`triangle`},{n:523.25,d:.22,type:`triangle`},{n:659.25,d:.32,type:`triangle`},{n:523.25,d:.22,type:`triangle`},{n:440,d:.22,type:`triangle`},{n:392,d:.4,type:`triangle`},{n:0,d:.2,type:`triangle`}]},7:{tempo:210,notes:[{n:523.25,d:.14,type:`triangle`},{n:659.25,d:.14,type:`triangle`},{n:783.99,d:.14,type:`triangle`},{n:1046.5,d:.22,type:`triangle`},{n:880,d:.14,type:`triangle`},{n:1046.5,d:.28,type:`triangle`},{n:1174.66,d:.35,type:`triangle`},{n:0,d:.12,type:`triangle`}]}};function Zt(e=`home`){if(Qt(),!F.sound)return;let t=qt();if(!t)return;let n=Xt[e]||Xt.home;Yt=0,Jt=setInterval(()=>{if(!F.sound){Qt();return}let e=n.notes[Yt%n.notes.length];if(Yt++,e.n>0){let n=t.createOscillator(),r=t.createGain();n.type=e.type||`sine`,n.frequency.value=e.n;let i=t.currentTime,a=e.type===`square`?.012:.022;r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(a,i+.02),r.gain.exponentialRampToValueAtTime(1e-4,i+e.d),n.connect(r),r.connect(t.destination),n.start(i),n.stop(i+e.d)}},n.tempo)}function Qt(){Jt&&=(clearInterval(Jt),null)}var H=null,$t=null,U=0,W=null;function en(){if(!window.speechSynthesis)return;let e=speechSynthesis.getVoices();if(!e.length)return;let t=e.filter(e=>e.lang&&e.lang.toLowerCase().replace(`_`,`-`).startsWith(`vi`));$t=t.length>0?t.find(e=>{let t=e.name.toLowerCase();return[`hoaimy`,`linh`,`female`,`nữ`,`chi`,`mai`,`lan`,`google`].some(e=>t.includes(e))})||t[0]:null}`speechSynthesis`in window&&(en(),speechSynthesis.onvoiceschanged=en);function G(){if(U+=1,W&&=(clearTimeout(W),null),H){try{H.pause(),H.currentTime=0}catch{}H=null}if(`speechSynthesis`in window)try{window.speechSynthesis.cancel()}catch{}}function tn(e,t=null){if(G(),!F.sound){t&&setTimeout(t,500);return}let n=new Audio(e);H=n,n.onended=()=>{H=null,t&&t()},n.onerror=()=>{H=null,t&&t()};let r=n.play();r&&r.catch&&r.catch(()=>{H=null,t&&t()})}function nn(e){if(!e)return[];let t=e.match(/[^.!?:]+[.!?:]*/g)||[e],n=[];for(let e of t)e=e.trim(),e&&n.push(e);return n.length?n:[e]}function rn(e,t,n,r){let i=nn(e),a=0;function o(){if(t!==U)return;if(a>=i.length){H=null,n&&(W=setTimeout(()=>{t===U&&n()},300));return}let e=i[a++],s=`https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(e)}&tl=vi&client=tw-ob`,c=new Audio(s);H=c;let l=setTimeout(()=>{t===U&&c===H&&(c.pause(),H=null,r())},3500);c.onended=()=>{clearTimeout(l),t===U&&(W=setTimeout(o,300))},c.onerror=()=>{clearTimeout(l),t===U&&(H=null,r())};let u=c.play();u&&u.catch&&u.catch(()=>{clearTimeout(l),t===U&&(H=null,r())})}o()}function an(e,t=null){let n=String(e).replace(/<[^>]*>/g,``).replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{1F1E6}-\u{1F1FF}\u{200D}\u{FE0F}]/gu,``).trim();G();let r=U,i=!1,a=()=>{i||r!==U||(i=!0,W&&=(clearTimeout(W),null),t&&t())};if(!n){a();return}let o=Math.max(2200,Math.ceil(n.length*85));if(!F.sound){W=setTimeout(a,Math.min(o,2500));return}rn(n,r,a,()=>{if(r===U){if(`speechSynthesis`in window&&$t){try{window.speechSynthesis.cancel()}catch{}let e=new SpeechSynthesisUtterance(n);e.voice=$t,e.lang=`vi-VN`,e.rate=1,W=setTimeout(a,Math.min(o+1500,6e3)),e.onend=()=>{r===U&&(W&&clearTimeout(W),W=setTimeout(a,300))},e.onerror=a,window.speechSynthesis.speak(e)}else W=setTimeout(a,Math.min(o,3200))}})}var on=document.getElementById(`chatBubble`),sn=document.getElementById(`chatText`);function K(e,t=!0,n=null){let r=String(e).replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{1F1E6}-\u{1F1FF}\u{200D}\u{FE0F}]+$/gu,``).trim();sn&&(sn.textContent=r),on&&on.classList.add(`show`),t?an(r,n):n&&n()}function cn(){on&&on.classList.remove(`show`)}document.getElementById(`chatReplay`)?.addEventListener(`click`,()=>{sn&&an(sn.textContent)}),document.getElementById(`soundToggle`)?.addEventListener(`click`,function(){F.sound=!F.sound,this.textContent=F.sound?`🔊`:`🔇`,Ht(),F.sound?Y&&Zt(Y):(G(),Qt())});function q(e=80){let t=document.getElementById(`confetti`);if(!t)return;let n=[`#ff6b6b`,`#ffd166`,`#06d6a0`,`#118ab2`,`#c76bf0`,`#ff9f5a`,`#f472b6`,`#60a5fa`];for(let r=0;r<e;r++){let e=document.createElement(`div`);e.className=`cf`,e.style.left=Math.random()*100+`%`,e.style.background=n[Math.floor(Math.random()*n.length)],e.style.width=e.style.height=7+Math.random()*10+`px`,e.style.borderRadius=Math.random()>.5?`50%`:`3px`,e.style.animationDuration=1.5+Math.random()*1.5+`s`,e.style.animationDelay=Math.random()*.4+`s`,t.appendChild(e),setTimeout(()=>e.remove(),4e3)}}function J(e,{onBack:t,onNext:n,canBack:r=!0,canNext:i=!0,nextLabel:a=`Tiếp tục ➡`,backLabel:o=`⬅ Quay lại`}){let s=document.getElementById(e);s&&(s.innerHTML=`
    <button class="nav-subbtn nav-btn-back" id="${e}-back" ${r?``:`disabled`}>${o}</button>
    <button class="nav-subbtn nav-btn-next" id="${e}-next" ${i?``:`disabled`}>${a}</button>
  `,r&&t&&document.getElementById(`${e}-back`)?.addEventListener(`click`,()=>{G(),V(`click`),t()}),i&&n&&document.getElementById(`${e}-next`)?.addEventListener(`click`,()=>{G(),V(`click`),n()}))}var Y=null,ln={1:pe,2:Me,3:He,4:Ze,5:at,6:dt,7:gt};function un(e){document.querySelectorAll(`.screen`).forEach(e=>e.classList.remove(`active`));let t=document.getElementById(e);t&&t.classList.add(`active`),window.scrollTo({top:0,behavior:`smooth`})}function X(){G(),Y=null,cn(),un(`screen-home`),vn(),K(`Các dũng sĩ nhí muốn tiếp tục chinh phục thử thách nào tiếp theo?`),Zt(`home`)}function dn(e){G(),Y=e,I={gid:e,startedAt:Date.now(),correctCount:0,wrongAttempts:0},un(`screen-g`+e),ln[e]&&ln[e](),Zt(e)}function Z(e,t,n,r=[]){let i=document.getElementById(e);if(i){i.innerHTML=``;for(let e=1;e<=t;e++){let t=document.createElement(`div`);t.className=`pill`,t.textContent=e,r.indexOf(e)>=0&&(t.className+=` done`),e===n&&(t.className+=` now`),i.appendChild(t)}}}function Q(n,r,i){let a=I.gid===n&&I.startedAt?Math.max(1,Math.round((Date.now()-I.startedAt)/1e3)):15,o=e({correctCount:I.gid===n?I.correctCount:r,wrongAttempts:I.gid===n?I.wrongAttempts:0,baseStars:r,durationSec:a});F.scores[n]=Math.max(F.scores[n]||0,o.score),F.stars[n]=Math.max(F.stars[n]||0,o.stars),Ht(),Kt();let s=_n.find(e=>e.n===n)||{n,name:`Thử thách ${n}`,sub:``},c=t(F.scores,7),l=N?N.getProfile():{},u=N?N.getProfileLabel():`Dũng sĩ lớp 1`;L={studentName:l.studentName||`Dũng sĩ Toán lớp 1`,playMode:l.playMode||`individual`,location:l.location||`home`,members:l.members||[],className:l.className||`Lớp 1`,schoolName:l.schoolName||`Trường Tiểu học Lý Thường Kiệt`,activityName:s.name,score:o.score,maxScore:100,percent:o.score,stars:o.stars,durationSec:o.durationSec,rankLabel:o.rankLabel,note:o.advice};let d=document.getElementById(`resultBox`),f=``;for(let e=0;e<o.stars;e++)f+=`⭐`;d.innerHTML=`
    <div id="vqSyncBanner" class="cs-sync-banner local" style="margin-bottom:10px;text-align:left">
      <span>⏳ Đang lưu &amp; gửi điểm của <b>${u}</b> về bảng thống kê Giáo viên...</span>
    </div>

    <div class="big-stars">${f}</div>
    <h2>🎉 Hoàn thành ${s.name}!</h2>

    <div class="res-hero">
      <div class="res-ring">
        <strong>${o.score}</strong>
        <span>/ 100 điểm</span>
      </div>
      <div class="res-meta">
        <div class="res-rank">${o.rankLabel}</div>
        <div class="res-sub">🎒 ${u}</div>
        <div class="res-sub">📊 Tổng hành trình 7 thử thách: <b>${c.totalScore} / ${c.maxTotal} điểm</b> (${c.completedCount}/7 thử thách)</div>
      </div>
    </div>

    <div class="res-kpi-grid">
      <div class="res-kpi"><strong>${o.score} / 100</strong><span>Điểm số</span></div>
      <div class="res-kpi"><strong style="color:#16a34a">${o.accuracy}%</strong><span>Độ chính xác</span></div>
      <div class="res-kpi"><strong style="color:#d97706">${o.stars} ⭐</strong><span>Số sao nhận được</span></div>
      <div class="res-kpi"><strong style="color:#7c3aed">${N?N.formatDuration(o.durationSec):`${o.durationSec} giây`}</strong><span>Thời gian · Nhầm ${o.wrongAttempts}</span></div>
    </div>

    <div class="result-msg">${i}<br><span style="color:#0369a1;font-weight:700">🐢 Thần Kim Quy: ${o.advice}</span></div>
    <div class="action-row" style="flex-wrap:wrap;gap:10px">
      <button class="big-btn btn-green" id="resultHome">🏠 Về bản đồ</button>
      <button class="big-btn btn-orange" id="resultReplay">🔄 Chơi lại</button>
      <button class="big-btn btn-blue" id="resultCert" style="background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff">🖼️ Tải Phiếu Thành Tích</button>
      <button class="big-btn btn-purple" id="resultSummary">🏆 Bảng điểm 7 thử thách</button>
      ${n<7?`<button class="big-btn btn-purple" id="resultNext">▶ Thử thách tiếp (${n+1})</button>`:`<button class="big-btn btn-orange" id="resultOutro">👑 Khám phá Lời kết Hồ Gươm</button>`}
    </div>
  `,un(`screen-result`),q(120),V(`win`),K(`Chúc mừng dũng sĩ đạt ${o.score} trên 100 điểm ở ${s.name}! Thần Rùa Kim Quy rất tự hào về con!`),Qt(),document.getElementById(`resultHome`)?.addEventListener(`click`,X),document.getElementById(`resultReplay`)?.addEventListener(`click`,()=>dn(n)),document.getElementById(`resultCert`)?.addEventListener(`click`,()=>{N&&L&&N.downloadCertificatePng(L)}),document.getElementById(`resultSummary`)?.addEventListener(`click`,fn);let p=document.getElementById(`resultNext`);p&&p.addEventListener(`click`,()=>dn(n+1));let m=document.getElementById(`resultOutro`);m&&m.addEventListener(`click`,Cn),N&&N.submitResult({activityId:`g${n}`,activityName:s.name,score:o.score,maxScore:100,percent:o.score,stars:o.stars,correctCount:o.correctCount,totalCount:o.totalCount,wrongAttempts:o.wrongAttempts,durationSec:o.durationSec,rankLabel:o.rankLabel}).then(e=>{let t=document.getElementById(`vqSyncBanner`);t&&(t.outerHTML=N.renderSyncStatusHtml(e))}).catch(()=>{})}function fn(){let e=document.getElementById(`modalSummary`),n=document.getElementById(`summaryBody`);if(!e||!n)return;let r=t(F.scores,7),i=N?N.getProfileLabel():`Dũng sĩ lớp 1`;n.innerHTML=`
    <div class="res-hero" style="margin:0">
      <div class="res-ring">
        <strong>${r.totalScore}</strong>
        <span>/ ${r.maxTotal}đ</span>
      </div>
      <div class="res-meta">
        <div class="res-rank">${r.completedCount===7?`👑 CHINH PHỤC TRỌN VẸN VƯƠNG QUỐC TOÁN HỌC!`:`🌟 ĐÃ HOÀN THÀNH ${r.completedCount} / 7 THỬ THÁCH`}</div>
        <div class="res-sub">🎒 ${i} · ⭐ Tổng ${Wt()} sao · Đạt ${r.percent}% hành trình</div>
      </div>
    </div>

    <div class="sum-table-wrap">
      <table class="sum-table">
        <thead>
          <tr><th>Thử thách</th><th>Chủ đề kiến thức</th><th style="text-align:center">Sao</th><th style="text-align:right">Điểm cao nhất</th></tr>
        </thead>
        <tbody>
          ${_n.map(e=>{let t=F.scores[e.n]||0,n=F.stars[e.n]||0;return`
              <tr>
                <td><b>${e.ico} ${e.name}</b></td>
                <td>${e.sub}</td>
                <td style="text-align:center">${n>0?`⭐`.repeat(Math.min(n,5)):`—`}</td>
                <td style="text-align:right;font-weight:800;color:${t>=90?`#16a34a`:t>0?`#ea580c`:`#94a3b8`}">${t>0?`${t} / 100đ`:`Chưa làm`}</td>
              </tr>
            `}).join(``)}
          <tr style="background:#fefce8;font-weight:800">
            <td colspan="2">🏆 TỔNG ĐIỂM TOÀN HÀNH TRÌNH 7 THỬ THÁCH</td>
            <td style="text-align:center">⭐ ${Wt()}</td>
            <td style="text-align:right;color:#b45309">${r.totalScore} / ${r.maxTotal}đ</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,e.classList.add(`show`)}function pn(){document.getElementById(`modalSummary`)?.classList.remove(`show`)}var $={rounds:[],idx:0,correct:0,wrong:0,startedAt:0};async function mn(){if(!P)return;P.imagesReady&&await P.imagesReady;let e=P.parse(P.getText()),t=P.buildRounds(e.questions,{shuffleQ:!1,shuffleA:!1});if(!t.length){alert(`Chưa có câu hỏi nào trong ngân hàng đề Word!`);return}G(),Qt(),Y=null,$={rounds:t,idx:0,correct:0,wrong:0,startedAt:Date.now()},un(`screen-qbank`),hn(0)}function hn(e){if(e>=$.rounds.length){let e=Math.max(1,$.rounds.length),t=Math.round($.correct/e*100),n=Math.max(1,Math.round((Date.now()-$.startedAt)/1e3)),r=t>=90?5:t>=70?4:3,i=t>=90?`🏆 Xuất sắc Bộ Đề Ôn Tập Word!`:`🌟 Hoàn thành Bộ Đề Ôn Tập Word!`;L={studentName:(N?N.getProfile():{}).studentName||`Dũng sĩ Toán lớp 1`,activityName:`Bộ đề ôn tập Word (.docx) của Giáo viên`,score:t,maxScore:100,percent:t,stars:r,durationSec:n,rankLabel:i};let a=document.getElementById(`resultBox`);a.innerHTML=`
      <div id="vqSyncBanner" class="cs-sync-banner local" style="margin-bottom:10px;text-align:left"><span>⏳ Đang gửi điểm Đề Word về Giáo viên...</span></div>
      <div class="big-stars">${`⭐`.repeat(r)}</div>
      <h2>📝 Hoàn thành Bộ Đề Ôn Tập Word!</h2>
      <div class="res-hero">
        <div class="res-ring"><strong>${t}</strong><span>/ 100 điểm</span></div>
        <div class="res-meta">
          <div class="res-rank">${i}</div>
          <div class="res-sub">Đúng ${$.correct} / ${e} câu · ⏱ ${N?N.formatDuration(n):n+`s`}</div>
        </div>
      </div>
      <div class="action-row">
        <button class="big-btn btn-green" id="qbDoneHome">🏠 Về bản đồ</button>
        <button class="big-btn btn-orange" id="qbDoneReplay">🔄 Làm lại đề Word</button>
        <button class="big-btn btn-purple" id="qbDoneCert">🖼️ Tải Phiếu Thành Tích</button>
      </div>
    `,un(`screen-result`),q(90),V(`win`),document.getElementById(`qbDoneHome`)?.addEventListener(`click`,X),document.getElementById(`qbDoneReplay`)?.addEventListener(`click`,mn),document.getElementById(`qbDoneCert`)?.addEventListener(`click`,()=>{N&&L&&N.downloadCertificatePng(L)}),N&&N.submitResult({activityId:`qbank`,activityName:`Đề ôn tập Word (.docx) của Giáo viên`,score:t,maxScore:100,percent:t,stars:r,correctCount:$.correct,totalCount:e,wrongAttempts:$.wrong,durationSec:n,rankLabel:i}).then(e=>{let t=document.getElementById(`vqSyncBanner`);t&&(t.outerHTML=N.renderSyncStatusHtml(e))}).catch(()=>{});return}$.idx=e,Z(`qbankPills`,$.rounds.length,e+1,Array.from({length:e},(e,t)=>t+1));let t=$.rounds[e],n=document.getElementById(`qbankArea`);if(!n)return;let r=t.kind===`tf`?P.rich(t.q)+`<br><span style="background:#fef3c7;padding:2px 8px;border-radius:8px">${t.letter})</span> `+P.rich(t.stmt):P.rich(t.q);if(t.kind===`short`)n.innerHTML=`
      <div class="qbank-q"><b>${t.label||`Câu ${e+1}`}:</b> ${r}</div>
      <div style="padding:12px 16px;background:#f0fdf4;border:2px solid #86efac;border-radius:14px;font-weight:700;margin-bottom:14px">
        <div id="qbShortAns" style="display:none;margin-bottom:8px">✅ Đáp án: ${P.rich(t.answer||``)}</div>
        <button class="big-btn btn-orange" id="qbRevealShort">👁️ Xem đáp án</button>
        <button class="big-btn btn-green" id="qbShortOk" style="display:none;margin-left:8px">✅ Em làm đúng</button>
        <button class="big-btn btn-purple" id="qbShortNext" style="display:none;margin-left:8px">Câu tiếp ▶</button>
      </div>
    `,document.getElementById(`qbRevealShort`)?.addEventListener(`click`,e=>{e.target.style.display=`none`,document.getElementById(`qbShortAns`).style.display=`block`,document.getElementById(`qbShortOk`).style.display=`inline-block`,document.getElementById(`qbShortNext`).style.display=`inline-block`,P.renderMath(n)}),document.getElementById(`qbShortOk`)?.addEventListener(`click`,()=>{$.correct++,V(`correct`),hn(e+1)}),document.getElementById(`qbShortNext`)?.addEventListener(`click`,()=>{$.wrong++,hn(e+1)});else{let i=[`A`,`B`,`C`,`D`,`E`,`F`];n.innerHTML=`
      <div class="qbank-q"><b>${t.label||`Câu ${e+1}`}:</b> ${r}</div>
      <div class="qbank-opts">
        ${t.opts.map((e,t)=>`<button class="qbank-opt-btn" data-k="${t}"><span class="qbank-opt-key">${i[t]||t+1}</span><span>${P.rich(e)}</span></button>`).join(``)}
      </div>
      <div id="qbFb" style="display:none;margin-top:14px;padding:12px 16px;border-radius:14px;background:#eff6ff;border:2px solid #93c5fd">
        <div id="qbFbTitle" style="font-weight:800;font-size:1.05rem"></div>
        <div id="qbFbExp" style="margin:6px 0 10px"></div>
        <button class="big-btn btn-green" id="qbNextBtn">Câu tiếp theo ▶</button>
      </div>
    `,n.querySelectorAll(`.qbank-opt-btn`).forEach(r=>{r.addEventListener(`click`,()=>{let i=Number(r.dataset.k),a=i===t.ans;n.querySelectorAll(`.qbank-opt-btn`).forEach((e,n)=>{e.disabled=!0,n===t.ans?e.classList.add(`ok`):n===i&&!a&&e.classList.add(`bad`)}),a?($.correct++,V(`correct`),q(35)):($.wrong++,V(`wrong`));let o=document.getElementById(`qbFb`);o.style.display=`block`,document.getElementById(`qbFbTitle`).textContent=a?`🎉 Chính xác! Dũng sĩ giỏi lắm!`:`💡 Chưa đúng rồi, xem giải thích nhé!`,document.getElementById(`qbFbExp`).innerHTML=P.rich(t.exp||`Cùng sang câu tiếp theo nào!`),document.getElementById(`qbNextBtn`).onclick=()=>hn(e+1),P.renderMath(o)})})}P.renderMath(n)}function gn(e=`stats`){N&&N.openTeacherDashboard({defaultTab:e,extraTab:{label:`📝 Đề Word (.docx) Mở Rộng`,html:`
        <div class="cs-card green">
          <strong style="font-size:15px">📚 Tải đề bài tập Word (.docx) / Excel chuẩn docx-katex-edu-game</strong>
          <p style="font-size:13.5px;color:#334155">Thầy/cô có thể nhập trực tiếp file Word (<code>.docx</code> hỗ trợ MathType, Equation, hình ảnh, gạch chân/tô đỏ đáp án) để mở rộng bài luyện tập ngoài 7 thử thách chính. Điểm hoàn thành sẽ tự động gửi vào bảng thống kê!</p>
          <div class="cs-row">
            <button class="cs-btn success" id="vqOpenQbankEditor">📝 Soạn / Nhập File Word (.docx)</button>
            <button class="cs-btn primary" id="vqPlayQbankBtn">▶ Chơi Bộ Đề Word Đã Nhập</button>
          </div>
        </div>
      `,onMount(e){e.querySelector(`#vqOpenQbankEditor`)?.addEventListener(`click`,()=>{!P||!P.openEditor||(N.closeTeacherDashboard(),P.openEditor({title:`📝 Soạn & Nhập File Word (.docx) — Vương Quốc Toán Học Lớp 1`,settingsHtml:`<div style="font-size:13px;color:#334155">Sau khi lưu đề, bấm <b>▶ Chơi Bộ Đề Word Đã Nhập</b> trong mục Giáo viên để học sinh làm bài và ghi điểm vào thống kê.</div>`,fill(){},read(){return{}},reset(){},onSave(){},onClose(){}}))}),e.querySelector(`#vqPlayQbankBtn`)?.addEventListener(`click`,()=>{N.closeTeacherDashboard(),mn()})}}})}var _n=[{n:1,ico:`🌲`,name:`1. Khu vườn hình học`,sub:`Hình tròn, vuông, tam giác, chữ nhật`,c:`gc-1`},{n:2,ico:`🧊`,name:`2. Phép màu hình khối`,sub:`Khối lập phương & hộp chữ nhật 3D`,c:`gc-2`},{n:3,ico:`🤖`,name:`3. Robot dẫn đường`,sub:`Trên, dưới, trái, phải, giữa`,c:`gc-3`},{n:4,ico:`📏`,name:`4. Trạm đo lường kì diệu`,sub:`Đo độ dài bằng xăng-ti-mét (cm)`,c:`gc-4`},{n:5,ico:`🕐`,name:`5. Cuộc dạo chơi đồng hồ`,sub:`Xem giờ & các ngày trong tuần`,c:`gc-5`},{n:6,ico:`🧩`,name:`6. Ghép mảnh phép màu`,sub:`Sáng tạo ghép hình trên giấy trắng`,c:`gc-7`},{n:7,ico:`🏆`,name:`7. Chinh phục đỉnh cao`,sub:`Xếp tháp gạch 5 tầng & đếm lâu đài`,c:`gc-8`}];function vn(){let e=document.getElementById(`gameGrid`);e&&(e.innerHTML=``,_n.forEach(t=>{let n=document.createElement(`div`);n.className=`game-card `+t.c;let r=F.scores[t.n]||0,i=``;if(Gt(t.n)){let e=Math.min(F.stars[t.n]||3,5);for(let t=0;t<e;t++)i+=`⭐`}else i=`✨ Bắt đầu!`;let a=r>=95?`perfect`:r>0?`done`:``,o=r>0?`🏆 ${r} / 100đ`:`🎯 Thang 100 điểm`;n.innerHTML=`
      <div class="card-emoji">${t.ico}</div>
      <div class="card-name">${t.name}</div>
      <div class="card-desc">${t.sub}</div>
      <div class="card-stars">${i}</div>
      <div class="card-score-badge ${a}">${o}</div>
    `,n.addEventListener(`click`,()=>{V(`click`),N&&!N.getProfile().configured?N.openProfileModal({onConfirm:()=>{R(),dn(t.n)}}):dn(t.n)}),e.appendChild(n)}))}var yn=document.getElementById(`modalIntro`),bn=document.getElementById(`modalOutro`);function xn(){yn&&yn.classList.add(`show`),tn(`/audio/intro.mp3`)}function Sn(){yn&&yn.classList.remove(`show`),G()}function Cn(){bn&&bn.classList.add(`show`),q(100),tn(`/audio/outro.mp3`)}function wn(){bn&&bn.classList.remove(`show`),G()}document.getElementById(`btnOpenIntro`)?.addEventListener(`click`,xn),document.getElementById(`heroIntroBtn`)?.addEventListener(`click`,xn),document.getElementById(`closeIntroBtn`)?.addEventListener(`click`,Sn),document.getElementById(`playIntroAudioBtn`)?.addEventListener(`click`,()=>tn(`/audio/intro.mp3`)),document.getElementById(`startJourneyBtn`)?.addEventListener(`click`,()=>{Sn(),K(`Hành trình đã bắt đầu! Con hãy chọn một trong 7 thử thách kì diệu nhé!`)}),document.getElementById(`btnOpenOutro`)?.addEventListener(`click`,Cn),document.getElementById(`closeOutroBtn`)?.addEventListener(`click`,wn),document.getElementById(`playOutroAudioBtn`)?.addEventListener(`click`,()=>tn(`/audio/outro.mp3`)),document.getElementById(`outroHomeBtn`)?.addEventListener(`click`,()=>{wn(),X()}),document.getElementById(`brandHome`)?.addEventListener(`click`,X);for(let e=1;e<=7;e++){document.getElementById(`backBtn`+e)?.addEventListener(`click`,X);let t=document.getElementById(`guideBtn`+e);t&&t.addEventListener(`click`,()=>{V(`click`),tn(`/audio/guide-g${e}.mp3`)})}document.getElementById(`backBtnResult`)?.addEventListener(`click`,X),document.getElementById(`backBtnQbank`)?.addEventListener(`click`,X),document.getElementById(`btnProfileHeader`)?.addEventListener(`click`,()=>{V(`click`),N&&N.openProfileModal({onConfirm:R})}),document.getElementById(`btnHomeProfile`)?.addEventListener(`click`,()=>{V(`click`),N&&N.openProfileModal({onConfirm:R})}),document.getElementById(`btnOpenSummary`)?.addEventListener(`click`,()=>{V(`click`),fn()}),document.getElementById(`btnHomeSummary`)?.addEventListener(`click`,()=>{V(`click`),fn()}),document.getElementById(`closeSummaryBtn`)?.addEventListener(`click`,pn),document.getElementById(`summaryCloseAction`)?.addEventListener(`click`,pn),document.getElementById(`summaryCertBtn`)?.addEventListener(`click`,()=>{if(!N)return;let e=t(F.scores,7),n=N.getProfile();N.downloadCertificatePng({studentName:n.studentName||`Dũng sĩ Toán lớp 1`,activityName:`Tổng kết ${e.completedCount}/7 Thử thách Vương Quốc Toán Học`,score:e.totalScore,maxScore:e.maxTotal,percent:e.percent,stars:Wt(),rankLabel:e.completedCount===7?`👑 DŨNG SĨ TOÀN NĂNG VƯƠNG QUỐC TOÁN HỌC`:`🌟 ĐÃ CHINH PHỤC ${e.completedCount}/7 THỬ THÁCH`,note:`Thần Rùa Kim Quy và Cô giáo chúc mừng hành trình tuyệt vời của con!`})}),document.getElementById(`summaryResetBtn`)?.addEventListener(`click`,()=>{confirm(`Xóa toàn bộ điểm đã lưu trên máy này để bắt đầu hành trình mới?`)&&(F.stars={1:0,2:0,3:0,4:0,5:0,6:0,7:0},F.scores={1:0,2:0,3:0,4:0,5:0,6:0,7:0},Ht(),Kt(),vn(),fn())}),document.getElementById(`btnOpenTeacher`)?.addEventListener(`click`,()=>{V(`click`),gn(`stats`)}),document.getElementById(`btnHomeTeacher`)?.addEventListener(`click`,()=>{V(`click`),gn(`stats`)}),document.getElementById(`noteToggle`)?.addEventListener(`click`,()=>{document.getElementById(`notePanel`)?.classList.toggle(`show`)});function Tn(){let e=document.getElementById(`particles`);if(!e)return;let t=[`#ffd166`,`#a855f7`,`#60a5fa`,`#4ade80`,`#f472b6`,`#fb923c`];for(let n=0;n<20;n++){let n=document.createElement(`div`);n.className=`particle`,n.style.left=Math.random()*100+`%`,n.style.width=n.style.height=4+Math.random()*8+`px`,n.style.background=t[Math.floor(Math.random()*t.length)],n.style.animationDuration=15+Math.random()*25+`s`,n.style.animationDelay=Math.random()*20+`s`,e.appendChild(n)}}P&&P.setDefaultText&&P.setDefaultText(Bt),Ut(),vn(),Kt(),Tn(),N&&N.init({appId:`toanhocvuilop1`,appName:`Sự kì diệu của Vương quốc Toán học – Lớp 1`,schoolDefault:`Trường Tiểu học Lý Thường Kiệt`,activities:_n.map(e=>({id:`g${e.n}`,short:`TT${e.n}`,name:e.name,maxScore:100})).concat([{id:`qbank`,short:`Word`,name:`Đề ôn tập Word (.docx)`,maxScore:100}]),logoSelector:`#brandHome`,onOpenTeacher:()=>gn(`stats`),onProfileChange:R}).then(()=>R()).catch(()=>R()),setTimeout(()=>{F.sound&&K(`Chào các dũng sĩ nhí! Thần Rùa Kim Quy đã sẵn sàng cùng con khám phá Vương quốc Toán học!`)},800);