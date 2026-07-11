const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
menuButton.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(isOpen))});
document.querySelectorAll('.nav-links a').forEach(link=>link.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.appendChild(s)})}
let dbPromise;
async function getDatabase(){
  if(dbPromise)return dbPromise;
  dbPromise=(async()=>{
    if(!window.supabase)await loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2');
    if(!window.WGHB_SUPABASE)await loadScript('supabase-config.js');
    const cfg=window.WGHB_SUPABASE||{};
    const configured=cfg.url&&!cfg.url.includes('PASTE_')&&cfg.anonKey&&!cfg.anonKey.includes('PASTE_');
    return configured?window.supabase.createClient(cfg.url,cfg.anonKey):null;
  })();
  return dbPromise;
}

const form=document.getElementById('auditionForm');
const status=document.getElementById('formStatus');
form.addEventListener('submit',async event=>{
  event.preventDefault();
  const button=form.querySelector('button[type="submit"]');
  const data=new FormData(form);
  const value=name=>String(data.get(name)||'').trim();
  const payload={first_name:value('firstName'),last_name:value('lastName'),email:value('email'),phone:value('phone')||null,location:value('location'),primary_role:value('role'),bio:value('bio'),youtube_url:value('youtube')||null,audition_video_url:value('auditionVideo'),instagram_url:value('instagram')||null,tiktok_url:value('tiktok')||null,facebook_url:value('facebook')||null,music_url:value('musicLink')||null,website_url:value('website')||null,additional_url:value('additionalLink')||null,notes:value('notes')||null,status:'new'};
  button.disabled=true;button.textContent='Submitting…';status.textContent='Saving your audition securely…';
  try{
    const db=await getDatabase();
    if(!db)throw new Error('Database not configured');
    const {error}=await db.from('auditions').insert(payload);
    if(error)throw error;
    form.reset();status.textContent='Thank you. Your audition has been received and is now in Brian Furano’s private review dashboard.';
  }catch(error){console.error(error);status.textContent='The secure audition database is being connected. Please email brian@wghband.com for immediate assistance.'}
  button.disabled=false;button.textContent='Send My Audition to Brian';
});
