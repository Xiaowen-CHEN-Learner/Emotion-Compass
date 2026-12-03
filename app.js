/* Emotion Compass — self-contained, no trackers or external APIs. */
const groups=[
 {name:'Joy',emoji:'☀️',color:'#c8e5a1',description:'A sense of pleasure, energy, hope, or connection with what is going well.',question:'What is bringing me a sense of aliveness or gratitude?',action:'Notice this moment. Consider sharing it or remembering what helped it happen.',subs:[
 ['Optimistic',['Hopeful','Confident','Inspired']],['Proud',['Accomplished','Successful','Respected']],['Cheerful',['Happy','Delighted','Playful']],['Enthusiastic',['Excited','Eager','Zealous']],['Content',['Peaceful','Satisfied','Grateful']]]},
 {name:'Love',emoji:'💛',color:'#f6e991',description:'A feeling of warmth, care, affection, attraction, or closeness.',question:'Who or what do I feel connected to, and what does that connection mean?',action:'Express appreciation or affection in a way that feels safe and authentic.',subs:[
 ['Tender',['Caring','Compassionate','Affectionate']],['Longing',['Sentimental','Missing','Yearning']],['Romantic',['Enamored','Attracted','Infatuated']],['Desirous',['Passionate','Captivated','Enchanted']]]},
 {name:'Fear',emoji:'🌧️',color:'#f5a18d',description:'Your mind or body may be signaling uncertainty, danger, or a need for safety.',question:'What am I afraid might happen? What is known, and what am I predicting?',action:'Ground yourself, name one thing you can control, and seek support if needed.',subs:[
 ['Scared',['Frightened','Helpless','Panicked']],['Terrified',['Hysterical','Overwhelmed','Alarmed']],['Insecure',['Inferior','Inadequate','Exposed']],['Nervous',['Worried','Anxious','Uneasy']],['Horrified',['Mortified','Dreadful','Shocked']]]},
 {name:'Anger',emoji:'🔥',color:'#e79bbd',description:'A response that can arise when something feels unfair, blocked, hurtful, or threatening.',question:'Which boundary, value, or expectation feels crossed?',action:'Give yourself a pause before acting. Decide what boundary or request you want to communicate.',subs:[
 ['Enraged',['Hateful','Hostile','Furious']],['Exasperated',['Agitated','Frustrated','Annoyed']],['Irritable',['Aggravated','Impatient','Touchy']],['Envious',['Resentful','Jealous','Bitter']],['Disgusted',['Contemptuous','Revolted','Repulsed']]]},
 {name:'Sadness',emoji:'🌙',color:'#a5addd',description:'A response to loss, disappointment, disconnection, or something that matters to you.',question:'What am I grieving, missing, or wishing were different?',action:'Offer yourself compassion. Rest, write, or reach out to someone you trust.',subs:[
 ['Distressed',['Agonized','Hurt','Upset']],['Melancholic',['Depressed','Sorrowful','Heavy']],['Disappointed',['Discouraged','Let Down','Disillusioned']],['Lonely',['Isolated','Abandoned','Excluded']],['Vulnerable',['Fragile','Powerless','Exhausted']]]},
 {name:'Surprise',emoji:'✨',color:'#9fd9ca',description:'A response to something unexpected; surprise can feel pleasant, unpleasant, or both.',question:'What surprised me? How do I interpret what happened?',action:'Give yourself a moment to process before deciding what the event means.',subs:[
 ['Amazed',['Astonished','Awestruck','Wonderstruck']],['Confused',['Perplexed','Baffled','Disoriented']],['Startled',['Stunned','Jolted','Speechless']],['Curious',['Intrigued','Interested','Inquisitive']]]}
];
const $=id=>document.getElementById(id);const svg=$('emotionWheel');const NS='http://www.w3.org/2000/svg';const entriesKey='emotionCompassEntriesV1';
let selected=null,matchQuery='';
const all=[];groups.forEach((g,gi)=>g.subs.forEach((s,si)=>s[1].forEach((f,fi)=>all.push({name:f,group:g,groupIndex:gi,sub:s[0],subIndex:si,feelingIndex:fi}))));
function polar(r,deg){let a=(deg-90)*Math.PI/180;return [r*Math.cos(a),r*Math.sin(a)]}
function wedge(r0,r1,a0,a1){const [x1,y1]=polar(r1,a0),[x2,y2]=polar(r1,a1),[x3,y3]=polar(r0,a1),[x4,y4]=polar(r0,a0);const arc=a1-a0>180?1:0;return `M${x1} ${y1}A${r1} ${r1} 0 ${arc} 1 ${x2} ${y2}L${x3} ${y3}A${r0} ${r0} 0 ${arc} 0 ${x4} ${y4}Z`}
function color(hex,weight){const n=parseInt(hex.substring(1),16);let rgb=[n>>16&255,n>>8&255,n&255];rgb=rgb.map(x=>Math.round(x+(255-x)*weight));return '#'+rgb.map(x=>x.toString(16).padStart(2,'0')).join('')}
function node(tag,attributes,parent){const el=document.createElementNS(NS,tag);Object.entries(attributes||{}).forEach(([k,v])=>el.setAttribute(k,v));parent.appendChild(el);return el}
function wheelPart(r0,r1,a0,a1,label,level,g,meta){const active=selected&&(selected.name===label||selected.sub===label||selected.group.name===label);const queryMatch=!matchQuery||[label,g.name,meta.sub||''].some(s=>s.toLowerCase().includes(matchQuery));const path=node('path',{d:wedge(r0,r1,a0,a1),fill:color(g.color,level===1?0:level===2?.19:.34),class:`segment${active?' active':''}${!queryMatch?' dim':''}`,tabindex:'0',role:'button','aria-pressed':String(Boolean(selected&&selected.level===level&&selected.name===label)),'aria-label':`${label}, ${g.name} emotion`},svg);const select=()=>choose(meta);path.addEventListener('click',select);path.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select()}});
 const angle=(a0+a1)/2;const radius=(r0+r1)/2;const [x,y]=polar(radius,angle);let rotation=angle-90;if(rotation>90&&rotation<270)rotation+=180;const text=node('text',{x,y,transform:`rotate(${rotation} ${x} ${y})`,'text-anchor':'middle','dominant-baseline':'middle',class:`wheel-label ${level===1?'inner':level===3?'outer':''}`},svg);text.textContent=label;
 // prevent very long labels from escaping narrow radial outer ring
 if(level===3&&label.length>12)text.setAttribute('textLength',Math.min(75,label.length*5.2)); if(level===3&&label.length>12)text.setAttribute('lengthAdjust','spacingAndGlyphs');
}
function drawWheel(){svg.replaceChildren();const start=-60;const sector=360/groups.length;groups.forEach((g,gi)=>{const a=start+gi*sector;wheelPart(64,139,a,a+sector,g.name,1,g,{group:g,name:g.name,level:1});g.subs.forEach((s,si)=>{let s0=a+si*sector/g.subs.length,s1=a+(si+1)*sector/g.subs.length;wheelPart(139,230,s0,s1,s[0],2,g,{group:g,name:s[0],sub:s[0],level:2});s[1].forEach((f,fi)=>{const f0=s0+fi*(s1-s0)/s[1].length,f1=s0+(fi+1)*(s1-s0)/s[1].length;wheelPart(230,317,f0,f1,f,3,g,{group:g,name:f,sub:s[0],level:3})})})});}

