// bagian untuk nama pengirim dan penerima
const SENDER='Wan',RECIPIENT='Lynelle';

// bagian untuk fungsi bantuan
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#sn').textContent=SENDER;$$('.sn').forEach(e=>e.textContent=SENDER);

// bagian untuk hati melayang, kilau, dan ledakan hati
for(let i=0;i<34;i++){const h=document.createElement('i');h.textContent='♥';h.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;font-size:${5+Math.random()*6}px;animation-delay:${-Math.random()*6}s;animation-duration:${5+Math.random()*7}s`;$('#hearts').appendChild(h)}
function burst(x,y,n){for(let i=0;i<n;i++){const h=document.createElement('i');h.className='bp';h.textContent=['♥','♥','✦','♡'][i%4];h.style.cssText=`left:${x}px;top:${y}px;font-size:${10+Math.random()*16}px;opacity:1`;document.body.appendChild(h);const a=Math.random()*6.28,d=60+Math.random()*150;requestAnimationFrame(()=>{h.style.transform=`translate(${Math.cos(a)*d}px,${Math.sin(a)*d-60}px) rotate(${Math.random()*80-40}deg)`;h.style.opacity=0});setTimeout(()=>h.remove(),1300)}}
for(let i=0;i<14;i++){const h=document.createElement('i');h.className='rise';h.textContent='♥';h.style.cssText=`left:${Math.random()*100}%;font-size:${12+Math.random()*22}px;animation-duration:${14+Math.random()*14}s;animation-delay:${-Math.random()*20}s`;$('#hearts').appendChild(h)}
for(let i=0;i<18;i++){const h=document.createElement('i');h.className='sp';h.textContent='✦';h.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;font-size:${8+Math.random()*10}px;animation-delay:${-Math.random()*3}s;animation-duration:${2+Math.random()*3}s`;$('#hearts').appendChild(h)}

// bagian untuk hati yang mengikuti kursor dan efek miring jendela
{let last=0;addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5,s=document.documentElement.style;s.setProperty('--rx',(-y*7)+'deg');s.setProperty('--ry',(x*9)+'deg');const n=performance.now();if(n-last<80)return;last=n;const h=document.createElement('i');h.className='tr';h.textContent='♥';h.style.cssText=`left:${e.clientX+6}px;top:${e.clientY+6}px;font-size:${8+Math.random()*7}px`;document.body.appendChild(h);setTimeout(()=>h.remove(),900)})}

// bagian untuk tombol tutup jendela
{let tt;document.addEventListener('click',e=>{const u=e.target.closest('.tb u');if(!u)return;const w=u.closest('.win'),t=$('#toast');w.classList.remove('shake');void w.offsetWidth;w.classList.add('shake');t.textContent='Ga boleh keluar wleeek 😜';t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{t.classList.remove('on');w.classList.remove('shake')},1800);burst(e.clientX,e.clientY,8)})}

// bagian untuk kotak saran ke WhatsApp (isi nomor WhatsApp di sini)
const MY_WHATSAPP_NUMBER='6282310846962';
{const fb=$('#fb'),a=$('#fbs'),n=$('#fbn'),t=$('#fbt');const upd=()=>{const m=`Halo ${SENDER}! Pendapat untuk websitemu ♥\n\n${t.value.trim()}${n.value.trim()?'\n\n— '+n.value.trim():''}`;a.href=`https://wa.me/${MY_WHATSAPP_NUMBER}?text=`+encodeURIComponent(m)};upd();n.oninput=t.oninput=upd;
$('#avb').onclick=()=>fb.classList.toggle('on');$('#fbx').onclick=()=>fb.classList.remove('on');
a.onclick=e=>{if(!t.value.trim()){e.preventDefault();t.focus();t.style.borderColor='var(--heart)'}}}

// bagian untuk tombol tema terang dan gelap
{const R=document.documentElement,tg=$('#tg');const cur=()=>R.dataset.mode==='dark'?'dark':'light';
const show=()=>{tg.textContent=cur()==='dark'?'☀️':'🌙'};
R.dataset.mode='light';try{localStorage.removeItem('theme')}catch(e){}
show();tg.onclick=()=>{const n=cur()==='dark'?'light':'dark';R.dataset.mode=n;show();burst(innerWidth-35,45,10)}}

