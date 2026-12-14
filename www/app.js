// ===== KONFIGURASI =====
const GOOGLE_CLIENT_ID=''; // isi Client ID dari Google Cloud Console agar login Google aktif
const $=id=>document.getElementById(id);
const toast=m=>{const t=$('toast');t.textContent=m;t.className='on';setTimeout(()=>t.className='',2800)};
const store={get(){try{return JSON.parse(localStorage.getItem('rv8_user'))}catch(e){return null}},set(u){try{localStorage.setItem('rv8_user',JSON.stringify(u))}catch(e){}},del(){try{localStorage.removeItem('rv8_user')}catch(e){}}};
function go(id){document.querySelectorAll('.scr').forEach(s=>s.classList.remove('on'));$(id).classList.add('on');scrollTo(0,0);if(id=='mc')mcInit();if(id=='ai'&&!$('al').children.length)fa('Semua')}
function enter(u){store.set(u);$('hi').textContent='Halo, '+u.name;$('av').innerHTML=u.pic?`<img src="${u.pic}">`:u.name[0].toUpperCase();go('home')}
function loginLocal(){const n=$('nm').value.trim(),e=$('em').value.trim();if(!n)return toast('Isi nama dulu');if(e&&!/^\S+@\S+\.\S+$/.test(e))return toast('Email tidak valid');enter({name:n,email:e,mode:'akun'})}
function guest(){enter({name:'Tamu',mode:'tamu'})}
function logout(){store.del();go('login')}
function loginGoogle(){
 if(!GOOGLE_CLIENT_ID)return toast('Isi GOOGLE_CLIENT_ID di app.js dulu');
 const run=()=>{google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,callback:r=>{try{const p=JSON.parse(decodeURIComponent(escape(atob(r.credential.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))));enter({name:p.name,email:p.email,pic:p.picture,mode:'google'})}catch(e){toast('Login Google gagal')}}});google.accounts.id.prompt()};
 if(window.google&&google.accounts)return run();
 const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=run;s.onerror=()=>toast('Tidak bisa memuat Google');document.head.appendChild(s)}
// ===== STATUS =====
const ping=u=>Promise.race([fetch(u,{mode:'no-cors',cache:'no-store'}).then(()=>true,()=>false),new Promise(r=>setTimeout(()=>r(false),7000))]);
async function setSt(el,u){el.className='dot';const ok=await ping(u);el.className='dot '+(ok?'ok':'no');return ok}
// ===== TIKTOK =====
async function tik(){
 const u=$('tu').value.trim(),b=$('tb'),r=$('tr');
 if(!/tiktok\.com/.test(u))return toast('Masukkan link TikTok yang benar');
 b.disabled=true;b.textContent='Memproses...';r.innerHTML='';
 try{
  const j=await(await fetch('https://www.tikwm.com/api/?hd=1&url='+encodeURIComponent(u))).json();
  if(!j.data)throw 0;const d=j.data,mp3=$('tf').value=='mp3';
  const src=mp3?d.music:($('tq').value=='hd'&&d.hdplay?d.hdplay:d.play);
  r.innerHTML=`<div class="card"><div class="row"><img src="${d.cover}" style="width:70px;border-radius:12px"><div><b>${(d.title||'Video TikTok').slice(0,70)}</b><div class="ver">@${d.author?.unique_id||''}</div></div></div><button class="btn" id="dl">⬇ Simpan ${mp3?'MP3':'MP4'}</button></div>`;
  $('dl').onclick=async()=>{try{const bl=await(await fetch(src)).blob(),a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='RehanV8_'+d.id+(mp3?'.mp3':'.mp4');a.click();toast('Download dimulai')}catch(e){window.open(src,'_blank')}}
 }catch(e){toast('Gagal. Cek link atau koneksi')}
 b.disabled=false;b.textContent='Ambil & Download'}
