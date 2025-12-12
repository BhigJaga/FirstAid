const searchBox = document.getElementById("searchBox");
const suggestionsBox = document.getElementById("suggestions");
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");
const closeBtn = document.getElementById("closeBtn");
const AnimalFirstAid =document.getElementById("AnimalFirstAid")
const webName = document.getElementById("webName");
const jaf = document.getElementById("Jaf");
const humanFirstAid = document.getElementById("humanFirstAid");
const websiteName = document.getElementById("websiteName");


const webData= {
    name:"Jaga First Aid",
    shortName:"JAF",
    logo:"logo.png",

}





const allData = [
    {
    "title": "Scorpion Bite",
    "content": `
<li class="Coreli">Clean the sting area with soap and water.
<li class="Coreli">Apply a cold compress (10 minutes on, 10 minutes off).
<li class="Coreli">Keep the affected limb still and lower than heart level.
<li class="Coreli">Take pain relievers like ibuprofen or acetaminophen if needed.

Seek Emergency Help If:
<li class="Coreli">There is difficulty breathing.
<li class="Coreli">Severe swelling occurs.
<li class="Coreli">Muscle twitching, drooling, or vomiting happens.
<li class="Coreli">A child under 5 years old is stung.

Some scorpions (like the Arizona bark scorpion) can be dangerous, so monitor closely.`
}
,
    {
        title: "Cuts and Scrapes",
        content: `<li class="Coreli">Wash your hands.
<li class="Coreli">Rinse the wound under clean running water.
<li class="Coreli">Remove dirt/debris with clean tweezers.
<li class="Coreli">Apply mild soap around (not inside) the wound.
<li class="Coreli">Pat dry and apply an antibiotic ointment.
<li class="Coreli">Cover with a sterile bandage.
<li class="Coreli">Change bandage daily.

Seek help if the wound is deep, very dirty, or won't stop Bleeding Control:.`
    },
    {
        title: "Bleeding Control:",
        content: `<li class="Coreli">Apply direct pressure with a clean cloth.
<li class="Coreli">Keep pressure until Bleeding Control: stops.
<li class="Coreli">Elevate the injured area.
<li class="Coreli">Bandage firmly but not too tight.

Seek emergency help if blood spurts or won’t stop after 10–15 minutes.`
    },
    {
        title: "Burn Treatment:",
        content: `Minor Burn Treatment::
<li class="Coreli">Cool under running water 10–20 minutes.
<li class="Coreli">Do NOT use ice, butter, or oils.
<li class="Coreli">Cover with a sterile non-adhesive bandage.

Severe Burn Treatment::
<li class="Coreli">Call emergency services.
<li class="Coreli">Do NOT remove stuck clothing.
<li class="Coreli">Cover with a clean dry cloth.
<li class="Coreli">Do NOT pop blisters.`
    },
    {
        title: "Nosebleeds",
        content: `<li class="Coreli">Sit upright and lean slightly forward.
<li class="Coreli">Pinch the soft part of the nose 10–15 minutes.
<li class="Coreli">Breathe through mouth.
<li class="Coreli">Apply cold compress.

Do NOT tilt head back.`
    },
    {
        title: "Insect Sting Treatment:",
        content: `For adults/children who cannot breathe, cough, speak:

Heimlich Maneuver:
<li class="Coreli">Stand behind the person.
<li class="Coreli">Wrap arms around waist.
<li class="Coreli">Make a fist above the belly button.
<li class="Coreli">Thrust inward and upward.

If unresponsive: call emergency services and start CPR.`
    }, {
        title: "Wound Cleaning:",
        content: `Clean wounds with saline solution and mild soap.`
    },
    {
        title: "Bleeding Control:",
        content: `Apply pressure and use styptic powder or a clean cloth.
`
    },
    {
        title: "Burn Treatment:",
        content: `Cool burns with water and apply topical antibiotics.
`
    },
    {
        title: "Insect Sting Treatment:",
        content: `Remove stinger, apply cold compress, and monitor for allergic reactions.
`
    },
    {
        title: "Fracture Stabilization:",
        content: ` <i> Immobilize the affected limb with a splint or sling.
`
    },
    {
        title: "Seizure Management: ",
        content: `Keep the pet safe and comfortable, and administer medication if prescribed.
`
    },
    {
        title: "Poisoning Treatment:",
        content: `Contact a veterinarian or pet poison hotline for guidance.
`
    },
    {
        title: "Heat Stroke Treatment:",
        content: `Move to a cool area, provide water, and cool the pet gradually.
`
    },
    {
        title: "Fainting",
        content: `<li class="Coreli">Lay person on their back.
<li class="Coreli">Raise legs about 12 inches.
<li class="Coreli">Loosen tight clothing.
<li class="Coreli">Check breathing.

If not breathing: start CPR.`
    },
    {
        title: "Sprains and Strains (RICE Method)",
        content: `<li class="Coreli">Rest the injured area.
<li class="Coreli">Ice 15–20 minutes every 2–3 hours.
<li class="Coreli">Compress with elastic bandage.
<li class="Coreli">Elevate above heart level.`
    },
    {
        title: "Broken Bones",
        content: `<li class="Coreli">Do NOT move the injured area unnecessarily.
<li class="Coreli">Immobilize with a splint if needed.
<li class="Coreli">Apply ice wrapped in cloth.
<li class="Coreli">Seek medical help immediately.`
    },
    {
        title: "Heat Exhaustion",
        content: `Signs: heavy sweating, dizziness, nausea.

Treatment:
<li class="Coreli">Move to a cool place.
<li class="Coreli">Drink water/electrolytes.
<li class="Coreli"> Apply cool wet cloths.

If symptoms worsen → emergency help (possible heat stroke).`
    },
    {
        title: "CPR (Not Breathing)",
        content: `
<li class="Coreli"> Call emergency services
<li class="Coreli"> Hands in center of chest
<li class="Coreli">Push hard and fast (100–120/min)
<li class="Coreli">Continue until help arrives or recovery`
    }
];