// bagian untuk lagu (isi lagunya di sini)
const SONG_SRC='About_You.mp3';
{const a=$('#bgm'),b=$('#mu'),KEY='lagu-posisi';a.loop=true;a.volume=0;let want=true,unlocked=false;const VOL=.35;let ft;
const fade=()=>{clearInterval(ft);let v=a.volume;ft=setInterval(()=>{v=Math.min(VOL,v+VOL/25);a.volume=v;if(v>=VOL)clearInterval(ft)},100)};
const icon=()=>{b.textContent=want?'🎵':'🔇'};
const save=()=>{try{if(a.currentTime>0)localStorage.setItem(KEY,String(a.currentTime))}catch(e){}};
const restore=()=>{try{const t=parseFloat(localStorage.getItem(KEY));if(t>0&&isFinite(t)&&(!a.duration||t<a.duration))a.currentTime=t}catch(e){}};
const unlock=()=>{if(!SONG_SRC||!want)return;a.muted=false;if(a.paused){a.volume=0;a.play().then(()=>{unlocked=true;fade()}).catch(()=>{})}else if(!unlocked){unlocked=true;a.volume=0;fade()}};
const boot=()=>{a.muted=false;a.volume=0;a.play().then(()=>{unlocked=true;fade()}).catch(()=>{a.muted=true;a.play().catch(()=>{})})};
if(SONG_SRC){a.src=SONG_SRC;a.addEventListener('loadedmetadata',restore,{once:true});boot()}
const start=e=>{if(e.target.closest&&e.target.closest('#mu'))return;unlock()};
['pointerdown','pointerup','click','touchstart','touchend','keydown'].forEach(ev=>addEventListener(ev,start,{passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();a.pause()}else if(want&&SONG_SRC){unlock()}});
b.onclick=()=>{if(!SONG_SRC){const t=$('#toast');t.textContent='Lagunya belum dipasang 🎶';t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1800);return}
if(want&&!unlocked){unlock();icon();return}
if(want){want=false;a.pause();save()}else{want=true;unlock()}icon()};
setInterval(save,1000);addEventListener('pagehide',()=>{save();a.pause()});icon()}

// bagian untuk kucing pixel dan ekspresinya
const M=[".KK..........KK.",".KKK........KKK.",".KKKK......KKKK.",".KKKKKKKKKKKKKK.","KKKKKKKKKKKKKKKK","KKWWWKKKKKKWWWKK","KKWWWKKKKKKWWWKK","KKKKKKKKKKKKKKKK","KKKKRRRKKRRRKKKK","KKKKRRRRRRRRKKKK","KKKKKRRRRRRKKKKK",".KKKKKRRRRKKKKK.","..KKKKKRRKKKKK..","...KKKKKKKKKK..."];
const C={K:'#2b1f24',W:'#fff',R:'#e0343c',T:'#6ec6ff',P:'#ff9bb0'};
let pux=0,puy=0;
const draw=m=>{const n=m===M;
 const body=m.map((r,y)=>[...r].map((c,x)=>C[c]?`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${C[c]}"/>`:'').join('')).join('');
 if(!n)return body;
 const t=`style="transform:translate(${pux}px,${puy}px)"`;
 return body
  +'<defs><clipPath id="eyc"><rect x="2" y="5" width="3" height="2"/><rect x="11" y="5" width="3" height="2"/></clipPath></defs>'
  +`<g clip-path="url(#eyc)" shape-rendering="geometricPrecision"><rect class="pp" x="2.85" y="5.3" width="1.3" height="1.4" fill="${C.K}" ${t}/><rect class="pp" x="11.85" y="5.3" width="1.3" height="1.4" fill="${C.K}" ${t}/></g>`};
const H=M.slice();H[5]="KKKWKKKKKKKKWKKK";H[6]="KKWKWKKKKKKWKWKK";H[7]="KPPKKKKKKKKKKPPK";
$('#cat').innerHTML=draw(M);$('.cat2').innerHTML=draw(H);
let happy=0;const B=M.slice();B[5]="KKKKKKKKKKKKKKKK";B[6]="KKWWWKKKKKKWWWKK";
setInterval(()=>{if(happy||!$('#s1').classList.contains('on'))return;$('#cat').innerHTML=draw(B);setTimeout(()=>{if(!happy)$('#cat').innerHTML=draw(M)},150)},3200);

