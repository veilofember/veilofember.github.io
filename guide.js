'use strict';
const rules=window.EmberRules;
const $=s=>document.querySelector(s);
const questions=[
 {title:'A stranger blocks the bridge.',context:'The traveler says nobody can pass until the missing lantern is found. What is your first instinct?',answers:[['vanguard','Stand between the stranger and the party. Find a safe route.'],['arcanist','Study the glowing symbols on the lantern post.'],['scout','Search the edges of the bridge for hidden clues.'],['warden','Check whether the stranger is frightened or hurt.'],['bard','Ask what happened and talk the stranger into helping.']]},
 {title:'Your party is cornered.',context:'A shadow creature closes in. Everyone has a different idea. What do you do?',answers:[['scout','Find an opening and strike from an unexpected angle.'],['warden','Support the most vulnerable ally first.'],['bard','Distract the creature while encouraging the party.'],['vanguard','Hold the line so everyone else has room to act.'],['arcanist','Test its weakness with a clever magical move.']]},
 {title:'What would make your story memorable?',context:'You have survived your first night. What kind of hero do you want people to remember?',answers:[['bard','The one who made impossible allies and turned the tide with words.'],['arcanist','The one who mastered mysteries nobody else understood.'],['warden','The one who got everyone home alive.'],['scout','The one who discovered the truth behind the shadows.'],['vanguard','The one who stood firm when everything fell apart.']]}
];
const descriptions={vanguard:'You value courage and protection. You are strongest when you can keep danger away from the people beside you.',arcanist:'You shine when curiosity becomes power. Your instinct is to understand the impossible, then bend it to your will.',scout:'You notice details others miss. You prefer a smart angle and the decisive moment over charging into the obvious trap.',warden:'You are the party’s anchor. You see what others need, preserve your allies, and choose victories that leave people standing.',bard:'You use creativity and connection as weapons. When a sword is not enough, your presence can change the entire story.'};
const actions={STR:{success:'The gate shudders open under your strength.',fail:'The gate stays closed. The noise draws a lantern keeper’s attention.'},AGI:{success:'You slip through the narrow gap without disturbing the ward.',fail:'Your cloak catches on the latch. You are noticed, but you can still negotiate.'},INT:{success:'The symbols align and the old magic releases the lock.',fail:'The seal flickers. You uncover a clue about the missing symbol.'},PRE:{success:'The guard agrees with your explanation and opens the gate.',fail:'The guard is unconvinced. They ask for another reason to trust you.'},AWA:{success:'You spot a concealed release behind a weathered lantern.',fail:'The hidden latch eludes you, but a faint sound hints at another path.'}};
let index=0,answers=[],match=null;
const fmt=n=>rules.fmt(n);
function showQuestion(focus=false){
 const q=questions[index];$('#quiz').hidden=false;$('#result').hidden=true;$('#questionCount').textContent='Question '+(index+1)+' of '+questions.length;
 $('#quizProgress').style.width=((index+1)/questions.length*100)+'%';$('.quiz-meter').setAttribute('aria-valuenow',index+1);
 $('#question').textContent=q.title;$('#questionContext').textContent=q.context;const host=$('#answers');host.replaceChildren();
 q.answers.forEach(([cls,label])=>{const b=document.createElement('button');b.type='button';b.textContent=label;const arrow=document.createElement('span');arrow.textContent='→';arrow.setAttribute('aria-hidden','true');b.append(arrow);b.addEventListener('click',()=>{answers[index]=cls;if(index<questions.length-1){index++;showQuestion(true)}else showResult()});host.append(b)});
 $('#backQuestion').disabled=index===0;if(focus)$('#question').focus();
}
function showResult(){
 const scores=Object.fromEntries(Object.keys(rules.classes).map(k=>[k,0]));answers.forEach(k=>scores[k]++);
 // The first instinct breaks an equally weighted tie.
 match=answers.reduce((best,current)=>scores[current]>scores[best]?current:best,answers[0]);const c=rules.classes[match];
 $('#quiz').hidden=true;$('#result').hidden=false;$('#resultIcon').textContent=c.icon;$('#resultName').textContent=c.name+' · '+c.role;$('#resultDescription').textContent=descriptions[match];
 const stats=$('#resultStats');stats.replaceChildren();[c.hp+' HP',...rules.stats.map((k,i)=>k+' '+fmt(c.mods[i]))].forEach(x=>{const el=document.createElement('span');el.textContent=x;stats.append(el)});
 $('#resultPower').textContent='Signature ability: '+c.ability;$('#resultPlay').href='prologue.html?class='+encodeURIComponent(match);$('#resultName').focus();
}
$('#backQuestion').addEventListener('click',()=>{if(index>0){index--;answers.length=index;showQuestion(true)}});
$('#retake').addEventListener('click',()=>{index=0;answers=[];match=null;showQuestion(true)});
$('#practiceMatch').addEventListener('click',()=>{if(!match)return;$('#practiceClass').value=match;const c=rules.classes[match],strongest=c.mods.indexOf(Math.max(...c.mods));$('#practiceStat').value=rules.stats[strongest];document.querySelector('#dice').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});$('#practiceClass').focus({preventScroll:true})});
$('#practiceRoll').addEventListener('click',()=>{const c=rules.classes[$('#practiceClass').value];const stat=$('#practiceStat').value;const dc=Number($('#practiceDc').value);const mode=$('#practiceMode').value;const mod=c.mods[rules.stats.indexOf(stat)];const a=rules.rand(20),b=mode==='normal'?null:rules.rand(20);const raw=b===null?a:mode==='adv'?Math.max(a,b):Math.min(a,b);const total=raw+mod,success=total>=dc;
 const face=$('#practiceDie');face.textContent=raw;face.classList.remove('rolling');void face.offsetWidth;face.classList.add('rolling');const outcome=$('#practiceOutcome');outcome.textContent=success?'Success!':'Not quite — the story continues.';outcome.className=success?'success':'failure';$('#practiceMath').textContent=(b===null?'d20 '+a:'Rolled '+a+' and '+b+'; kept '+raw)+' '+fmt(mod)+' = '+total+' vs DC '+dc+(raw===20?' · Natural 20':raw===1?' · Natural 1':'');$('#practiceNarrative').textContent=actions[stat][success?'success':'fail'];});
showQuestion();
