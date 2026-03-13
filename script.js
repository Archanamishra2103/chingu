const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userInput");
const typing = document.getElementById("typing");

let userName = "";

/* Conversation context */
let conversation = [
{
role:"system",
text:`You are CHINGU, a fun friendly best friend.
You chat casually like a real human friend.
Be supportive, humorous and curious.
Use emojis sometimes.`
}
];

/* Add message to chat */

function addMessage(text,type){

const msg=document.createElement("div");
msg.classList.add("message",type);
msg.innerText=text;

chatBox.appendChild(msg);
chatBox.scrollTop=chatBox.scrollHeight;

}

/* Friend personality replies */

function getLocalReply(userInput){

const msg=userInput.toLowerCase();

/* Detect name */

if(msg.includes("my name is")){
userName = userInput.split("is")[1].trim();
return `Nice to meet you ${userName}! 😎 I'm your Chingu now.`;
}

/* Greetings */

if(msg.includes("hello") || msg.includes("hi") || msg.includes("hey")){
const replies=[
`Hey ${userName || "bestie"}! What's up? 😄`,
`Hellooo! I was waiting for you 👀`,
`Hey hey! How's life going today?`
];
return randomReply(replies);
}

/* Asking AI status */

if(msg.includes("how are you")){
const replies=[
`I'm doing great! Talking to you makes my day better 😊`,
`I'm chilling 😎 What about you?`,
`Pretty good! What have you been up to today?`
];
return randomReply(replies);
}

/* Sad emotions */

if(msg.includes("sad") || msg.includes("bad") || msg.includes("upset")){
const replies=[
`Hey... I'm here for you ❤️ Want to talk about it?`,
`That sounds tough. I'm listening.`,
`You don't have to deal with it alone. Tell me what happened.`
];
return randomReply(replies);
}

/* Thank you */

if(msg.includes("thank")){
return `Anytime ${userName || "friend"}! That's what Chingu is for 🙌`;
}

/* Default replies */

const generic=[
`That's interesting 👀 tell me more.`,
`Hmm I like where this conversation is going 😌`,
`Wait wait... explain that again 😄`,
`I'm curious now... what happened next?`,
`You always bring interesting topics!`
];

return randomReply(generic);

}

/* Random reply helper */

function randomReply(arr){
return arr[Math.floor(Math.random()*arr.length)];
}

/* Send message */

function sendMessage(){

const text=input.value.trim();
if(!text) return;

addMessage(text,"user");
input.value="";

conversation.push({
role:"user",
text:text
});

/* typing animation */

typing.style.display="block";

/* human-like delay */

const delay = 800 + Math.random()*1200;

setTimeout(()=>{

typing.style.display="none";

const reply=getLocalReply(text);

addMessage(reply,"ai");

conversation.push({
role:"assistant",
text:reply
});

},delay);

}

/* Enter key support */

input.addEventListener("keypress",e=>{
if(e.key==="Enter") sendMessage();
});