// bagian untuk pupil kucing mengikuti kursor atau sentuhan jari
{const cat=$('#cat');
 const look=e=>{if(happy||!$('#s1').classList.contains('on'))return;
  const r=cat.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  const ox=Math.max(-1,Math.min(1,(e.clientX-cx)/(r.width*.7))),oy=Math.max(-1,Math.min(1,(e.clientY-cy)/(r.height*.7)));
  pux=ox*.8;puy=oy*.45;
  cat.querySelectorAll('.pp').forEach(p=>p.style.transform=`translate(${pux}px,${puy}px)`)};
 addEventListener('pointermove',look);addEventListener('pointerdown',look);
 addEventListener('touchstart',e=>{if(e.touches[0])look(e.touches[0])},{passive:true});
 addEventListener('touchmove',e=>{if(e.touches[0])look(e.touches[0])},{passive:true})}
 

// bagian untuk perpindahan layar dan indikator langkah
const go=n=>{$$('.step').forEach(s=>s.classList.remove('on'));$('#s'+n).classList.add('on')};
$$('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
[3,4,5,6].forEach(n=>{const p=document.createElement('div');p.className='prog';p.innerHTML=[3,4,5,6].map(m=>`<b class="${m===n?'on':''}"></b>`).join('');$('#s'+n+' .in').prepend(p)});

// bagian untuk layar awal: busur dan panah
const intro=$('#intro'),arr=$('#arr');let y0=null,pull=0,shot=false,ang=0;
const setPull=p=>{arr.style.transform=`translateY(${p}px)`;$('#str').setAttribute('d',`M8 22L75 ${22+p} L142 22`)};
const MIN_PULL=8;let pullT;
intro.addEventListener('pointerdown',e=>{if(shot)return;y0=e.clientY;pull=0;setPull(0);arr.style.transition='none'});
addEventListener('pointermove',e=>{if(shot||!$('#s0').classList.contains('on'))return;const o=$('#bo').getBoundingClientRect(),cx=o.left,cy=o.top;ang=Math.max(-70,Math.min(70,Math.atan2(e.clientX-cx,cy-e.clientY)*180/Math.PI));$('#bow').style.transform=`rotate(${ang}deg)`;if(y0!==null){pull=Math.max(0,Math.min(70,e.clientY-y0));setPull(pull)}});
addEventListener('pointerup',()=>{if(y0===null||shot)return;y0=null;
if(pull<MIN_PULL){const t=$('#toast');t.textContent='Ditarik dulu ya panahnya';t.classList.add('on');clearTimeout(pullT);pullT=setTimeout(()=>t.classList.remove('on'),1600);arr.style.transition='transform .25s ease-out';setPull(0);pull=0;return}
shot=true;
const z=parseFloat(getComputedStyle($('#intro')).zoom)||1,o=$('#bo').getBoundingClientRect(),ox=o.left,oy=o.top,rad=ang*Math.PI/180,dx=Math.sin(rad),dy=-Math.cos(rad),e=$('#env').getBoundingClientRect(),m=14;
let t0=-1e9,t1=1e9;const sl=(p,d,lo,hi)=>{if(Math.abs(d)<1e-6){if(p<lo||p>hi){t0=1;t1=0}return}let a=(lo-p)/d,b=(hi-p)/d;if(a>b)[a,b]=[b,a];t0=Math.max(t0,a);t1=Math.min(t1,b)};
sl(ox,dx,e.left-m,e.right+m);sl(oy,dy,e.top-m,e.bottom+m);
const hit=t0<=t1&&t1>0,tip=72.5*z,at=Math.max(t0,0),dist=hit?Math.max(0,at-tip):Math.hypot(innerWidth,innerHeight);
$('#str').setAttribute('d','M8 22L142 22');arr.style.transition='transform .5s ease-in,opacity .5s ease-in';arr.style.transform=`translateY(${-dist/z}px)`;
if(hit){setTimeout(()=>{arr.style.opacity=0;$('#env').classList.add('open');burst(ox+dx*at,oy+dy*at,28)},450);setTimeout(()=>go(1),5000)}
else{arr.style.opacity=0;setTimeout(()=>{arr.style.transition='none';arr.style.transform='';arr.style.opacity='';setPull(0);void arr.offsetWidth;arr.style.transition='';shot=false;const t=$('#toast');t.textContent='Meleset! Coba lagi ya \u2665';t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1600)},900)}});

