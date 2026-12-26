const $=id=>document.getElementById(id);
const BANK={
 classic:{label:'CLASSIC GOLDEN AGE',first:['Captain','Major','Doctor','Lady','Sergeant','Professor'],
  second:['Valor','Liberty','Comet','Shield','Beacon','Victory','Falcon','Sentinel'],
  powers:['Super strength','Flight','Invulnerable skin','Super speed','Heat vision','Instant healing'],
  weak:['A rare silver crystal','Losing the magic cape','A villain who knows the secret name','Needs sunlight to recharge'],
  cities:['Metro City','Harbour Town','Capital City','Sunridge','Port Aurora'],
  mottos:['Truth rises with the morning sun.','No citizen stands alone.','Courage first, questions later.','The city sleeps safe tonight.']},
 dark:{label:'DARK VIGILANTE',first:['Night','Shadow','Silent','Crimson','Iron','Midnight'],
  second:['Watcher','Wraith','Hound','Raven','Vigil','Stalker','Monk','Reaper'],
  powers:['Master of shadows','Perfect stealth','Fearless interrogation','Grapple-hook acrobatics','Night vision','Martial arts mastery'],
  weak:['Cannot cross a promise','Haunted by one unsolved case','Daylight slows every move','Trusts nobody, even allies'],
  cities:['Gotham-like Old Quarter','Rainfall City','The Docks District','Blackbridge','Neon Alley'],
  mottos:['The dark is my ally.','Fear works both ways.','I am the warning in the alley.','Justice does not sleep.']},
 cosmic:{label:'COSMIC GUARDIAN',first:['Star','Nova','Void','Solar','Lunar','Astral'],
  second:['Guardian','Drifter','Empress','Warden','Comet','Oracle','Voyager','Keeper'],
  powers:['Controls gravity','Opens star portals','Cosmic energy blasts','Reads starlight memories','Survives deep space','Bends time for 9 seconds'],
  weak:['Powers fade near black holes','Must answer every distress beacon','Earth gravity feels heavy','Ancient cosmic law binds every act'],
  cities:['Orbit Station Nine','The Crystal Nebula','Lunar Base','Starport Karachi','The Ring Worlds'],
  mottos:['Every star deserves a guardian.','The universe is watching — shine.','Gravity bends, I do not.','From stardust, for stardust.']},
 tech:{label:'TECH GENIUS',first:['Circuit','Quantum','Binary','Vector','Pixel','Neural'],
  second:['Smith','Runner','Hacker','Forge','Mind','Surge','Pilot','Architect'],
  powers:['Builds armour from scrap','Talks to any machine','Hologram decoys','Drone swarm command','Instant code-breaking','Repulsor gloves'],
  weak:['Battery dies at the worst moment','Needs Wi-Fi for full power','Overheats after 10 minutes','Cannot resist upgrading everything'],
  cities:['Silicon Valley','Neo Lahore','Circuit City','The Lab District','Port Circuit'],
  mottos:['Every problem is an engineering problem.','Version 2.0 of justice.','If it is broken, I rebuild it better.','Innovation is my superpower.']}};
let current=null,favs=[];try{favs=JSON.parse(localStorage.getItem('era-hero-favs')||'[]');}catch(e){favs=[];}
const pick=a=>a[Math.floor(Math.random()*a.length)];
function forge(){const b=BANK[$('style').value];
 current={style:b.label,name:pick(b.first)+' '+pick(b.second),power:pick(b.powers),
  weak:pick(b.weak),city:pick(b.cities),motto:pick(b.mottos)};
 $('heroStyle').textContent=current.style;$('heroName').textContent=current.name;
 $('heroMotto').textContent='"'+current.motto+'"';$('heroPower').textContent=current.power;
 $('heroWeak').textContent=current.weak;$('heroCity').textContent=current.city;
 $('status').className='status ok';$('status').textContent='✓ '+current.name+' has entered the ERA Hero Registry.';}
function esc(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderFavs(){$('favs').innerHTML=favs.length?favs.map((f,i)=>'<div class="fav"><span><strong>'+esc(f.name)+'</strong> — '+esc(f.power)+' · '+esc(f.city)+'</span>'+
 '<button class="btn ghost small" data-del="'+i+'">✕</button></div>').join('')
 :'<div class="status">No favourites yet. Forge a hero and tap Save favourite.</div>';
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{favs.splice(+b.dataset.del,1);
  localStorage.setItem('era-hero-favs',JSON.stringify(favs));renderFavs();});}
$('genBtn').onclick=forge;$('style').onchange=forge;
$('favBtn').onclick=()=>{if(!current){$('status').textContent='Forge a hero first.';return;}
 if(favs.some(f=>f.name===current.name&&f.power===current.power)){$('status').textContent=current.name+' is already saved.';return;}
 favs.unshift(current);localStorage.setItem('era-hero-favs',JSON.stringify(favs));renderFavs();
 $('status').className='status ok';$('status').textContent='♥ '+current.name+' saved to favourites.';};
$('copyBtn').onclick=async()=>{if(!current)return;
 const text=current.name+' ('+current.style+')\nPower: '+current.power+'\nWeakness: '+current.weak+
  '\nBase: '+current.city+'\nMotto: "'+current.motto+'"';
 try{await navigator.clipboard.writeText(text);$('status').className='status ok';$('status').textContent='✓ Hero card copied.';}
 catch(e){$('status').className='status bad';$('status').textContent='Clipboard blocked here — copy the card details manually.';}};
forge();renderFavs();
