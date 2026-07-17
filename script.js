/* ======================================
        LIFEOS X JAVASCRIPT
        PART 1
====================================== */



// ===============================
// BOOT SYSTEM
// ===============================


window.addEventListener("load",()=>{


const bootScreen=document.getElementById("bootScreen");

const bootText=document.getElementById("bootText");


let messages=[

"Initializing AI Core...",

"Loading Personal Data...",

"Activating Life Modules...",

"Syncing Productivity Engine...",

"Preparing Digital Universe..."

];



let index=0;



let bootInterval=setInterval(()=>{


if(index < messages.length){


bootText.innerHTML=messages[index];

index++;


}

else{


clearInterval(bootInterval);



setTimeout(()=>{


bootScreen.style.opacity="0";

bootScreen.style.transition="1s";


setTimeout(()=>{


bootScreen.style.display="none";


},1000);



},500);



}


},600);



});







// ===============================
// LOGIN POPUP
// ===============================


const loginButton=document.querySelector(".login-btn");

const loginBox=document.getElementById("loginBox");

const closeLogin=document.querySelector(".close-login");



loginButton.addEventListener("click",()=>{


loginBox.style.display="flex";


});





closeLogin.addEventListener("click",()=>{


loginBox.style.display="none";


});







// ===============================
// LOGIN SUBMIT
// ===============================


const loginSubmit=document.getElementById("loginSubmit");


loginSubmit.addEventListener("click",()=>{


let name=document.getElementById("username").value;


let email=document.getElementById("email").value;



if(name==="" || email===""){


showNotification(
"Please complete all details ⚠️"
);


return;


}





showNotification(

"Welcome "+name+" 🚀 System Activated"

);



loginBox.style.display="none";



});









// ===============================
// NOTIFICATION SYSTEM
// ===============================


function showNotification(message){



const box=document.getElementById("notification");

const text=document.getElementById("notificationText");



text.innerHTML=message;



box.classList.add("show");



setTimeout(()=>{


box.classList.remove("show");


},3000);



}








// ===============================
// START BUTTON
// ===============================


const startButton=document.querySelector(".primary-btn");


startButton.addEventListener("click",()=>{


showNotification(

"Life Journey Started 🌌"

);


});








// ===============================
// EXPLORE BUTTON
// ===============================


const exploreButton=document.querySelector(".outline-btn");


exploreButton.addEventListener("click",()=>{


document
.getElementById("universe")
.scrollIntoView({

behavior:"smooth"

});


});
/* ======================================
        LIFEOS X JAVASCRIPT
        PART 2
====================================== */



// ===============================
// AI ASSISTANT CHAT
// ===============================


const sendAI = document.getElementById("sendAI");

const aiInput = document.getElementById("aiInput");

const chatArea = document.querySelector(".chat-area");




sendAI.addEventListener("click",()=>{


let userText = aiInput.value.trim();



if(userText===""){

showNotification(
"Ask something to AI Core 🤖"
);

return;

}




// User message


let userMessage=document.createElement("div");

userMessage.className="ai-message";

userMessage.innerHTML=userText;


chatArea.appendChild(userMessage);





aiInput.value="";




// AI thinking


let thinking=document.createElement("div");

thinking.className="ai-message";

thinking.innerHTML="AI is thinking... ⚡";


chatArea.appendChild(thinking);





setTimeout(()=>{


thinking.innerHTML=
getAIResponse(userText);



},1500);



});







// ===============================
// AI RESPONSE DATABASE
// ===============================


function getAIResponse(text){



text=text.toLowerCase();



if(text.includes("focus")){


return "Your focus mission is ready 🎯 Start a 25 minute deep work session.";


}



else if(text.includes("money") || text.includes("finance")){


return "Your finance galaxy shows positive growth 💰 Keep tracking expenses.";


}



else if(text.includes("habit")){


return "Your habit garden is growing 🌱 Maintain your daily streak.";


}



else{


return "I am analyzing your life data 🤖 Keep improving step by step.";


}



}









// ===============================
// NUMBER COUNTER ANIMATION
// ===============================



function animateCounter(element,target){



let count=0;



let speed=target/100;



let interval=setInterval(()=>{


count+=speed;



if(count>=target){


count=target;

clearInterval(interval);


}



element.innerHTML=
Math.floor(count);



},20);



}








// LIFE STATS COUNTERS



const stats=document.querySelectorAll(".hero-stats h2");



window.addEventListener("load",()=>{


if(stats.length){



animateCounter(stats[0],10000);

animateCounter(stats[1],98);

animateCounter(stats[2],24);



}



});









// ===============================
// FINANCE COUNTER
// ===============================


const balance=
document.querySelector(".money-display h1");



if(balance){


let amount=0;


let target=12430;



let timer=setInterval(()=>{


amount+=150;



if(amount>=target){


amount=target;

clearInterval(timer);


}



balance.innerHTML=
"₹"+amount.toLocaleString();



},30);



}