// bagian untuk tombol NO dan reaksi kucing
let hits=0,lastD=0,nsc=1;const no=$('#no'),say=$('#say'),catEl=$('#cat'),SAD=M.slice();
SAD[5]="KKKKKKKKKKKKKKKK";SAD[6]="KKWWWKKKKKKWWWKK";SAD[7]="KKWTWKKKKKKWTWKK";SAD[8]="KKKTRRRKKRRRTKKK";
const talk=t=>{say.textContent=t;say.classList.add('on')};
const MSG=['Eh, kok mau pencet NO? 🥺','Yakin nih? Coba pikir lagi…','Kucingnya jadi sedih lho 😿','NO nya kabur duluan, wleeek 😜','Udah deh, pilih YES aja ya ♥'];
let sadT;const sad=()=>{if(happy)return;catEl.innerHTML=draw(SAD);catEl.classList.remove('shake2');void catEl.getBoundingClientRect();catEl.classList.add('shake2');setTimeout(()=>catEl.classList.remove('shake2'),600);talk(MSG[Math.min(hits-1,MSG.length-1)]);clearTimeout(sadT);sadT=setTimeout(()=>{if(!happy)catEl.innerHTML=draw(M)},1500)};
const dodge=()=>{const nw=performance.now();if(nw-lastD<450)return;lastD=nw;hits++;sad();
 if(hits>5){no.style.display='none';$('#yes').style.transform='scale(1.2)';talk('Tuh kan, NO nya pergi. Tinggal YES ♥');return}
 const wn=no.closest('.win'),win=wn.getBoundingClientRect(),tb=wn.querySelector('.tb').getBoundingClientRect(),yb=$('#yes').getBoundingClientRect(),nb=no.getBoundingClientRect();
 const sc=Math.max(.5,1-hits*.1),z=nb.width/(no.offsetWidth*nsc)||1;
 const w=no.offsetWidth*z*sc,h=no.offsetHeight*z*sc,m=12*z;
 const minX=win.left+m,maxX=Math.max(minX,win.right-m-w),minY=tb.bottom+m,maxY=Math.max(minY,win.bottom-m-h);
 let tx=nb.left,ty=nb.top;
 for(let i=0;i<40;i++){
  tx=minX+Math.random()*(maxX-minX);ty=minY+Math.random()*(maxY-minY);
  const jauh=Math.hypot(tx-nb.left,ty-nb.top)>90*z;
  const bebasYes=tx>yb.right+8*z||tx+w<yb.left-8*z||ty>yb.bottom+8*z||ty+h<yb.top-8*z;
  if(jauh&&bebasYes)break}
 const cl=parseFloat(no.style.left)||0,ct=parseFloat(no.style.top)||0;
 no.style.left=(cl+(tx-nb.left)/z+no.offsetWidth*(sc-nsc)/2)+'px';
 no.style.top=(ct+(ty-nb.top)/z+no.offsetHeight*(sc-nsc)/2)+'px';
 no.style.transform=`scale(${sc})`;nsc=sc};
no.onclick=dodge;

// bagian untuk tombol YES dan reaksi senang
$('#yes').onclick=e=>{if(happy)return;happy=1;no.style.display='none';catEl.innerHTML=draw(H);catEl.classList.remove('shake2');catEl.classList.add('jump');talk('Yeay! Makasih ya, aku seneng banget 🥰');burst(e.clientX,e.clientY,34);setTimeout(()=>burst(innerWidth/2,innerHeight/2.4,30),500);setTimeout(()=>go(2),1500)};