/* Contextual illustration and US-English pronunciation.
   Images are original browser-drawn SVG scenes; no external image or speech API is used. */
function storyFor(item){
 if(item.level===1)return categoryStories[item.name]||item.group.description;
 if(item.level===2)return middleStories[item.name]||categoryStories[item.group.name];
 return emotionExamples[item.name]?.story||middleStories[item.sub]||categoryStories[item.group.name];
}
function iconFor(item){
 if(item.level===3)return emotionExamples[item.name]?.icon||item.group.emoji;
 if(item.level===2)return emotionExamples[item.group.subs.find(s=>s[0]===item.name)?.[1]?.[0]]?.icon||item.group.emoji;
 return item.group.emoji;
}
function drawEmotionArt(item){
 const s=$('emotionIllustration');s.replaceChildren();const group=item.group.name;
 const hues={Joy:['#eaf7dc','#b8e2ac'],Love:['#fff1d8','#ffc7ba'],Fear:['#eee5e5','#bfc6d8'],Anger:['#fce4dc','#e8a6ad'],Sadness:['#e4e8f8','#b9c2e9'],Surprise:['#e2f4ec','#a9dbcf']};
 const [sky,ground]=hues[group];
 node('rect',{x:0,y:0,width:480,height:270,fill:sky},s);
 node('circle',{cx:379,cy:66,r:47,fill:'#ffffff',opacity:'.55'},s);
 node('circle',{cx:93,cy:48,r:12,fill:'#ffffff',opacity:'.65'},s);
 node('path',{d:'M0 212 Q108 168 245 211 Q356 165 480 205 V270 H0Z',fill:ground},s);
 node('ellipse',{cx:237,cy:243,rx:96,ry:12,fill:'#314a42',opacity:'.11'},s);
 // Simple expressive character with a changing face
 node('path',{d:'M175 258 Q170 177 237 175 Q304 177 300 258Z',fill:group==='Anger'?'#bd6e75':group==='Sadness'?'#7e9abc':'#578c80'},s);
 node('rect',{x:223,y:156,width:28,height:31,rx:13,fill:'#f3c3a6'},s);
 node('circle',{cx:237,cy:117,r:66,fill:'#f3c3a6'},s);
 node('path',{d:'M174 104 Q163 45 222 44 Q270 18 294 85 Q275 74 260 70 Q222 109 174 104Z',fill:'#4b4d55'},s);
 const wide=group==='Fear'||group==='Surprise';const angry=group==='Anger';
 const y=118;
 for(const x of [214,260]){
  node('ellipse',{cx:x,cy:y,rx:wide?6:4.5,ry:wide?8:5.5,fill:'#343d41'},s);
 }
 if(angry){
  node('path',{d:'M200 103 L224 111 M250 111 L274 103',fill:'none',stroke:'#4c3d3c','stroke-width':5,'stroke-linecap':'round'},s);
 }else{
  node('path',{d:wide?'M201 103 Q214 95 226 103 M248 103 Q260 95 273 103':'M201 105 Q214 101 225 105 M248 105 Q261 101 273 105',fill:'none',stroke:'#695047','stroke-width':3,'stroke-linecap':'round'},s);
 }
 const mouths={Joy:'M211 145 Q237 169 264 145',Love:'M215 146 Q237 164 260 146',Fear:'M227 144 Q237 135 247 144 Q247 160 237 160 Q227 160 227 144',Anger:'M217 158 Q237 140 257 158',Sadness:'M215 160 Q237 138 260 160',Surprise:'M228 143 Q237 135 246 143 Q251 165 237 168 Q223 165 228 143'};
 node('path',{d:mouths[group],fill:'none',stroke:'#8f554d','stroke-width':4,'stroke-linecap':'round'},s);
 if(group==='Sadness')node('path',{d:'M209 129 Q197 146 209 157 Q218 146 209 129Z',fill:'#88b9e2'},s);
 if(group==='Love'){
  node('text',{x:306,y:128,'font-size':48,'text-anchor':'middle'},s).textContent='♥';
 }
 if(group==='Surprise'||group==='Joy')node('path',{d:'M130 85 l8 -20 8 20 20 8 -20 8 -8 20 -8 -20 -20 -8Z',fill:'#fff',opacity:'.75'},s);
 if(group==='Fear')node('path',{d:'M340 48 q12 -10 24 0 m-24 11 q12 -10 24 0',fill:'none',stroke:'#8997aa','stroke-width':3},s);
 const emoji=node('text',{x:382,y:168,'font-size':59,'text-anchor':'middle','dominant-baseline':'middle'},s);emoji.textContent=iconFor(item);
 s.setAttribute('aria-label','Illustrated '+item.name.toLowerCase()+' feeling, shown through an expressive character and '+iconFor(item)+' symbol');
 $('artCaption').textContent='A visual metaphor for '+item.name.toLowerCase();
}
function pronounceSelected(){
 const status=$('pronounceStatus');
 if(!selected)return;
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){
  status.textContent='Speech playback is unavailable in this browser.';return;
 }
 const synth=window.speechSynthesis;synth.cancel();
 const utterance=new SpeechSynthesisUtterance(selected.name);
 utterance.lang='en-US';utterance.rate=.82;utterance.pitch=1;
 const voices=synth.getVoices();
 const usVoice=voices.find(v=>v.lang.toLowerCase()==='en-us'&&v.localService)||voices.find(v=>v.lang.toLowerCase()==='en-us');
 if(usVoice)utterance.voice=usVoice;
 status.textContent='Playing American English pronunciation…';
 utterance.onend=()=>{status.textContent='Pronunciation finished.'};
 utterance.onerror=()=>{status.textContent='Audio could not play. Check browser speech settings.'};
 synth.speak(utterance);
}
$('pronounceEmotion').addEventListener('click',pronounceSelected);

