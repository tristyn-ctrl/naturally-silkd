//proxy URL 
const proxyUrl = "https://proxy-key-89hr.onrender.com/chat";  

//Rules for ChatBot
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

//HTML Elements 
const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");
 
//chat box messages chat vs potential client (ml & mr)
// call in the AskUs function for the user question then the bot replies
function addMessage(who, text) {
    //Creates a paragraph and saves it in a variable
    const bubble = document.createElement("p");
    //injects user question or bots reply
     bubble.textContent = text;
     //Checks if who parameter is you, adds specific classes according to who
if (who === "you") {
    bubble.className = "ml-auto w-fit max-w[80%] bg-emerald-900 text-white rounded-lg px-3 py-2 text-sm"; 
} else {
    bubble.className = "mr-auto w-fit max-w[80%] bg-emerald-300 text-white rounded-lg px-3 py-2 text-sm"; 
}
//Adds bubble to messages div
messages.appendChild(bubble);
}
//Async function the posts the request to the proxy-key on render
async function askUs() {
    //gets value from input and trims out spaces
    const question = questionBox.value.trim();

    //checks if input box is empty when clicking ask button
    if(question === "") {
        statusText.textContent = "Type a question first...";
        return;
    }
    
    addMessage("you", question);
     questionBox.value = "";
   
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


addMessage("bot", data.reply); 
} catch (error) {  
   statusText.textContent = `Our studio helper cant answer right now. Try again in a minute or call us at 1-800-555-5555.`;
}
}

askBtn.addEventListener("click", askUs);

//Challenge A - Service build with JS
const services = [
    { name:"Silk Press",
        description: "Experience the smooth, shiny results of our professional silk press treatment.",
        price:"130.00"
    },
    { name:"Keratin Treatment",
        description: "Restore your hair's health and shine with our intensive keratin treatment",
        price:"200.00"
    },
    { name:"Brazilian Blowout",
        description: "Achieve salon-quality results with our transformative Brazilian Blowout treatment.",
        price:"180.00"
    }
]
const serviceGrid = document.getElementById("service-grid");



//function showServices(list) {
serviceGrid.textContent = "";
list.forEach(function (service) {
    const card = document.createElement("article");
    card.className = "bg-emerald-900 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300";

const header = document.createElement("h3");
header.className = "text-xl font-semibold mt-2 mb-4";
header.textContent = service.name;

const description = document.createElement("p");
description.className = "text-emerald-300";
description.textContent = service.description;

const price = document.createElement("p");
price.textContent = service.price;
price.className = 

card.appendChild(article);
card.appendChild(header);
card.appendChild(description);
card.appendChild(price);
serviceGrid.appendChild(card);
});
}

showServices(services);