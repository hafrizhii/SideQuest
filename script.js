const btn = document.getElementById("startBtn");
const gameArea = document.getElementById("gameArea");

btn.addEventListener("click", startQuest);

function startQuest() {

btn.disabled = true;

const logs = [
"🔍 Searching database...",
"📂 Checking anonymous records...",
"🧩 Looking for suspicious clues...",
"📅 Comparing timeline data...",
"⚠️ ERROR 404 : Reveal progression missing",
"🔄 Attempting recovery...",
"💌 Loading forgotten promises...",
"🕵️ Tracking anonymous activity...",
"🤨 Multiple clues found...",
"📍 All clues point to one person...",
"🔄 Re-running investigation...",
"🤔 Same result again...",
"🚨 This is getting suspicious."
];

let i = 0;

const interval = setInterval(() => {

if (i < logs.length) {

const div = document.createElement("div");

div.className = "log";
div.innerText = logs[i];

gameArea.appendChild(div);

div.scrollIntoView({
behavior: "smooth"
});

i++;

} else {

clearInterval(interval);
showChoices();

}

}, 1000);

}

function showChoices() {

const section = document.createElement("div");

section.innerHTML = `
<div class="choice-grid">

<button class="choice-btn" id="suspects">
🕵️ Check Suspects
</button>

<button class="choice-btn" id="evidence">
📂 Open Evidence
</button>

<button class="choice-btn" id="note">
💌 Read Hidden Note
</button>

</div>

<div id="clues"></div>
`;

gameArea.appendChild(section);

let opened = 0;

document.getElementById("suspects").onclick = function () {

this.disabled = true;

addClue(`
🕵️ SUSPECT LIST

<br><br>

1. Random stranger ❌

<br><br>

2. Secret government agent ❌

<br><br>

3. Professional ghoster ❌

<br><br>

4. Someone who said
"I'll reveal soon"
and then vanished for months... 🤨
`);

checkOpened();

};

document.getElementById("evidence").onclick = function () {

this.disabled = true;

addClue(`
📂 EVIDENCE FOUND

<br><br>

• Anonymous messages

<br><br>

• Excessive overthinking

<br><br>

• Delayed quest completion

<br><br>

• Extremely suspicious timing
`);

checkOpened();

};

document.getElementById("note").onclick = function () {

this.disabled = true;

addClue(`
💌 HIDDEN NOTE

<br><br>

"Sorry this reveal took way longer than intended."

<br><br>

System analysis suggests:

<br><br>

The sender was probably nervous.
`);

checkOpened();

};

function checkOpened() {

opened++;

if (opened === 3) {

const revealBtn = document.createElement("button");

revealBtn.innerHTML = "⚔️ Reveal Final Boss";
revealBtn.style.marginTop = "15px";

revealBtn.onclick = revealIdentity;

section.appendChild(revealBtn);

}

}

}

function addClue(text) {

const clues = document.getElementById("clues");

const box = document.createElement("div");

box.className = "clue-box";
box.innerHTML = text;

clues.appendChild(box);

}

function revealIdentity() {

const final = document.createElement("div");

final.className = "final";

final.innerHTML = `
🎯 INVESTIGATION COMPLETE

<br><br>

After checking every clue...

<br>

Reviewing every record...

<br>

And spending a completely unreasonable amount of time on this side quest...

<div class="big-reveal">

THE PERSON<br>
CURRENTLY TALKING<br>
TO YOU!

</div>

<div class="reveal-message">

━━━━━━━━━━

<br><br>

Thank you for surviving months of anonymous nonsense

<br>

long enough to reach this reveal screen.

<br><br>

Turns out patience was the real achievement.

<br><br>

━━━━━━━━━━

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

✅ SIDE QUEST CLEARED

</div>
`;

gameArea.appendChild(final);

final.scrollIntoView({
behavior: "smooth"
});

}