const AnimalfirstAidData = [
    {
        title: "Wound Cleaning:",
        content: `<i>Clean wounds with saline solution and mild soap.`
    },
    {
        title: "Bleeding Control:",
        content: `<i>Apply pressure and use styptic powder or a clean cloth.
`
    },
    {
        title: "Burn Treatment:",
        content: `<i>Cool burns with water and apply topical antibiotics.
`
    },
    {
        title: "Insect Sting Treatment:",
        content: `<i>Remove stinger, apply cold compress, and monitor for allergic reactions.
`
    },
    {
        title: "Fracture Stabilization:",
        content: ` Immobilize the affected limb with a splint or sling.
`
    },
    {
        title: "Seizure Management: ",
        content: `Keep the pet safe and comfortable, and administer medication if prescribed.
`
    },
    {
        title: "Poisoning Treatment:",
        content: `Contact a veterinarian or pet poison hotline for guidance.
`
    },
    {
        title: "Heat Stroke Treatment:",
        content: `Move to a cool area, provide water, and cool the pet gradually.
`
    }
];

// Append to DOM with toggle functionality
AnimalfirstAidData.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
        <div class="title">${index + 1}. ${item.title}</div>
        <div class="content" style="display:none;">${item.content}</div>
    `;

    // Toggle dropdown
    div.addEventListener("click", () => {
        const content = div.querySelector(".content");
        content.style.display = content.style.display === "block" ? "none" : "block";
    });

    AnimalFirstAid.appendChild(div);
});


const firstAidData = [
    {
    "title": "Scorpion Bite",
    "content": `
<li class="Coreli">Clean the sting area with soap and water.
<li class="Coreli">Apply a cold compress (10 minutes on, 10 minutes off).
<li class="Coreli">Keep the affected limb still and lower than heart level.
<li class="Coreli">Take pain relievers like ibuprofen or acetaminophen if needed.

Seek Emergency Help If:
<li class="Coreli">There is difficulty breathing.
<li class="Coreli">Severe swelling occurs.
<li class="Coreli">Muscle twitching, drooling, or vomiting happens.
<li class="Coreli">A child under 5 years old is stung.

Some scorpions (like the Arizona bark scorpion) can be dangerous, so monitor closely.`
}
,
    {
        title: "Cuts and Scrapes",
        content: `<li class="Coreli">Wash your hands.
<li class="Coreli">Rinse the wound under clean running water.
<li class="Coreli">Remove dirt/debris with clean tweezers.
<li class="Coreli">Apply mild soap around (not inside) the wound.
<li class="Coreli">Pat dry and apply an antibiotic ointment.
<li class="Coreli">Cover with a sterile bandage.
<li class="Coreli">Change bandage daily.