function choose(item){selected=item;const g=item.group;const specific=item.level===3;const sub=item.level>=2;const title=item.name;const feelingContext=specific?`${title.toLowerCase()} is one way ${g.name.toLowerCase()} can show up. Notice whether this word genuinely fits your experience, or whether a nearby feeling fits better.`:sub?`${title} is a shade of ${g.name.toLowerCase()}. Explore the outer ring to find a more precise description.`:g.description;
 $('detailEmpty').hidden=true;$('detailContent').hidden=false;$('emotionTag').textContent=g.name.toUpperCase();$('emotionTag').style.background=g.color;$('detailEmoji').textContent=g.emoji;$('detailStory').textContent=storyFor(item);$('pronounceStatus').textContent='';$('pronounceEmotion').setAttribute('aria-label','Hear '+title+' in American English');drawEmotionArt(item);$('detailTitle').textContent=title;$('detailDescription').textContent=feelingContext;$('detailVoice').textContent=`“I feel ${title.toLowerCase()} because something important to me is happening.”`;$('detailQuestion').textContent=g.question;$('detailAction').textContent=g.action;$('selectedFeeling').value=specific?item.name:'';$('wheelCenter').querySelector('span').textContent=title.toUpperCase();drawWheel();if(innerWidth<1000){$('detailContent').scrollIntoView({behavior:'smooth',block:'nearest'})}}
