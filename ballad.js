'use strict';
function createBalladEngine(R, roll=()=>R.rand(20)){
 const labels={contract:"The original contract",name:"The demon's true name",witness:"An independent witness"};
 const scenes={
 arrival:{title:"The Crooked Lantern",region:"Lantern District",art:"assets/realm.jpg",text:"A bell rings. Every patron freezes mid-sip. On stage, a bard called Pip looks at the towering demon beside him and says, “Listen, in my defense, I thought ‘eternal encore’ was metaphorical.” The demon presents a contract. At the last bell, everyone in the tavern becomes its captive audience forever. You have three leads and absolutely no idea why this is your responsibility.",choices:[
 {label:"Question Pip backstage",stat:"PRE",dc:11,next:"backstage",good:"Pip admits a patron witnessed the signature. You convince them to speak.",bad:"Pip immediately starts explaining his entire childhood. You lose precious time.",clue:"witness",favor:1},
 {label:"Inspect the cellar door",stat:"AWA",dc:11,next:"cellar",good:"The lock bears a half-erased name. You copy it before the ink disappears.",bad:"A cursed barrel rolls down the stairs and clips your shin.",clue:"name",damage:2},
 {label:"Challenge the demon publicly",stat:"STR",dc:12,next:"stage",good:"You demand a fair contest. The crowd cheers instead of panicking.",bad:"The demon mistakes your challenge for an invitation to demonstrate its strength.",favor:1,damage:3}]},
 backstage:{title:"A Very Bad Receipt",region:"Backstage",art:"assets/portal.jpg",text:"Pip produces a collection of absurdly long ribbons, three suspicious receipts, and a headshot of himself that nobody asked for. A nervous stagehand murmurs that the demon never used its real name. Beneath the dressing table, a blue flame protects a scrap of parchment.",choices:[
 {label:"Translate the blue-flame inscription",stat:"INT",dc:12,next:"cellar",good:"The inscription is the demon's name, written backward. You record it.",bad:"The lettering rearranges itself into an insult and singes your fingers.",clue:"name",damage:2},
 {label:"Persuade the stagehand to testify",stat:"PRE",dc:11,next:"cellar",good:"The stagehand agrees to stand before the crowd. Pip is—for once—speechless.",bad:"The stagehand refuses to risk the contract. You head for the cellar alone.",clue:"witness",favor:1},
 {label:"Palm the glowing scrap",stat:"AGI",dc:12,next:"stage",good:"The scrap is the original contract. You pocket it as the flame fizzles out.",bad:"The flame catches your sleeve, but you escape before it spreads.",clue:"contract",damage:3}]},
 cellar:{title:"The Fine Print",region:"Below the tavern",art:"assets/ember.jpg",text:"Bottles of glowing ink line the cellar walls. A bookkeeper made of smoke guards a ledger and a contract chained to a barrel. “Unauthorized contract review is prohibited,” it says, like a particularly awful supervisor. “Complaints may be submitted during the apocalypse.”",choices:[
 {label:"Unpick the enchanted ledger chain",stat:"AGI",dc:12,next:"stage",good:"The chain clicks open. You recover the original contract, including its cancellation clause.",bad:"The chain bites, and the bookkeeper hides the contract in a cloud of smoke.",clue:"contract",damage:3},
 {label:"Find a loophole in the records",stat:"INT",dc:12,next:"stage",good:"A forgotten registry names the demon. The clerk grudgingly stamps your copy.",bad:"A false clause turns your shadow upside down. The clerk confiscates your notes.",clue:"name",damage:2},
 {label:"Free the clerk from its own oath",stat:"AWA",dc:12,next:"stage",good:"You discover the clerk's binding mark and break it. It agrees to testify.",bad:"The clerk shakes its head: the mark is too strong to undo here.",clue:"witness",favor:1}]},
 stage:{title:"The Worst Opening Act",region:"Main stage",art:"assets/hero.jpg",text:"The demon bows theatrically. The audience is bound to their chairs by strands of red light. Pip whispers, “Technically, I challenged it to a duel of wit. Does that mean I can just, like, roast it?” You have one chance to sway the room before the final bell.",choices:[
 {label:"Turn the crowd against the unfair bargain",stat:"PRE",dc:12,next:"verdict",good:"You speak for every captive patron. Applause breaks several glowing restraints.",bad:"The demon turns your argument into a mock trial. The crowd grows nervous.",favor:2},
 {label:"Cut the audience's binding threads",stat:"STR",dc:12,next:"verdict",good:"One great swing snaps the magical bonds. Freed patrons stand beside you.",bad:"Your weapon rebounds off the threads, leaving you staggered.",favor:2,clue:"witness",damage:4},
 {label:"Spot the hidden signature in the stage lights",stat:"AWA",dc:11,next:"verdict",good:"You catch the demon's true name reflected in a lantern and expose it to the room.",bad:"The lights flare. You retreat, squinting, as the last bell begins.",clue:"name",damage:2},
 {label:"Distract the demon and snatch its copy",stat:"AGI",dc:13,next:"verdict",good:"You switch the contracts in full view of a very impressed Pip.",bad:"The demon catches your wrist, but you pull free.",clue:"contract",favor:1,damage:3}]},
 verdict:{title:"The Last Bell",region:"The Crooked Lantern",art:"assets/ember.jpg",text:"The demon stretches a claw toward the clock. “The terms are clear.” Pip opens his mouth. Everyone in the room immediately tells him to shut up. You have one final decision: enforce the contract's loophole, make a fair bargain, risk a much messier victory, or walk away.",choices:[
 {label:"Void the contract with evidence",requires:["contract","name"],needFavor:0,next:"end",ending:"oath",text:"You have the original contract and the true name."},
 {label:"Demand a public vote for a fair release",needFavor:2,next:"end",ending:"ovation",text:"Requires 2 audience goodwill. No roll."},
 {label:"Stake your luck on a new bargain",stat:"PRE",dc:14,next:"end",good:"The demon accepts a new bargain: one honest performance, then freedom.",bad:"The demon accepts—but the tavern owes it one future favor.",goodEnd:"ovation",badEnd:"encore"},
 {label:"Break the last bell's enchantment",stat:"INT",dc:14,next:"end",good:"The bell cracks before the final chime; the bargain loses its anchor.",bad:"The bell rings. Pip offers himself as collateral and the demon takes a future favor.",goodEnd:"ovation",badEnd:"encore",damage:3},
 {label:"Get everyone out through the service door",next:"end",ending:"lastcall",text:"Avoid the final gamble and protect the crowd."}]}
 };
 const endings={
 oath:{title:"The Unwritten Oath",text:"You read the cancellation clause and speak the demon's true name before the last bell. The ink dissolves, the chairs release, and the demon vanishes in a cloud of outraged legal jargon. Pip tries to thank you with a lengthy speech. You leave before the first verse. The tavern gives you a permanent place beside the fire.",tag:"Legendary ending"},
 ovation:{title:"A Standing Ovation",text:"The bargain unravels. The crowd is free and the Crooked Lantern erupts with cheers. Pip vows never to sign another mysterious contract. Nobody believes him, but for tonight, that is enough. You are the reason Lumenfall still has a tavern.",tag:"Heroic ending"},
 encore:{title:"The Devil's Encore",text:"Everyone walks out free, but a crimson mark remains on the Crooked Lantern's door. The demon will return to collect one favor. Pip calls this ‘a sequel hook.’ You call it a problem for tomorrow.",tag:"Bittersweet ending"},
 lastcall:{title:"Last Call",text:"You guide the patrons through the service tunnel before the clock strikes. The empty tavern disappears behind you. Its lantern flickers somewhere in the Veil, waiting for a future traveler willing to finish what you started.",tag:"Survival ending"},
 fallen:{title:"A Tavern Without a Hero",text:"You collapse as the final bell sounds. Pip and the stagehand drag you through a service tunnel before the contract takes hold. You awaken safely with an unpaid tavern bill and a very determined desire for a rematch.",tag:"Rescue ending"}
 };
 const powers={vanguard:{name:"Iron Guard",note:"Block the next harmful consequence; stacks until used."}, arcanist:{name:"Wild Spark",note:"+4 to your next Intellect check."},scout:{name:"Shadowstep",note:"Roll twice and keep the higher d20 on your next Agility or Awareness check."},warden:{name:"Healing Light",note:"Restore 5 HP immediately."},bard:{name:"Resonant Verse",note:"+4 to your next Presence check."}};
 function fresh(name,cls){if(!R.classes[cls])throw new Error("Unknown class");return {v:1,name:String(name).trim().slice(0,32)||"Traveler",cls,hp:R.classes[cls].hp,favor:0,clues:[],tonic:1,powerReady:true,armed:false,scene:"arrival",ending:null,last:null,event:"",log:[]}}
 function valid(s){return !!(s&&s.v===1&&typeof s.name==="string"&&Object.hasOwn(R.classes,s.cls)&&Number.isInteger(s.hp)&&s.hp>=0&&s.hp<=R.classes[s.cls].hp&&Number.isInteger(s.favor)&&s.favor>=0&&s.favor<=4&&Array.isArray(s.clues)&&s.clues.every(c=>Object.hasOwn(labels,c))&&[0,1].includes(s.tonic)&&typeof s.powerReady==="boolean"&&typeof s.armed==="boolean"&&(Object.hasOwn(scenes,s.scene)||s.scene==="end"&&Object.hasOwn(endings,s.ending))&&Array.isArray(s.log)&&s.log.every(x=>typeof x==="string")&&typeof s.event==="string")}
 function available(s,c){return (!c.requires||c.requires.every(x=>s.clues.includes(x)))&&s.favor>=(c.needFavor||0)}
 function addClue(s,c){if(c&&!s.clues.includes(c))s.clues.push(c)}
 function hurt(s,n){if(n&&s.cls==="vanguard"&&s.armed){s.armed=false;return " Iron Guard absorbs the damage."}s.hp=Math.max(0,s.hp-(n||0));return n?" −"+n+" HP.":""}
 function power(s){if(s.scene==="end"||!s.powerReady||s.cls==="warden"&&s.hp===R.classes[s.cls].hp)return false;s.powerReady=false;if(s.cls==="warden"){s.hp=Math.min(R.classes[s.cls].hp,s.hp+5);s.event="Healing Light restores your health."}else{s.armed=true;s.event=powers[s.cls].name+" is ready. "+powers[s.cls].note}s.log.push(s.event);return true}
 function tonic(s){if(s.scene==="end"||!s.tonic||s.hp===R.classes[s.cls].hp)return false;s.tonic=0;s.hp=Math.min(R.classes[s.cls].hp,s.hp+4);s.event="You drink an Ember tonic and recover health.";s.log.push(s.event);return true}
 function choose(s,i){if(s.scene==="end")return false;const c=scenes[s.scene].choices[i];if(!c||!available(s,c))return false;let ok=true;let message=c.text||"";s.last=null;
  if(c.stat){let raw=roll(),second=null,bonus=R.classes[s.cls].mods[R.stats.indexOf(c.stat)],extra=0;
   if(s.armed&&((s.cls==="arcanist"&&c.stat==="INT")||(s.cls==="bard"&&c.stat==="PRE"))){extra=4;s.armed=false}
   else if(s.armed&&s.cls==="scout"&&["AGI","AWA"].includes(c.stat)){second=roll();raw=Math.max(raw,second);s.armed=false}
   const total=raw+bonus+extra;ok=raw===20||raw!==1&&total>=c.dc;s.last={raw,total,dc:c.dc,ok,stat:c.stat,extra,second};message=ok?c.good:c.bad;
  }
  if(ok){addClue(s,c.clue);s.favor=Math.min(4,s.favor+(c.favor||0))}
  else{message+=hurt(s,c.damage)}
  s.event=message;s.log.push(c.label+" — "+(c.stat?(ok?"Success. ":"Failed. "):"")+message);
  if(s.hp===0){s.scene="end";s.ending="fallen"}else{s.scene=c.next;if(c.next==="end")s.ending=c.ending||(ok?c.goodEnd:c.badEnd)}
  return true
 }
 return {scenes,endings,powers,labels,fresh,valid,available,power,tonic,choose};
}

