/* Original streamlined d20 rules shared by the solo quest and live companion. */
'use strict';
window.EmberRules=Object.freeze({
  stats:['STR','AGI','INT','PRE','AWA'],
  descriptions:['Strength','Agility','Intellect','Presence','Awareness'],
  classes:{
    vanguard:{name:'Vanguard',role:'Fighter',icon:'⚔',hp:15,mods:[3,1,0,1,1],attack:3,damage:'1d8+3',ability:'Guard — once per encounter, intercept an ally’s hit and reduce damage by 1d6.',power:'Iron Guard',uses:1,reset:'encounter',tag:'Stand between danger and the party.'},
    arcanist:{name:'Arcanist',role:'Mage',icon:'✦',hp:10,mods:[0,1,3,1,2],attack:3,damage:'1d8+3',ability:'Spark spell — once per encounter, target up to two enemies; roll separately for each.',power:'Wild Spark',uses:1,reset:'encounter',tag:'Wield the strange magic of the Veil.'},
    scout:{name:'Scout',role:'Rogue',icon:'⌖',hp:12,mods:[1,3,1,0,2],attack:3,damage:'1d6+3',ability:'Shadowstep — once per encounter, gain advantage on one attack or stealth check.',power:'Shadowstep',uses:1,reset:'encounter',tag:'Find secrets and strike from shadow.'},
    warden:{name:'Warden',role:'Healer',icon:'✚',hp:13,mods:[1,0,1,1,3],attack:3,damage:'1d6+3',ability:'Healing light — twice per session, restore 1d6+3 HP to a hero within reach.',power:'Healing Light',uses:2,reset:'session',tag:'Keep your allies standing.'},
    bard:{name:'Bard',role:'Support',icon:'♪',hp:12,mods:[0,1,1,3,2],attack:3,damage:'1d6+3',ability:'Inspiration — twice per session, grant an ally +1d4 to their next check or attack.',power:'Resonant Verse',uses:2,reset:'session',tag:'Change fate with a voice and a song.'}
  },
  rand(n){return Math.floor(Math.random()*n)+1},
  fmt(n){return n>=0?'+'+n:String(n)},
  esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
});