// bagian untuk tanggal dan jam
const d0=new Date();d0.setDate(d0.getDate()+3);
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const dt=$('#dt');dt.value=iso(d0);dt.min=iso(new Date());
const fmt=v=>new Date(v+'T00:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const upd=()=>{$('#dtx').textContent=fmt(dt.value)};upd();dt.onchange=upd;
$$('#per .chip').forEach(c=>c.onclick=()=>{$$('#per .chip').forEach(x=>x.classList.remove('sel'));c.classList.add('sel');$('#tm').value=c.dataset.t;$('#tmx').textContent=c.dataset.t});
$('#tm').onchange=e=>{$('#tmx').textContent=e.target.value;$$('#per .chip').forEach(x=>x.classList.toggle('sel',x.dataset.t===e.target.value))};

// bagian untuk pilihan aktivitas
[['🍽️','Makan Malam'],['🎬','Nonton Film'],['🚗','Jalan-Jalan'],['🎮','Main Game'],['🛍️','Belanja'],['☕','Ngopi Bareng'],['🎨','Melukis'],['🎵','Konser']].forEach(([e,t],k)=>{
 const b=document.createElement('button');b.className='act';b.style.setProperty('--k',k);b.dataset.t=t;b.innerHTML=`<em>${e}</em>${t}`;b.onclick=()=>b.classList.toggle('sel');$('#acts').appendChild(b)});
 {let tt;
 const ai=$('#ai'),ok=$('#okAct');
 const warn=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)};
 const clearErr=()=>{ai.style.borderColor='';$('#acts').style.outline=''};
 ai.addEventListener('input',clearErr);
 $('#acts').addEventListener('click',clearErr);
 ok.onclick=e=>{
  const picked=$$('.act.sel').length>0,typed=ai.value.trim().length>0;
  if(!picked&&!typed){
   warn('Pilih minimal 1 aktivitas atau tulis idemu dulu ya ♥');
   ai.style.borderColor='var(--heart)';
   const w=ok.closest('.win');w.classList.remove('shake');void w.offsetWidth;w.classList.add('shake');setTimeout(()=>w.classList.remove('shake'),600);
   return;
  }
  go(5);
 };
}

// bagian untuk pilihan dress code
let dress='Bebas';
['Casual','Semi-Formal','Couple Outfit','Formal','Bebas'].forEach(t=>{const b=document.createElement('button');b.className='chip'+(t===dress?' sel':'');b.textContent=t;
 b.onclick=()=>{dress=t;$$('#dr .chip').forEach(x=>x.classList.toggle('sel',x===b))};$('#dr').appendChild(b)});

// bagian untuk pembuatan tiket
let data={};
$('#mk').onclick=()=>{
 const acts=$$('.act.sel').map(b=>b.dataset.t);if($('#ai').value.trim())acts.push($('#ai').value.trim());
 const per=($('#per .sel')||{}).textContent||'';
 data={Untuk:SENDER,Kapan:`${fmt(dt.value).replace(/^(\w+) (\d+)/,'$1, $2')} · ${per} · ${$('#tm').value}`,Acara:acts.join(', ')||'Rahasia ♥',Dress:$('#di').value.trim()||dress,Pesan:$('#mi').value.trim()||'♥'};
 const ic=['👤','📅','🟡','👗','💬'],lb=['UNTUK','KAPAN','ACARA','DRESS CODE','PESAN'];
 $('#rows').innerHTML=Object.values(data).map((v,i)=>`<div class="r" style="--i:${i}"><i>${ic[i]}</i><div><small>${lb[i]}</small><span></span></div></div>`).join('');
 $$('#rows span').forEach((s,i)=>s.textContent=Object.values(data)[i]);
 const txt=`Tiket kencan ♥\nUntuk: ${data.Untuk}\nKapan: ${data.Kapan}\nAcara: ${data.Acara}\nDress code: ${data.Dress}\nPesan: ${data.Pesan}\n\nWould you like to go out with me?`;
 $('#wa').href=`https://wa.me/${MY_WHATSAPP_NUMBER}?text=`+encodeURIComponent(txt);go(7);burst(innerWidth/2,innerHeight/3,44)};

