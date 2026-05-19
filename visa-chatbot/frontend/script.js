let leadStep = 0;

let leadData = {
  name:"",
  country:"",
  visa:"",
  contact:""
};

const sendBtn = document.getElementById("send-btn");

const chatBox = document.getElementById("chat-box");

const userInput = document.getElementById("user-input");

const typing = document.getElementById("typing");

const consultBtn =
document.getElementById("consult-btn");

/* Send Message */

async function sendMessage(){

  const text = userInput.value.trim();

  if(text === "") return;

  /* Lead Capture Logic */

  if(leadStep === 1){

    leadData.name = text;

    leadStep = 2;

    addBotMessage(
      "Which country are you planning to visit?"
    );

    userInput.value = "";

    return;
  }

  if(leadStep === 2){

    leadData.country = text;

    leadStep = 3;

    addBotMessage(
      "What type of visa are you applying for?"
    );

    userInput.value = "";

    return;
  }

  if(leadStep === 3){

    leadData.visa = text;

    leadStep = 4;

    addBotMessage(
      "Please share your phone number or email."
    );

    userInput.value = "";

    return;
  }

  if(leadStep === 4){

    leadData.contact = text;

    leadStep = 0;

    addBotMessage(
      `Thank you ${leadData.name}! Our visa experts will contact you shortly.`
    );

    console.log(leadData);

    userInput.value = "";

    return;
  }

  /* User Message */

  const userMessage = document.createElement("div");

  userMessage.classList.add(
    "message",
    "user-message"
  );

  userMessage.innerText = text;

  chatBox.appendChild(userMessage);

  userInput.value = "";

  scrollBottom();

  /* Show Typing */

  typing.style.display = "block";

  try{

    const response = await fetch(
      "http://127.0.0.1:5000/chat",
      {
        method:"POST",

        headers:{
          "Content-Type":"application/json"
        },

        body:JSON.stringify({
          message:text
        })
      }
    );

    const data = await response.json();

    typing.style.display = "none";

    /* Bot Message */

    const botMessage = document.createElement("div");

    botMessage.classList.add(
      "message",
      "bot-message",
      "ai-formatted"
    );

    let formattedReply = data.reply

/* Force every bullet to new line */
.replace(/•/g,"\n•")

/* Remove first accidental line break */
.replace(/^\n/,"")

.trim();

botMessage.innerText =
formattedReply;

    chatBox.appendChild(botMessage);

    scrollBottom();

  }

  catch(error){

    typing.style.display = "none";

    const errorMessage = document.createElement("div");

    errorMessage.classList.add(
      "message",
      "bot-message"
    );

    errorMessage.innerHTML =
      "Connection error. Please try again.";

    chatBox.appendChild(errorMessage);

    scrollBottom();
  }

}

/* Scroll Bottom */

function scrollBottom(){

  chatBox.scrollTo({
    top:chatBox.scrollHeight,
    behavior:"smooth"
  });

}

/* Add Bot Message */

function addBotMessage(text){

  const botMessage = document.createElement("div");

  botMessage.classList.add(
    "message",
    "bot-message"
  );

  botMessage.innerHTML = text;

  chatBox.appendChild(botMessage);

  scrollBottom();
}

/* Send Button */

sendBtn.addEventListener(
  "click",
  sendMessage
);

/* Enter Key */

userInput.addEventListener(
  "keypress",
  function(e){

    if(e.key === "Enter"){
      sendMessage();
    }

  }
);

/* Consultation Button */

consultBtn.addEventListener(
  "click",
  function(){

    leadStep = 1;

    addBotMessage(
      "Great! Let's begin your consultation request. What is your full name?"
    );

  }
);

/* Quick Buttons */

document.querySelectorAll(".visa-btn")
.forEach(button => {

  button.addEventListener(
    "click",
    function(){

      const buttonText =
this.querySelector("strong").innerText +
" " +
this.querySelector("p").innerText;

userInput.value = buttonText;

      sendMessage();
    }
  );

});

/* Draggable WhatsApp */

const floatingWhatsapp =
document.getElementById(
  "floating-whatsapp"
);

let isDragging = false;

let startX, startY;

floatingWhatsapp.addEventListener(
  "mousedown",
  (e) => {

    isDragging = true;

    startX =
      e.clientX -
      floatingWhatsapp.offsetLeft;

    startY =
      e.clientY -
      floatingWhatsapp.offsetTop;

    floatingWhatsapp.style.cursor =
      "grabbing";

    e.preventDefault();
  }
);

document.addEventListener(
  "mousemove",
  (e) => {

    if(!isDragging) return;

    floatingWhatsapp.style.left =
      `${e.clientX - startX}px`;

    floatingWhatsapp.style.top =
      `${e.clientY - startY}px`;

    floatingWhatsapp.style.right =
      "auto";
  }
);

document.addEventListener(
  "mouseup",
  () => {

    isDragging = false;

    floatingWhatsapp.style.cursor =
      "grab";
  }
);