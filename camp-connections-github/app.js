const screen = document.querySelector('#screen'), notice = document.querySelector('#notice');
const colors = ['#f9df75','#a9d994','#a9c9ef','#d3b5eb'];
const key = 'campConnectionsStaticV1';
let state = null, selected = [];
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const msg = (s='') => {notice.textContent=s;};
function save(){localStorage.setItem(key,JSON.stringify(state));}
function time(ms){let s=Math.max(0,Math.floor(ms/1000));return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;}
function elapsed(){return state ? (state.finished||Date.now())-state.started : 0;}
function tick(){let el=document.querySelector('#clock');if(el)el.textContent=time(elapsed());}
setInterval(tick,250);
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function boardWords(stage){return shuffle(PUZZLES[stage].flatMap(g=>g[1]));}
function startScreen(){screen.innerHTML=`<h2>Start your race</h2><p>Enter your team name. The timer starts when you press Start. Use one phone for your team.</p><form id="start"><label for="team">Team name</label><input id="team" maxlength="40" required placeholder="e.g. Green Team"><button class="full">Start race</button></form><p class="muted">Find four groups of four in each game. Read the digits in yellow, green, blue, purple order to get the next password. The clock keeps running between games.</p>`;
 document.querySelector('#start').onsubmit=e=>{e.preventDefault();let team=document.querySelector('#team').value.trim();if(!team)return;state={team,started:Date.now(),finished:null,stage:0,solved:[],mistakes:0,words:boardWords(0)};save();render();};}
function render(){msg();if(!state)return startScreen();let s=state;
let head=`<div class="timer"><span>${esc(s.team)}</span><strong id="clock">${time(elapsed())}</strong></div>`;
if(s.finished){screen.innerHTML=head+`<h2>Race complete!</h2><p>Recorded time: <strong>${time(elapsed())}</strong></p><p>Show this screen to the race official.</p>`;return;}
if(s.stage===3){screen.innerHTML=head+`<h2>Unlock your hoop</h2><p>Your lock combination:</p><div class="code">${PUZZLES[2].map(g=>g[2]).join('')}</div><p>Press the button only after opening the lock.</p><button id="finish" class="full">Hoop unlocked · Stop timer</button>`;document.querySelector('#finish').onclick=()=>{s.finished=Date.now();save();render();};return;}
let groups=PUZZLES[s.stage];let solved=s.solved.slice().sort((a,b)=>a-b).map(i=>`<div class="solved" style="background:${colors[i]}">${esc(groups[i][0])} · ${groups[i][2]}<small>${groups[i][1].map(esc).join(' · ')}</small></div>`).join('');
if(s.solved.length===4){screen.innerHTML=head+`<h2>Game ${s.stage+1} complete</h2>${solved}<p>Enter the four digits in color order to continue.</p><form id="advance"><label for="pass">Four-digit password</label><input id="pass" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off"><button class="full">Continue</button></form>`;document.querySelector('#advance').onsubmit=e=>{e.preventDefault();if(document.querySelector('#pass').value!==groups.map(g=>g[2]).join(''))return msg('Incorrect password. Try again.');s.stage++;s.solved=[];s.mistakes=0;s.words=s.stage<3?boardWords(s.stage):[];selected=[];save();render();};return;}
let remaining=s.words.filter(w=>!s.solved.some(i=>groups[i][1].includes(w)));
screen.innerHTML=head+`<h2>Game ${s.stage+1} of 3</h2><p class="muted">Find four groups of four. Wrong guesses: ${s.mistakes}. No guess limit.</p>${solved}<div class="tiles">${remaining.map(w=>`<button class="tile ${selected.includes(w)?'selected':''}" data-word="${esc(w)}" aria-pressed="${selected.includes(w)}">${esc(w)}</button>`).join('')}</div><div class="actions"><button id="shuffle" class="secondary">Shuffle</button><button id="clear" class="secondary">Clear</button><button id="submit" ${selected.length!==4?'disabled':''}>Submit</button></div>`;
screen.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{let w=b.dataset.word;if(selected.includes(w))selected=selected.filter(x=>x!==w);else if(selected.length<4)selected.push(w);render();});
document.querySelector('#clear').onclick=()=>{selected=[];render();};document.querySelector('#shuffle').onclick=()=>{shuffle(s.words);save();render();};
document.querySelector('#submit').onclick=()=>{let i=groups.findIndex((g,i)=>!s.solved.includes(i)&&g[1].every(w=>selected.includes(w)));selected=[];if(i<0)s.mistakes++;else s.solved.push(i);save();render();if(i<0)msg('Not a group. Try again.');};}
try{state=JSON.parse(localStorage.getItem(key)||'null');}catch(e){state=null;}render();