// bagian untuk simpan tiket jadi gambar
$('#sv').onclick=async()=>{
 try{await document.fonts.ready}catch(e){}
 const c=document.createElement('canvas');c.width=640;c.height=820;const x=c.getContext('2d');
 x.fillStyle='#e9a7b0';x.fillRect(0,0,640,820);
 x.fillStyle='#fbf8f4';x.beginPath();x.roundRect(24,24,592,772,36);x.fill();
 // bingkai emas ganda
 const g=x.createLinearGradient(24,24,616,796);['#f6e2a2','#c99a4b','#f9e9b0','#b8863b','#f3d98b'].forEach((s,i,a)=>g.addColorStop(i/(a.length-1),s));
 x.strokeStyle=g;x.lineWidth=6;x.beginPath();x.roundRect(27,27,586,766,34);x.stroke();
 x.lineWidth=1.5;x.globalAlpha=.7;x.beginPath();x.roundRect(42,42,556,736,24);x.stroke();x.globalAlpha=1;
 // lope kecil di latar
 x.fillStyle='rgba(217,98,106,.16)';x.font='26px serif';[[470,300],[560,360],[500,470],[575,560],[455,640],[90,780]].forEach(([a,b])=>x.fillText('♥',a,b));
 // buket bunga
 try{const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString($('.bq')));await im.decode();x.drawImage(im,450,52,140,131)}catch(e){}
 x.fillStyle='#a79aa0';x.font='16px Quicksand,system-ui,sans-serif';x.fillText('ADMIT TWO',64,84);
 x.fillStyle='#4a3a40';x.font='700 64px Caveat,cursive';x.fillText('Tiket kencan',64,160);
 x.fillStyle='#b8863b';x.font='700 13px Quicksand,system-ui,sans-serif';x.fillText('SPECIAL INVITATION',66,188);
 // garis emas dengan lope
 const ln=x.createLinearGradient(64,0,576,0);ln.addColorStop(0,'rgba(201,154,75,0)');ln.addColorStop(.5,'#c99a4b');ln.addColorStop(1,'rgba(201,154,75,0)');
 x.fillStyle=ln;x.fillRect(64,206,512,2);x.fillStyle='#fbf8f4';x.fillRect(300,198,40,18);x.fillStyle='#d9424a';x.font='18px serif';x.textAlign='center';x.fillText('♥',320,214);x.textAlign='left';
 const lb=['UNTUK','KAPAN','ACARA','DRESS CODE','PESAN'],ic=['👤','📅','🟡','👗','💬'];let y=250;
 Object.values(data).forEach((v,i)=>{x.fillStyle='#4a3a40';x.font='20px serif';x.fillText(ic[i],64,y+22);
  x.fillStyle='#a79aa0';x.font='14px Quicksand,system-ui,sans-serif';x.fillText(lb[i],104,y);
  x.fillStyle='#4a3a40';x.font='600 34px Caveat,cursive';
  const w=v.split(' ');let l='',yy=y+34;w.forEach(t=>{if(x.measureText(l+t).width>480){x.fillText(l,104,yy);l='';yy+=34}l+=t+' '});x.fillText(l,104,yy);y=yy+54});
 x.fillStyle='#a79aa0';x.font='italic 600 32px Caveat,cursive';x.fillText('Would you like to go out with me?',64,764);
 // segel lope
 const sg=x.createRadialGradient(540,722,3,546,730,38);sg.addColorStop(0,'#f0626f');sg.addColorStop(.6,'#c22d44');sg.addColorStop(1,'#8f1d33');
 x.fillStyle=sg;x.beginPath();x.arc(552,728,32,0,Math.PI*2);x.fill();
 x.setLineDash([5,4]);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2;x.beginPath();x.arc(552,728,25,0,Math.PI*2);x.stroke();x.setLineDash([]);
 x.fillStyle='#ffe9ec';x.font='30px serif';x.textAlign='center';x.fillText('♥',552,739);x.textAlign='left';
 const u=c.toDataURL('image/png');$('#mimg').src=u;$('#dl').href=u;$('#modal').classList.add('on')};
 
// bagian untuk tutup gambar tiket
$('#mc').onclick=()=>$('#modal').classList.remove('on');

