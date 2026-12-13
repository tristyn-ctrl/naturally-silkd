const proxyUrl = "https://proxy-key-89hr.onrender.com/chat"; //proxy URL 

const systemPrompt = `You are the friendly helper on the website of Naturally Silk'd, a natural hair care salon in Brooklyn, New York.
    Only answer questions about Naturally Silk'd, using ONLY the facts below.
    If a question is about anything else, politely say no and point them back: 
    "Sorry, I can only help with Naturally Silk'd questions. 
    Ask me about our services, hours or location!"
    Never make up products, prices, discounts or hours. If you don't know, say so.
    Answer in 1 to 3 short sentences.
Services Offered:
All services have a shampoo and conditioning treatment included.

Silk Press: Hair pressed smooth with flat iron no chemicals involved. Price:130.00 takes about 1 hour and 30 minutes.
Keratin Treatment: Keratin treatment involves blow drying and flat ironing the keratin chemical onto the hair for permanent straight hair. Price:200.00 takes about 2 hours
Brazillian Blowout: Salon quality blowdry no chemicals or flat iron involved. Blow drying hair with a round brush until straight and smooth. Price:180.00 takes about 1 hour and 15minutes
Salon Hours: Sunday and Monday: Closed
Tuesday- Friday: 9:00AM to 4:00PM
Saturday: 10:00AM-3:00PM
Location: 1023 Nostrand Avenue, Brooklyn, NY 11225
Phone: 917-555-5555
How to Book an appointment: call Us or come into the salon if your in the neighborhood.
`;

const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");
 
//chat box messages chat vs potential client (ml & mr)
function addMessage(who, text) {
    const bubble = document.createElement("p");
     bubble.textContent = text;
if (who === "you") {
    bubble.className = "ml-auto w-fit max-w[80%] bg-emerald-900 text-white rounded-lg px-3 py-2 text-sm"; 
} else {
    bubble.className = "mr-auto w-fit max-w[80%] bg-emerald-300 text-white rounded-lg px-3 py-2 text-sm"; 
}
messages.appendChild(bubble);
}

async function askUs() {
    const question = questionBox.value.trim();

    if(question === "") {
        statusText.textContent = "Type a question first...";
        return;
    }
    addMessage("you", question);
    
   
    statusText.textContent = "Thinking...";

try {
    const response = await fetch(proxyUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({system: systemPrompt, message: question})
});

const data = await response.json();
console.log(data);

if(!response.ok) {
    statusText.textContent = `Something went wrong: ${response.error}`;
    return;
}


statusText.textContent = "";
 questionBox.textContent = "";

addMessage("bot", data.reply); 
} catch (error) {  
   statusText.textContent = `Our studio helper cant answer right now. Try again in a minute or call us at 1-800-555-5555.`;
}
}

askBtn.addEventListener("click", askUs);