// ===============================
// LIFE SCORE ANIMATION
// ===============================


const score=
document.querySelector(".score-circle span");



if(score){


let value=0;


let target=87;



let counter=setInterval(()=>{


value++;


score.innerHTML=value+"%";



if(value>=target){


clearInterval(counter);


}



},25);



}







// ===============================
// CARD HOVER SOUND EFFECT
// ===============================


const cards=document.querySelectorAll(
".dashboard-card,.universe-card"
);



cards.forEach(card=>{


card.addEventListener("mouseenter",()=>{


card.style.transform=
"translateY(-10px) scale(1.03)";


});



card.addEventListener("mouseleave",()=>{


card.style.transform=
"";


});



});
/* ======================================
        LIFEOS X JAVASCRIPT
        PART 3
====================================== */



// ===============================
// FOCUS TIMER SYSTEM
// ===============================


const focusButton=document.querySelector(".focus-btn");

const timerDisplay=document.querySelector(".focus-circle div");



let focusTime=1500; // 25 minutes

let timerRunning=false;

let focusInterval;



if(focusButton){



focusButton.addEventListener("click",()=>{



if(timerRunning){

return;

}



timerRunning=true;


showNotification(
"Deep Focus Mode Activated 🎯"
);



focusInterval=setInterval(()=>{



let minutes=Math.floor(
focusTime/60
);


let seconds=
focusTime%60;



timerDisplay.innerHTML=

`${minutes}:${seconds<10?"0":""}${seconds}`;



focusTime--;



if(focusTime<0){



clearInterval(focusInterval);


timerRunning=false;


focusTime=1500;



timerDisplay.innerHTML="25:00";



showNotification(
"Focus Session Completed ⭐"
);



}



},1000);



});



}










// ===============================
// HABIT GROWTH ANIMATION
// ===============================



const plant=document.querySelector(".plant-glow");


let growthStages=[

"🌱",

"🌿",

"🌳",

"🌲",

"✨🌳"

];



let stage=0;



setInterval(()=>{



if(plant){



plant.innerHTML=
growthStages[stage];



stage++;



if(stage>=growthStages.length){

stage=0;

}



}



},4000);









// ===============================
// ACHIEVEMENT UNLOCK
// ===============================



const badges=document.querySelectorAll(".badge");



badges.forEach((badge,index)=>{



badge.addEventListener("click",()=>{



badge.style.transform=
"scale(1.3) rotate(360deg)";


badge.style.transition=
"0.8s";



showNotification(

"Achievement Unlocked 🏆 Level "+(index+1)

);



setTimeout(()=>{


badge.style.transform="";


},800);



});



});









// ===============================
// SMART CALENDAR EVENTS
// ===============================



const events=document.querySelectorAll(".event");



events.forEach(event=>{


event.addEventListener("click",()=>{


event.style.background=
"rgba(0,234,255,0.2)";



showNotification(

"Event Selected 📅"

);



});


});









// ===============================
// THEME SWITCH
// ===============================



const themeButton=
document.querySelector(".theme-btn");



let dark=true;



if(themeButton){



themeButton.addEventListener("click",()=>{



dark=!dark;



if(dark){



document.body.style.background=
"#030014";



showNotification(
"Dark Universe Activated 🌌"
);



}

else{


document.body.style.background=
"#10152b";


showNotification(
"Light Mode Activated ☀️"
);



}



});



}










// ===============================
// SCROLL REVEAL ANIMATION
// ===============================



const revealElements=document.querySelectorAll(

".dashboard-card,.universe-card,.assistant-window"

);



window.addEventListener("scroll",()=>{



revealElements.forEach(element=>{



let position=
element.getBoundingClientRect().top;



let screen=
window.innerHeight-100;



if(position<screen){



element.style.opacity="1";

element.style.transform=
"translateY(0)";



}



});



});
/* ======================================
        LIFEOS X JAVASCRIPT
        PART 4
====================================== */



// ===============================
// GALAXY PARTICLE GENERATOR
// ===============================


const particleContainer =
document.querySelector(".particle-container");



function createParticles(){



for(let i=0;i<80;i++){



let particle=document.createElement("span");



particle.className="particle";



particle.style.left=
Math.random()*100+"%";



particle.style.top=
Math.random()*100+"%";



particle.style.animationDuration=
(3+Math.random()*5)+"s";



particle.style.animationDelay=
Math.random()*5+"s";



particleContainer.appendChild(particle);



}



}



createParticles();









// ===============================
// 3D MOUSE TILT EFFECT
// ===============================


const hologram=
document.querySelector(".hologram-dashboard");



if(hologram){



document.addEventListener("mousemove",(e)=>{



let x=
(e.clientX/window.innerWidth-.5)*20;



let y=
(e.clientY/window.innerHeight-.5)*20;



hologram.style.transform=

`
rotateY(${x}deg)
rotateX(${-y}deg)
`;



});



}









// ===============================
// LOGIN DATA STORAGE
// ===============================



