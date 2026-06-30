const complimentBtn=document.getElementById("complimentBtn");
const roastBtn=document.getElementById("roastBtn");
const secretBtn=document.getElementById("secretBtn");
const message=document.getElementById("message");
const input=document.getElementById("name");
const surpriseAudio=new Audio("assets/audio/suprise.mp4");

const compliments=[

    "🌟 You're smarter than Google!",

    "😂 You deserve free pizza today!",

    "🚀 Future CEO detected!",

    "🔥 Your coding skills are leveling up!",

    "😎 You're officially awesome!",

    "💻 JavaScript likes you today!",

    "🎉 Someone is going to smile because of you today!",

    "👑 You dropped this... your crown!"
];
const roasts=[
    "😂 Your WiFi works harder than you!",

"🤣 Even your calculator gets confused by you!",

"😜 Loading... Brain not found!",

"🍕 Stop coding... Go eat pizza first!",

"😂 CTRL + Z can't undo your laziness!",

"😎 Error 404 : Motivation Not Found!",

"🤣 Your keyboard deserves a vacation!"
];

function showRandomMessage(messageArray){
    let userName=input.value;
    const randomIndex=Math.floor(Math.random()*messageArray.length);
    const randomMessage=messageArray[randomIndex];
    message.innerHTML="Hello " + userName +
    " 👋 <br><br>" +
    randomMessage;

}

complimentBtn.addEventListener("click",function(){
    showRandomMessage(compliments);
});

roastBtn.addEventListener("click",function(){
    showRandomMessage(roasts);
});
secretBtn.addEventListener("click",function(){
    surpriseAudio.currentTime=0;
    surpriseAudio.play();


    document.body.classList.add("party");
    secretBtn.classList.add("shake");
    message.innerHTML="🔓 Unlocking Secret...";
    setTimeout(function(){
        message.innerHTML= "😂 HAHA! I knew you'd click the Secret Button!";
        document.body.classList.remove("party");

    },2000);
    setTimeout(function(){
        secretBtn.classList.remove("shake");
    },500)
   
    
});