Seek help if the wound is deep, very dirty, or won't stop Bleeding Control:.`
    },
    {
        title: "Bleeding Control:",
        content: `<li class="Coreli">Apply direct pressure with a clean cloth.
<li class="Coreli">Keep pressure until Bleeding Control: stops.
<li class="Coreli">Elevate the injured area.
<li class="Coreli">Bandage firmly but not too tight.

Seek emergency help if blood spurts or won’t stop after 10–15 minutes.`
    },
    {
        title: "Burn Treatment:",
        content: `Minor Burn Treatment::
<li class="Coreli">Cool under running water 10–20 minutes.
<li class="Coreli">Do NOT use ice, butter, or oils.
<li class="Coreli">Cover with a sterile non-adhesive bandage.

Severe Burn Treatment::
<li class="Coreli">Call emergency services.
<li class="Coreli">Do NOT remove stuck clothing.
<li class="Coreli">Cover with a clean dry cloth.
<li class="Coreli">Do NOT pop blisters.`
    },
    {
        title: "Nosebleeds",
        content: `<li class="Coreli">Sit upright and lean slightly forward.
<li class="Coreli">Pinch the soft part of the nose 10–15 minutes.
<li class="Coreli">Breathe through mouth.
<li class="Coreli">Apply cold compress.

Do NOT tilt head back.`
    },
    {
        title: "Insect Sting Treatment:",
        content: `For adults/children who cannot breathe, cough, speak:

Heimlich Maneuver:
<li class="Coreli">Stand behind the person.
<li class="Coreli">Wrap arms around waist.
<li class="Coreli">Make a fist above the belly button.
<li class="Coreli">Thrust inward and upward.

If unresponsive: call emergency services and start CPR.`
    },
    {
        title: "Fainting",
        content: `<li class="Coreli">Lay person on their back.
<li class="Coreli">Raise legs about 12 inches.
<li class="Coreli">Loosen tight clothing.
<li class="Coreli">Check breathing.

If not breathing: start CPR.`
    },
    {
        title: "Sprains and Strains (RICE Method)",
        content: `<li class="Coreli">Rest the injured area.
<li class="Coreli">Ice 15–20 minutes every 2–3 hours.
<li class="Coreli">Compress with elastic bandage.
<li class="Coreli">Elevate above heart level.`
    },
    {
        title: "Broken Bones",
        content: `<li class="Coreli">Do NOT move the injured area unnecessarily.
<li class="Coreli">Immobilize with a splint if needed.
<li class="Coreli">Apply ice wrapped in cloth.
<li class="Coreli">Seek medical help immediately.`
    },
    {
        title: "Heat Exhaustion",
        content: `Signs: heavy sweating, dizziness, nausea.

Treatment:
<li class="Coreli">Move to a cool place.
<li class="Coreli">Drink water/electrolytes.
<li class="Coreli"> Apply cool wet cloths.

If symptoms worsen → emergency help (possible heat stroke).`
    },
    {
        title: "CPR (Not Breathing)",
        content: `
<li class="Coreli"> Call emergency services
<li class="Coreli"> Hands in center of chest
<li class="Coreli">Push hard and fast (100–120/min)
<li class="Coreli">Continue until help arrives or recovery`
    }
];


firstAidData.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
        <div class="title">${index + 1}. ${item.title}</div>
        <div class="content">${item.content}</div>
    `;

    // Toggle dropdown
    div.addEventListener("click", () => {
        const content = div.querySelector(".content");
        content.style.display = content.style.display === "block" ? "none" : "block";
    });

    humanFirstAid.appendChild(div);
});

jaf.textContent=webData.shortName;
webName.textContent=webData.name;

 function toggleMenu() {
      const menu = document.getElementById('mobileMenu');
      menu.style.display = menu.style.display === "flex" ? "none" : "flex"; 
    }
  
    // ================= Autocomplete & Popup ===================

searchBox.addEventListener("input", function() {
    const keyword = this.value.toLowerCase().trim();
    if(!keyword) { suggestionsBox.style.display="none"; return; }

    const matches = allData.filter(item =>
        item.title.toLowerCase().includes(keyword) ||
        item.content.toLowerCase().includes(keyword)
    );
    

    suggestionsBox.innerHTML = "";
    if(matches.length>0){
        suggestionsBox.style.display="block";
        matches.forEach(item=>{
            const div = document.createElement("div");
            div.className="suggestion";
            div.innerText = item.title;
            div.onclick = () => showPopup(item);
            suggestionsBox.appendChild(div);
        });
    } else { suggestionsBox.style.display="none"; }
});

searchBox.addEventListener("keydown", function(e){
    if(e.key==="Enter"){
        const keyword = this.value.toLowerCase().trim();
        const match = firstAidData.find(item =>
            item.title.toLowerCase().includes(keyword) ||
            item.content.toLowerCase().includes(keyword)
        );
        if(match) showPopup(match);
    }
});

function showPopup(item){
    popupTitle.innerText = item.title;
    popupText.innerHTML = item.content; // render HTML <li>
    popup.style.display="flex";
    suggestionsBox.style.display="none";
    
}

closeBtn.onclick = ()=> popup.style.display="none";