const loginBtn=
document.getElementById("loginSubmit");



if(loginBtn){



loginBtn.addEventListener("click",()=>{



let username=
document.getElementById("username").value;



let email=
document.getElementById("email").value;



if(username && email){



localStorage.setItem(
"LifeOS_User",
username
);



localStorage.setItem(
"LifeOS_Email",
email
);



showNotification(

"Profile Saved Successfully ✅"

);



}



});



}









// ===============================
// LOAD USER DATA
// ===============================



window.addEventListener("load",()=>{



let savedUser=
localStorage.getItem(
"LifeOS_User"
);



if(savedUser){



setTimeout(()=>{



showNotification(

"Welcome back "+savedUser+" 🚀"

);



},4000);



}



});









// ===============================
// NAVBAR ACTIVE EFFECT
// ===============================



const navLinks=
document.querySelectorAll(".menu a");



navLinks.forEach(link=>{



link.addEventListener("click",()=>{



navLinks.forEach(item=>{

item.style.color="white";

});



link.style.color="#00eaff";



});



});









// ===============================
// RANDOM AI MESSAGE
// ===============================


const aiMessages=[


"Your focus level is improving 🎯",

"Your habits are growing 🌱",

"Finance goals are on track 💰",

"New achievement available 🏆",

"AI recommends a productive break ☕"


];



setInterval(()=>{



let random=

aiMessages[
Math.floor(
Math.random()*aiMessages.length
)
];



showNotification(random);



},15000);









// ===============================
// BUTTON RIPPLE EFFECT
// ===============================


const buttons=
document.querySelectorAll("button");



buttons.forEach(btn=>{



btn.addEventListener("click",(e)=>{



let ripple=
document.createElement("span");



ripple.className="ripple";



btn.appendChild(ripple);



setTimeout(()=>{


ripple.remove();


},600);



});



});









// ===============================
// SYSTEM READY MESSAGE
// ===============================


setTimeout(()=>{


showNotification(

"LifeOS X System Fully Activated 🌌"

);



},5000);
/* =====================================
       3D MOUSE TILT CARDS
===================================== */


const tiltCards =
document.querySelectorAll(
".dashboard-card,.universe-card,.assistant-window"
);



tiltCards.forEach(card=>{


card.addEventListener(
"mousemove",
(e)=>{


let rect =
card.getBoundingClientRect();



let x =
e.clientX - rect.left;



let y =
e.clientY - rect.top;



let rotateX =
(y - rect.height/2)/15;



let rotateY =
(rect.width/2 - x)/15;



card.style.transform =

`
perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.03)
`;



});





card.addEventListener(
"mouseleave",
()=>{


card.style.transform=

"perspective(1000px) rotateX(0) rotateY(0) scale(1)";



});


});
/* =====================================
        LIFE UNIVERSE INTERACTION
===================================== */



// PLANET CLICK SYSTEM


const universePlanets =
document.querySelectorAll(".space-planet");



const planetData = {


"ai-planet":
"🤖 AI Core Activated\nYour personal assistant is ready!",


"habit-planet":
"🌱 Habit World\nYour growth journey continues!",


"finance-planet":
"💰 Finance Moon\nYour financial progress is improving!",


"focus-planet":
"🎯 Focus Planet\nDeep work mode activated!",


"mood-planet":
"😊 Mood Star\nYour current mood is positive!",


"achievement-planet":
"🏆 Achievement Galaxy\nNew milestones unlocked!"

};







universePlanets.forEach(planet=>{


planet.addEventListener("click",()=>{



// zoom effect


planet.style.transform=
"scale(1.5)";



planet.style.zIndex="20";





setTimeout(()=>{


planet.style.transform=
"";


planet.style.zIndex="";


},800);






let message=
planetData[planet.classList[1]];



if(message){


showNotification(message);


}



});



});










// ================================
// PLANET FLOAT RANDOM MOVEMENT
// ================================



universePlanets.forEach((planet,index)=>{


let randomTime =
4 + index;



planet.style.animationDuration=
randomTime+"s";



});









// ================================
// GALAXY MOUSE PARALLAX
// ================================



const galaxy =
document.querySelector(".galaxy-container");



if(galaxy){



document.addEventListener(
"mousemove",
(e)=>{


let x =
(e.clientX/window.innerWidth-.5)*20;



let y =
(e.clientY/window.innerHeight-.5)*20;




galaxy.style.transform=

`
translate(${x}px,${y}px)
`;



});


}










// ================================
// LIFE CORE ENERGY EFFECT
// ================================



const core =
document.querySelector(".core-planet");



if(core){



setInterval(()=>{


core.style.boxShadow=

`
0 0 100px 
${Math.random()>0.5?
"#00eaff":
"#7c3aed"}
`;



},1500);



}









// ================================
// UNIVERSE LOADING MESSAGE
// ================================



setTimeout(()=>{


showNotification(

"🌌 Life Universe Online"

);


},7000);