// ======================================
// ELEMENTS
// ======================================

const intro = document.getElementById("intro");
const card = document.getElementById("card");

const openBtn = document.getElementById("openBtn");

const celebration = document.getElementById("celebration");

const bigName = document.getElementById("bigName");

const message = document.getElementById("message");

const trophy = document.getElementById("trophy");

const goldGlow = document.getElementById("goldGlow");

const shootingStar = document.getElementById("shootingStar");

const sparkles = document.getElementById("sparkles");

const confetti = document.getElementById("confetti");



// ======================================
// CREATE SOFT SPARKLES
// ======================================

for(let i=0;i<12;i++){

    const s=document.createElement("div");

    s.className="spark";

    s.innerHTML="✦";

    s.style.left=Math.random()*100+"vw";

    s.style.top=Math.random()*100+"vh";

    s.style.fontSize=(10+Math.random()*18)+"px";

    s.style.animationDelay=Math.random()*8+"s";

    sparkles.appendChild(s);

}



// ======================================
// BUTTON
// ======================================

openBtn.addEventListener("click",startCelebration);



// ======================================
// START
// ======================================

function startCelebration(){

    card.style.opacity="0";
    card.style.pointerEvents="none";

    setTimeout(()=>{

        card.style.display="none";

        celebration.classList.add("show");

        typeName();

    },700);

}



// ======================================
// TYPE NAME
// ======================================

const nameText="Hanoon ♡";

let index=0;

function typeName(){

    bigName.innerHTML="";

    const timer=setInterval(()=>{

        bigName.innerHTML+=nameText.charAt(index);

        index++;

        if(index===nameText.length){

            clearInterval(timer);

            shine();

        }

    },170);

}



// ======================================
// SHINE
// ======================================

function shine(){

    bigName.classList.add("shine");

    goldGlow.classList.add("active");

    trophy.classList.add("show");

    setTimeout(showMessage,900);

}

// ======================================
// SHOW MESSAGE
// ======================================

const lines = [

"Congratulations on your success. 💜",

"Every challenge made you stronger.",

"Every late night was worth it.",

"You believed in yourself...",

"And today you made it.",

"I'm truly proud of you.",

"May this be the first",

"of many beautiful achievements.",

"Keep shining,",

"keep goinnnnnnnnng,",

"Hanoon ♡"

];



function showMessage(){

    let i = 0;

    message.innerHTML = "";

    message.classList.add("show");

    const timer = setInterval(()=>{

        if(i >= lines.length){

            clearInterval(timer);

            startConfetti();

            return;

        }

        const p = document.createElement("p");

        p.textContent = lines[i];

        p.style.opacity = "0";

        p.style.transform = "translateY(20px)";

        p.style.transition = ".8s";

        message.appendChild(p);

        setTimeout(()=>{

            p.style.opacity = "1";

            p.style.transform = "translateY(0)";

        },80);

        i++;

    },700);

}



// ======================================
// CONFETTI
// ======================================

function startConfetti(){

    for(let i=0;i<80;i++){

        const c=document.createElement("div");

        c.innerHTML="✦";

        c.style.position="fixed";

        c.style.left=Math.random()*100+"vw";

        c.style.top="-20px";

        c.style.fontSize=(8+Math.random()*12)+"px";

        c.style.opacity=".25";

        c.style.color=Math.random()>0.5?"#ffffff":"#ffd76a";

        c.style.transition="4s linear";

        document.body.appendChild(c);

        setTimeout(()=>{
        c.style.transform =` translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 720}deg) `;

        },50);

        setTimeout(()=>{

            c.remove();

        },4500);

    }

    setTimeout(runStar,2500);

}



// ======================================
// SHOOTING STAR
// ======================================

function runStar(){

    shootingStar.classList.add("run");

}



// ======================================
// SMALL INTERACTION
// ======================================

document.addEventListener("mousemove",(e)=>{

    const glow=document.getElementById("backgroundGlow");

    glow.style.background=`

    radial-gradient(

    circle at ${e.clientX}px ${e.clientY}px,

    rgba(255,255,255,.28),

    transparent 22%

    ),

    radial-gradient(

    circle at top left,

    rgba(255,255,255,.6),

    transparent 35%

    ),

    radial-gradient(

    circle at bottom right,

    rgba(220,190,255,.35),

    transparent 40%

    )

    ;

`});