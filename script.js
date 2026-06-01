const btn = document.getElementById("startBtn");
const gameArea = document.getElementById("gameArea");

btn.addEventListener("click", startQuest);

function startQuest(){

btn.disabled = true;

const logs = [
"🔒 Verifying confidentiality agreement...",
"📂 Accessing anonymous archives...",
"🧩 Loading old conversations...",
"📅 Restoring timeline data...",
"💌 Recovering forgotten messages...",
"🕵️ Searching for suspect profile...",
"🎂 Detecting birthday side events...",
"🚨 Investigation ready."
];

let i = 0;

const interval = setInterval(()=>{

if(i < logs.length){

const div = document.createElement("div");

div.className = "log";
div.innerText = logs[i];

gameArea.appendChild(div);

div.scrollIntoView({
behavior:"smooth"
});

i++;

}else{

clearInterval(interval);
startQuestions();

}

},900);

}

const questions = [

{
question:"💬 Did the suspect randomly ask a lot of questions for absolutely no reason?",
clue:"✅ Behavior Match Found"
},

{
question:"💸 Did the suspect ever ask for money, gift cards, or cryptocurrency?",
clue:"❌ Scam Behavior Not Detected"
},

{
question:"💌 Did the suspect disappear and then come back like nothing happened?",
clue:"✅ Timeline Confirmed"
},

{
question:"🎂 Did the suspect successfully complete the Birthday Quest on March 14 at 00:14?",
clue:"✅ Birthday Event Located"
},

{
question:"🏃 Did the suspect immediately reveal their identity within the first week?",
clue:"❌ Historical Records Disagree"
},

{
question:"🔒 Did the suspect insist this side quest should stay between the two players?",
clue:"✅ Confidentiality Rule Verified"
}

];

let currentQuestion = 0;

function startQuestions(){

const intro = document.createElement("div");

intro.className = "clue-box";

intro.innerHTML = `
🔒 CONFIDENTIAL QUEST

<br><br>

Before accessing the final file...

<br><br>

Please answer the following investigation questions.

<br><br>

<b>Quest Rule:</b>

Keep this reveal between us.
`;

gameArea.appendChild(intro);

showQuestion();

}

function showQuestion(){

if(currentQuestion >= questions.length){

showRevealButton();
return;

}

const q = questions[currentQuestion];

const box = document.createElement("div");

box.className = "clue-box";

box.innerHTML = `
<b>Question ${currentQuestion + 1}/${questions.length}</b>

<br><br>

${q.question}

<br><br>

<div class="choice-grid">

<button class="choice-btn yesBtn">
✅ Yes
</button>

<button class="choice-btn noBtn">
❌ No
</button>

</div>
`;

gameArea.appendChild(box);

box.scrollIntoView({
behavior:"smooth"
});

box.querySelector(".yesBtn").onclick = ()=>{
answerQuestion(q.clue);
box.querySelector(".yesBtn").disabled = true;
box.querySelector(".noBtn").disabled = true;
};

box.querySelector(".noBtn").onclick = ()=>{
answerQuestion(q.clue);
box.querySelector(".yesBtn").disabled = true;
box.querySelector(".noBtn").disabled = true;
};

}

function answerQuestion(result){

const response = document.createElement("div");

response.className = "clue-box";

response.innerHTML = `
🧩 System Response

<br><br>

${result}
`;

gameArea.appendChild(response);

currentQuestion++;

setTimeout(()=>{

showQuestion();

},700);

}

function showRevealButton(){

const finalBox = document.createElement("div");

finalBox.className = "clue-box";

finalBox.innerHTML = `
📂 Investigation Complete

<br><br>

All answers processed.

<br><br>

Final suspect file unlocked.
`;

gameArea.appendChild(finalBox);

const revealBtn = document.createElement("button");

revealBtn.innerHTML = "⚔️ Reveal Final Boss";

revealBtn.style.marginTop = "15px";

revealBtn.onclick = revealIdentity;

gameArea.appendChild(revealBtn);

}

function revealIdentity(){

const final = document.createElement("div");

final.className = "final";

final.innerHTML = `

🎯 INVESTIGATION COMPLETE

<br><br>

All clues reviewed.

<br>

All records checked.

<br>

Investigation concluded.

<div class="big-reveal">

THE PERSON<br>
CURRENTLY TALKING<br>
TO YOU!

</div>

<div class="reveal-message">

After several months,

a delayed reveal,

and a completely unnecessary amount of overthinking...

<br><br>

thank you for staying patient

until the end of this quest.

</div>

<div class="reward">

🏆 Rewards Unlocked

<br>

━━━━━━━━━━

<br>

+999 Courage

<br>

+1 Identity Revealed

<br>

+Side Quest Completed

<br>

+A Long-Awaited Answer

<br><br>

✨ Bonus Effect:
No more wondering who it was.

</div>

<div class="quest-complete">

✅ QUEST STATUS : FINALLY CONTINUED

</div>

<div class="reveal-message" style="margin-top:18px">

∧＿∧

<br>

(｡･ω･｡)

<br><br>

Quest Complete.

</div>

`;

gameArea.appendChild(final);

final.scrollIntoView({
behavior:"smooth"
});

}