function reset(){if('speechSynthesis' in window)window.speechSynthesis.cancel();selected=null;matchQuery='';$('emotionSearch').value='';$('detailEmpty').hidden=false;$('detailContent').hidden=true;$('emotionTag').textContent='START HERE';$('emotionTag').removeAttribute('style');$('wheelCenter').querySelector('span').innerHTML='HOW DO<br>YOU FEEL?';drawWheel();renderSearchResults()}

function renderSearchResults(){
 const host=$('searchResults');host.replaceChildren();
 if(!matchQuery){host.hidden=true;return}host.hidden=false;
 const found=all.filter(f=>[f.name,f.sub,f.group.name].some(t=>t.toLowerCase().includes(matchQuery))).slice(0,18);
 const note=document.createElement('p');note.className='search-caption';
 note.textContent=found.length?'Select a matching feeling below ('+found.length+' shown)':'No match found. Try hopeful, anxious, or frustrated.';
 host.append(note);
 const grid=document.createElement('div');grid.className='search-grid';
 found.forEach(f=>{const b=document.createElement('button');b.type='button';b.className='feeling-result';
 const dot=document.createElement('span');dot.className='result-dot';dot.style.background=f.group.color;
 const copy=document.createElement('span'),title=document.createElement('strong'),hint=document.createElement('small');
 title.textContent=f.name;hint.textContent=f.group.name+' · '+f.sub;copy.append(title,hint);b.append(dot,copy);
 b.addEventListener('click',()=>{choose({...f,level:3});matchQuery='';$('emotionSearch').value='';renderSearchResults();drawWheel()});grid.append(b)});
 host.append(grid);
}

$('resetWheel').addEventListener('click',reset);$('emotionSearch').addEventListener('input',e=>{matchQuery=e.target.value.trim().toLowerCase();drawWheel();renderSearchResults()});$('emotionSearch').addEventListener('keydown',e=>{if(e.key==='Enter'){const found=all.find(x=>x.name.toLowerCase().includes(matchQuery));if(found){e.preventDefault();choose({...found,level:3})}}});$('reflectChoice').addEventListener('click',()=>{$('reflect').scrollIntoView({behavior:'smooth'});$('selectedFeeling').focus()});
const legend=$('legend');groups.forEach(g=>{const b=document.createElement('button');const d=document.createElement('span');d.className='dot';d.style.background=g.color;b.appendChild(d);b.append(g.name);b.addEventListener('click',()=>choose({name:g.name,group:g,level:1}));legend.appendChild(b)});
all.sort((a,b)=>a.name.localeCompare(b.name)).forEach(f=>{const option=document.createElement('option');option.value=f.name;option.textContent=`${f.name} · ${f.group.name}`;$('selectedFeeling').appendChild(option)});
$('selectedFeeling').addEventListener('change',e=>{const f=all.find(x=>x.name===e.target.value);if(f)choose({...f,level:3})});$('intensity').addEventListener('input',e=>$('intensityLabel').textContent=`${e.target.value} / 10`);
function getEntries(){try{const data=JSON.parse(localStorage.getItem(entriesKey)||'[]');return Array.isArray(data)?data:[]}catch{return []}}
function setEntries(e){try{localStorage.setItem(entriesKey,JSON.stringify(e));return true}catch{$('journalNotice').textContent='Browser storage is unavailable. You can still use the emotion wheel.';return false}}