'use strict';
const R=window.EmberRules, E=createBalladEngine(R), $=s=>document.querySelector(s), K='ember-ballad-v1';
let s=null, saved=null, storageNotice='';
function readSave(){try{const raw=JSON.parse(localStorage.getItem(K)||'null');saved=E.valid(raw)?raw:null}catch(e){storageNotice='A previous save could not be read. You can start a new quest.';saved=null}}
function remember(){try{localStorage.setItem(K,JSON.stringify(s));saved=s}catch(e){storageNotice='Browser storage is unavailable. Progress will last only while this tab stays open.'}$('#storageNotice').textContent=storageNotice}
function node(tag,text,cls){const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;return n}
function setup(){ $('#game').hidden=true;$('#setup').hidden=false;$('#resume').hidden=!saved;$('#resume').textContent=saved?'Resume '+saved.name+'’s quest':'Resume your side quest';$('#hero').focus() }
function showClass(){const cls=$('#archetype').value,c=R.classes[cls];$('#classDetail').textContent=c.hp+' HP · '+E.powers[cls].name+': '+E.powers[cls].note+' '+R.stats.map((a,i)=>a+' '+R.fmt(c.mods[i])).join(' · ')}
function render(focus=false){
 const c=R.classes[s.cls], ended=s.scene==='end', scene=ended?E.endings[s.ending]:E.scenes[s.scene];
 $('#setup').hidden=true;$('#game').hidden=false;$('#art').style.backgroundImage='url("'+(scene.art||'assets/realm.jpg')+'")';$('#region').textContent=scene.region||'Lumenfall';$('#chapter').textContent=ended?scene.tag:'SIDE STORY';$('#sceneTitle').textContent=scene.title;$('#story').textContent=scene.text;
 $('#event').hidden=!s.event;$('#event').textContent=s.event;$('#event').className='event'+(s.last?(s.last.ok?' good':' bad'):'');$('#prompt').textContent=ended?'Your adventure is complete.':'Choose an action. Your archetype, evidence and dice determine the result.';
 $('#heroName').textContent=s.name;$('#classLabel').textContent=c.name.toUpperCase();$('#hp').textContent=s.hp+' / '+c.hp;$('#hpBar').style.width=(s.hp/c.hp*100)+'%';$('#hpBar').parentElement.setAttribute('role','progressbar');$('#hpBar').parentElement.setAttribute('aria-label','Health');$('#hpBar').parentElement.setAttribute('aria-valuenow',s.hp);$('#hpBar').parentElement.setAttribute('aria-valuemax',c.hp);
 $('#mods').textContent=R.stats.map((a,i)=>a+' '+R.fmt(c.mods[i])).join(' · ');$('#favor').textContent=s.favor+' / 4';$('#clues').textContent=s.clues.length+' / 3';$('#evidence').replaceChildren(...(s.clues.length?s.clues.map(x=>node('li',E.labels[x])):[node('li','No evidence yet')]));
 $('#power').textContent=E.powers[s.cls].name+(s.powerReady?' · use once':s.armed?' · ready':' · spent');$('#power').disabled=ended||!s.powerReady||s.cls==='warden'&&s.hp===c.hp;$('#powerNote').textContent=E.powers[s.cls].note;$('#tonic').disabled=ended||!s.tonic||s.hp===c.hp;$('#tonic').textContent=s.tonic?'Drink tonic (+4 HP)':'Tonic used';
 $('#die').textContent=s.last?s.last.raw:'—';$('#rollNote').textContent=s.last?(s.last.raw===20?'Natural 20! ':s.last.raw===1?'Natural 1. ':'')+s.last.stat+' '+s.last.total+' vs DC '+s.last.dc+' · '+(s.last.ok?'Success':'Failure')+(s.last.extra?' · Power +'+s.last.extra:'')+(s.last.second!==null?' · Advantage':''):'No check on this action.';
 $('#log').replaceChildren(...s.log.slice().reverse().map(x=>node('li',x)));$('#ending').hidden=!ended;const host=$('#choices');host.replaceChildren();
 if(!ended)scene.choices.forEach((choice,i)=>{let b=node('button','', 'choice');b.type='button';b.disabled=!E.available(s,choice);b.append(node('strong',choice.label));let detail=choice.stat?choice.stat+' · DC '+choice.dc:choice.text||'No roll';if(choice.requires)detail='Requires '+choice.requires.map(k=>E.labels[k]).join(' + ');if(choice.needFavor)detail='Requires '+choice.needFavor+' audience goodwill';if(b.disabled)detail+=' · not yet available';b.append(node('small',detail));b.addEventListener('click',()=>{if(E.choose(s,i)){remember();render(true)}});host.append(b)});
 remember();if(focus)$('#sceneTitle').focus({preventScroll:false});
}
readSave();for(const [k,c] of Object.entries(R.classes)){const o=node('option',c.name+' · '+c.hp+' HP');o.value=k;$('#archetype').append(o)}$('#archetype').addEventListener('change',showClass);showClass();$('#resume').hidden=!saved;
$('#newForm').addEventListener('submit',e=>{e.preventDefault();if(saved&&saved.scene!=='end'&&!confirm('Start a new side quest? This will replace your current side-quest save.'))return;s=E.fresh($('#hero').value,$('#archetype').value);render(true)});
$('#resume').addEventListener('click',()=>{if(saved){s=JSON.parse(JSON.stringify(saved));render(true)}});
$('#power').addEventListener('click',()=>{if(E.power(s))render()});$('#tonic').addEventListener('click',()=>{if(E.tonic(s))render()});$('#saveExit').addEventListener('click',()=>{remember();setup()});$('#restart').addEventListener('click',()=>{if(confirm('Restart this side quest? Your other adventures will not be affected.')){s=E.fresh(s.name,s.cls);render(true)}});