// ===== AI =====
const AI=[["Gemini","https://gemini.google.com/","Chat"],["ChatGPT","https://chatgpt.com","Chat"],["Claude","https://claude.ai","Chat"],["Copilot","https://copilot.microsoft.com","Chat"],["Perplexity","https://www.perplexity.ai","Chat"],["Grok","https://grok.com","Chat"],["DeepSeek","https://chat.deepseek.com","Chat"],["Mistral Le Chat","https://chat.mistral.ai","Chat"],["Meta AI","https://www.meta.ai","Chat"],["Poe","https://poe.com","Chat"],["Qwen","https://chat.qwen.ai","Chat"],["Kimi","https://www.kimi.com","Chat"],["HuggingChat","https://huggingface.co/chat","Chat"],["Character.AI","https://character.ai","Chat"],["Pi","https://pi.ai","Chat"],["You.com","https://you.com","Chat"],["Cursor","https://cursor.com","Coding"],["GitHub Copilot","https://github.com/features/copilot","Coding"],["Replit","https://replit.com","Coding"],["v0","https://v0.app","Coding"],["Bolt","https://bolt.new","Coding"],["Lovable","https://lovable.dev","Coding"],["Blackbox AI","https://www.blackbox.ai","Coding"],["Phind","https://www.phind.com","Coding"],["Codeium Windsurf","https://windsurf.com","Coding"]];
function fa(c,el){if(el){document.querySelectorAll('#ai .chips span').forEach(s=>s.classList.remove('on'));el.classList.add('on')}
 $('al').innerHTML='';AI.filter(a=>c=='Semua'||a[2]==c).forEach(a=>{const h=new URL(a[1]).hostname,d=document.createElement('div');d.className='item';
 d.innerHTML=`<div class="row"><div class="ic"><img src="https://www.google.com/s2/favicons?domain=${h}&sz=64" onerror="this.replaceWith(document.createTextNode('${a[0][0]}'))"></div><div><b>${a[0]}</b><div><span class="tag">${a[2]}</span></div></div><span class="dot" style="margin-left:auto"></span></div><div class="det"><div class="ver st">Mengecek status...</div><a href="${a[1]}" target="_blank" rel="noopener"><button class="btn">Buka ${a[0]}</button></a></div>`;
 d.onclick=async e=>{if(e.target.closest('a'))return;d.classList.toggle('open');if(!d.classList.contains('open'))return;const s=d.querySelector('.st');s.textContent='Mengecek status...';const ok=await setSt(d.querySelector('.dot'),a[1]);s.textContent=ok?'🟢 Online — bisa dibuka':'🔴 Tidak terjangkau saat ini'};$('al').appendChild(d)})}
// ===== MINECRAFT =====
const MC=[["Minecraft Mojang","PE 26.40 · APK","https://mcpedl.org/minecraft-pe-26-40-apk/"],["Minecraft TLauncher","Versi 26.4 · Java","https://tlauncher.org/en/download_1/minecraft-26-4_32980.html"],["Minecraft Pojav Launcher","Terbaru · Android","https://pojavlauncher.softonic-id.com/android"],["Minecraft Zalith Launcher 2","Terbaru · GitHub","https://github.com/ZalithLauncher/ZalithLauncher2"],["Minecraft Pojav Mod Merah","Mod · Android","https://pojavlauncher.apk.dog/"],["Minecraft Pojav Nux Launcher V2","V2 · Perbandingan","https://www.nuxlauncher.site/#perbandingan"]];
let mcDone=0;function mcInit(){if(mcDone)return;mcDone=1;MC.forEach(m=>{const d=document.createElement('div');d.className='item';
 d.innerHTML=`<div class="row"><div><div class="mn">${m[0]}</div><div class="ver">${m[1]}</div></div><span class="dot" style="margin-left:auto"></span></div><div class="grid" style="margin-top:10px"><button class="btn g">↻ Cek Status</button><a href="${m[2]}" target="_blank" rel="noopener"><button class="btn">⬇ Download</button></a></div>`;
 const dot=d.querySelector('.dot'),chk=()=>setSt(dot,m[2]);d.querySelector('.g').onclick=async()=>toast(await chk()?'Online 🟢':'Tidak terjangkau 🔴');chk();$('ml').appendChild(d)})}
// ===== START =====
const u=store.get();if(u)enter(u);