function renderInsights(items){
 const el=$('historyInsights');el.replaceChildren();el.hidden=!items.length;if(!items.length)return;
 const counts=new Map();items.forEach(e=>counts.set(e.feeling,(counts.get(e.feeling)||0)+1));
 const [common,count]=[...counts].sort((a,b)=>b[1]-a[1])[0];
 const h=document.createElement('h4');h.textContent='Your reflection snapshot';el.append(h);
 const grid=document.createElement('div');grid.className='insight-grid';
 const avg=(items.reduce((sum,e)=>sum+Number(e.intensity),0)/items.length).toFixed(1);
 [[items.length,'Check-ins'],[avg+'/10','Average intensity'],[common,count>1?'Noted '+count+' times':'Feeling noted']].forEach(([value,label])=>{
  const cell=document.createElement('div'),strong=document.createElement('strong'),small=document.createElement('span');
  strong.textContent=value;small.textContent=label;cell.append(strong,small);grid.append(cell)});
 el.append(grid);const p=document.createElement('p');p.textContent='These are summaries of your notes, not a mental-health assessment.';el.append(p);
}

function renderEntries(){const items=getEntries().filter(e=>e&&typeof e.feeling==='string'&&Number.isFinite(Number(e.intensity)));renderInsights(items);$('entryCount').textContent=`${items.length} ${items.length===1?'entry':'entries'}`;const list=$('historyList');list.replaceChildren();if(!items.length){const div=document.createElement('div');div.className='no-entries';div.textContent='Your first check-in will appear here. 🌿';list.append(div);return}items.forEach(e=>{const card=document.createElement('article');card.className='entry';const top=document.createElement('div');top.className='entry-top';const name=document.createElement('strong');name.textContent=e.feeling;const chip=document.createElement('span');chip.className='intensity-chip';chip.textContent=`${e.intensity}/10 intensity`;top.append(name,chip);const time=document.createElement('time');time.textContent=Number.isFinite(Date.parse(e.date))?new Date(e.date).toLocaleString():'Date unavailable';card.append(top,time);if(e.trigger){const p=document.createElement('p');p.textContent='What happened: '+e.trigger;card.append(p)}if(e.need){const p=document.createElement('p');p.textContent='What I need: '+e.need;card.append(p)}const remove=document.createElement('button');remove.textContent='Remove';remove.addEventListener('click',()=>{if(confirm('Remove this check-in?')){if(setEntries(getEntries().filter(x=>x.id!==e.id)))renderEntries()}});card.append(remove);list.append(card)})}
$('saveEntry').addEventListener('click',()=>{const feeling=$('selectedFeeling').value;if(!feeling){$('journalNotice').textContent='Please choose a feeling first.';return}const items=getEntries();items.unshift({id:globalThis.crypto?.randomUUID?.()||String(Date.now()),date:new Date().toISOString(),feeling,intensity:Number($('intensity').value),trigger:$('trigger').value.trim(),need:$('need').value.trim()});if(setEntries(items)){$('journalNotice').textContent='Your check-in was saved on this device. ✓';renderEntries()}});
$('clearForm').addEventListener('click',()=>{$('selectedFeeling').value='';$('intensity').value=5;$('intensityLabel').textContent='5 / 10';$('trigger').value='';$('need').value='';$('journalNotice').textContent=''});
$('deleteEntries').addEventListener('click',()=>{if(confirm('Permanently delete all check-ins from this browser?')){try{localStorage.removeItem(entriesKey);renderEntries();$('journalNotice').textContent='All local notes were deleted.'}catch{$('journalNotice').textContent='Deletion failed. Check browser storage settings.'}}});
$('exportEntries').addEventListener('click',()=>{const entries=getEntries();if(!entries.length){$('journalNotice').textContent='No check-ins to export yet.';return}const blob=new Blob([JSON.stringify(entries,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='emotion-compass-checkins.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)});
const themeKey='emotionCompassDark';try{if(localStorage.getItem(themeKey)==='yes')document.body.classList.add('dark')}catch{}$('themeToggle').setAttribute('aria-pressed',String(document.body.classList.contains('dark')));$('themeToggle').setAttribute('aria-label',document.body.classList.contains('dark')?'Switch to light mode':'Switch to dark mode');$('themeToggle').addEventListener('click',()=>{document.body.classList.toggle('dark');$('themeToggle').setAttribute('aria-pressed',String(document.body.classList.contains('dark')));$('themeToggle').setAttribute('aria-label',document.body.classList.contains('dark')?'Switch to light mode':'Switch to dark mode');try{localStorage.setItem(themeKey,document.body.classList.contains('dark')?'yes':'no')}catch{}});
drawWheel();renderEntries();
