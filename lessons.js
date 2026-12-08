/* =========================================
   FluentSteps — Educational Content
   A1 · Unit 01 · Home & Furniture
   ========================================= */

window.FluentStepsLessons = {

    /* =====================================
       UNIT 01 — VOCABULARY
       ===================================== */

    "a1-unit01-vocabulary": {

        level: "A1",
        unit: "UNIT 01",
        skill: "VOCABULARY",

        title: "Home & Furniture",

        description:
            "Learn 30 useful English words about homes, rooms and furniture.",

        backLink: "a1-unit01.html",

        materialTitle: "Learn the vocabulary",

        shuffleQuestions: true,

        material: `

            <h3>🏠 Rooms and parts of a home</h3>

            <style>
.vocab-grid {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:16px 0 28px;}
.vocab-card {border:1px solid #e2e8f0;border-radius:16px;padding:12px;background:#fff;text-align:center;min-width:0;display:flex;flex-direction:column;align-items:center;gap:8px;}
#material-content .vocab-card img {width:100%;height:auto;aspect-ratio:4/3;object-fit:contain;border-radius:10px;background:#f5f3ff;}
.vocab-card strong {font-size:17px;color:#1e293b;}
.vocab-card p {font-size:14px;line-height:1.5;color:#475569;margin:0;}
@media(max-width:800px){.vocab-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}
@media(max-width:480px){.vocab-grid{grid-template-columns:1fr;}}
</style>
<div class="vocab-grid">
<div class="vocab-card"><img src="assets/vocabulary/house.webp" alt="House" loading="lazy" onerror="this.hidden=true"><strong>House</strong><button type="button" aria-label="Listen to House" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('House');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A building where people live</p></div>
<div class="vocab-card"><img src="assets/vocabulary/apartment.webp" alt="Apartment" loading="lazy" onerror="this.hidden=true"><strong>Apartment</strong><button type="button" aria-label="Listen to Apartment" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Apartment');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A home inside a larger building</p></div>
<div class="vocab-card"><img src="assets/vocabulary/living-room.webp" alt="Living room" loading="lazy" onerror="this.hidden=true"><strong>Living room</strong><button type="button" aria-label="Listen to Living room" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Living room');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A room for relaxing</p></div>
<div class="vocab-card"><img src="assets/vocabulary/bedroom.webp" alt="Bedroom" loading="lazy" onerror="this.hidden=true"><strong>Bedroom</strong><button type="button" aria-label="Listen to Bedroom" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Bedroom');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A room for sleeping</p></div>
<div class="vocab-card"><img src="assets/vocabulary/kitchen.webp" alt="Kitchen" loading="lazy" onerror="this.hidden=true"><strong>Kitchen</strong><button type="button" aria-label="Listen to Kitchen" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Kitchen');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A room for cooking</p></div>
<div class="vocab-card"><img src="assets/vocabulary/bathroom.webp" alt="Bathroom" loading="lazy" onerror="this.hidden=true"><strong>Bathroom</strong><button type="button" aria-label="Listen to Bathroom" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Bathroom');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A room for washing</p></div>
<div class="vocab-card"><img src="assets/vocabulary/dining-room.webp" alt="Dining room" loading="lazy" onerror="this.hidden=true"><strong>Dining room</strong><button type="button" aria-label="Listen to Dining room" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Dining room');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A room for eating meals</p></div>
<div class="vocab-card"><img src="assets/vocabulary/hallway.webp" alt="Hallway" loading="lazy" onerror="this.hidden=true"><strong>Hallway</strong><button type="button" aria-label="Listen to Hallway" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Hallway');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A passage between rooms</p></div>
<div class="vocab-card"><img src="assets/vocabulary/balcony.webp" alt="Balcony" loading="lazy" onerror="this.hidden=true"><strong>Balcony</strong><button type="button" aria-label="Listen to Balcony" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Balcony');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>An outdoor platform above the ground</p></div>
<div class="vocab-card"><img src="assets/vocabulary/garden.webp" alt="Garden" loading="lazy" onerror="this.hidden=true"><strong>Garden</strong><button type="button" aria-label="Listen to Garden" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Garden');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>An outdoor area with plants</p></div>
</div>

            <h3>🛋 Furniture</h3>

            <div class="vocab-grid">
<div class="vocab-card"><img src="assets/vocabulary/sofa.webp" alt="Sofa" loading="lazy" onerror="this.hidden=true"><strong>Sofa</strong><button type="button" aria-label="Listen to Sofa" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Sofa');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A comfortable seat for several people</p></div>
<div class="vocab-card"><img src="assets/vocabulary/armchair.webp" alt="Armchair" loading="lazy" onerror="this.hidden=true"><strong>Armchair</strong><button type="button" aria-label="Listen to Armchair" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Armchair');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A comfortable chair with arms</p></div>
<div class="vocab-card"><img src="assets/vocabulary/chair.webp" alt="Chair" loading="lazy" onerror="this.hidden=true"><strong>Chair</strong><button type="button" aria-label="Listen to Chair" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Chair');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A seat for one person</p></div>
<div class="vocab-card"><img src="assets/vocabulary/table.webp" alt="Table" loading="lazy" onerror="this.hidden=true"><strong>Table</strong><button type="button" aria-label="Listen to Table" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Table');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Furniture used for eating or working</p></div>
<div class="vocab-card"><img src="assets/vocabulary/bed.webp" alt="Bed" loading="lazy" onerror="this.hidden=true"><strong>Bed</strong><button type="button" aria-label="Listen to Bed" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Bed');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Furniture used for sleeping</p></div>
<div class="vocab-card"><img src="assets/vocabulary/wardrobe.webp" alt="Wardrobe" loading="lazy" onerror="this.hidden=true"><strong>Wardrobe</strong><button type="button" aria-label="Listen to Wardrobe" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Wardrobe');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Furniture for keeping clothes</p></div>
<div class="vocab-card"><img src="assets/vocabulary/desk.webp" alt="Desk" loading="lazy" onerror="this.hidden=true"><strong>Desk</strong><button type="button" aria-label="Listen to Desk" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Desk');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A table used for studying or working</p></div>
<div class="vocab-card"><img src="assets/vocabulary/bookshelf.webp" alt="Bookshelf" loading="lazy" onerror="this.hidden=true"><strong>Bookshelf</strong><button type="button" aria-label="Listen to Bookshelf" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Bookshelf');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Furniture for keeping books</p></div>
<div class="vocab-card"><img src="assets/vocabulary/cupboard.webp" alt="Cupboard" loading="lazy" onerror="this.hidden=true"><strong>Cupboard</strong><button type="button" aria-label="Listen to Cupboard" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Cupboard');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Furniture for storing things</p></div>
<div class="vocab-card"><img src="assets/vocabulary/mirror.webp" alt="Mirror" loading="lazy" onerror="this.hidden=true"><strong>Mirror</strong><button type="button" aria-label="Listen to Mirror" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Mirror');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Something you can see yourself in</p></div>
</div>

            <h3>💡 Household objects</h3>

            <div class="vocab-grid">
<div class="vocab-card"><img src="assets/vocabulary/lamp.webp" alt="Lamp" loading="lazy" onerror="this.hidden=true"><strong>Lamp</strong><button type="button" aria-label="Listen to Lamp" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Lamp');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Something that gives light</p></div>
<div class="vocab-card"><img src="assets/vocabulary/carpet.webp" alt="Carpet" loading="lazy" onerror="this.hidden=true"><strong>Carpet</strong><button type="button" aria-label="Listen to Carpet" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Carpet');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A soft covering for a floor</p></div>
<div class="vocab-card"><img src="assets/vocabulary/curtains.webp" alt="Curtains" loading="lazy" onerror="this.hidden=true"><strong>Curtains</strong><button type="button" aria-label="Listen to Curtains" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Curtains');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Material that covers windows</p></div>
<div class="vocab-card"><img src="assets/vocabulary/clock.webp" alt="Clock" loading="lazy" onerror="this.hidden=true"><strong>Clock</strong><button type="button" aria-label="Listen to Clock" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Clock');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Something that shows the time</p></div>
<div class="vocab-card"><img src="assets/vocabulary/fridge.webp" alt="Fridge" loading="lazy" onerror="this.hidden=true"><strong>Fridge</strong><button type="button" aria-label="Listen to Fridge" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Fridge');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Something that keeps food cold</p></div>
<div class="vocab-card"><img src="assets/vocabulary/oven.webp" alt="Oven" loading="lazy" onerror="this.hidden=true"><strong>Oven</strong><button type="button" aria-label="Listen to Oven" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Oven');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Something used for cooking food</p></div>
<div class="vocab-card"><img src="assets/vocabulary/washing-machine.webp" alt="Washing machine" loading="lazy" onerror="this.hidden=true"><strong>Washing machine</strong><button type="button" aria-label="Listen to Washing machine" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Washing machine');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>A machine for washing clothes</p></div>
<div class="vocab-card"><img src="assets/vocabulary/shower.webp" alt="Shower" loading="lazy" onerror="this.hidden=true"><strong>Shower</strong><button type="button" aria-label="Listen to Shower" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Shower');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Something used for washing your body</p></div>
<div class="vocab-card"><img src="assets/vocabulary/window.webp" alt="Window" loading="lazy" onerror="this.hidden=true"><strong>Window</strong><button type="button" aria-label="Listen to Window" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Window');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>An opening with glass</p></div>
<div class="vocab-card"><img src="assets/vocabulary/door.webp" alt="Door" loading="lazy" onerror="this.hidden=true"><strong>Door</strong><button type="button" aria-label="Listen to Door" style="margin-top:6px;padding:6px 10px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Door');u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button><p>Something you open to enter a room</p></div>
</div>

            <div class="tip-box">

                <strong>Learning tip:</strong>

                Look around your home and try to name
                five objects in English.

            </div>

        `,

        questions: [

            {
                type: "picture",
                image: "assets/vocabulary/sofa.webp",
                imageAlt: "Identify the pictured object",
                question: "What is this?",
                options: ["Sofa", "Bed", "Desk", "Chair"],
                answer: "Sofa",
                explanation: "A sofa is a comfortable seat for several people."
            },

            {
                type: "picture",
                image: "assets/vocabulary/bed.webp",
                imageAlt: "Identify the pictured object",
                question: "What is this?",
                options: ["Table", "Bed", "Carpet", "Wardrobe"],
                answer: "Bed",
                explanation: "We sleep in a bed."
            },

            {
                type: "picture",
                image: "assets/vocabulary/chair.webp",
                imageAlt: "Identify the pictured object",
                question: "What is this?",
                options: ["Chair", "Mirror", "Window", "Lamp"],
                answer: "Chair",
                explanation: "A chair is a seat for one person."
            },

            {
                type: "picture",
                image: "assets/vocabulary/door.webp",
                imageAlt: "Identify the pictured object",
                question: "What is this?",
                options: ["Window", "Door", "Mirror", "Wall"],
                answer: "Door",
                explanation: "We open a door to enter a room."
            },

            {
                type: "picture",
                image: "assets/vocabulary/window.webp",
                imageAlt: "Identify the pictured object",
                question: "What is this?",
                options: ["Door", "Clock", "Window", "Carpet"],
                answer: "Window",
                explanation: "A window lets light into a room."
            },

            {
                type: "picture",
                image: "assets/vocabulary/mirror.webp",
                imageAlt: "Identify the pictured object",
                question: "What is this?",
                options: ["Mirror", "Table", "Clock", "Chair"],
                answer: "Mirror",
                explanation: "You can see yourself in a mirror."
            },

            {
                type: "picture",
                image: "assets/vocabulary/shower.webp",
                imageAlt: "Identify the pictured object",
                question: "What is this?",
                options: ["Fridge", "Shower", "Oven", "Cupboard"],
                answer: "Shower",
                explanation: "We use a shower to wash our bodies."
            },

            {
                type: "picture",
                image: "assets/vocabulary/clock.webp",
                imageAlt: "Identify the pictured object",
                question: "What is this?",
                options: ["Clock", "Lamp", "Window", "Desk"],
                answer: "Clock",
                explanation: "A clock shows the time."
            },

            {
                type: "multiple-choice",
                question: "Where do you usually cook?",
                options: [
                    "Kitchen",
                    "Bedroom",
                    "Bathroom",
                    "Garden"
                ],
                answer: "Kitchen",
                explanation: "We prepare food in the kitchen."
            },

            {
                type: "multiple-choice",
                question: "Where do you usually sleep?",
                options: [
                    "Living room",
                    "Kitchen",
                    "Bedroom",
                    "Hallway"
                ],
                answer: "Bedroom",
                explanation: "A bedroom is a room for sleeping."
            },

            {
                type: "multiple-choice",
                question: "Where do you keep your clothes?",
                options: [
                    "Fridge",
                    "Wardrobe",
                    "Oven",
                    "Shower"
                ],
                answer: "Wardrobe",
                explanation: "A wardrobe is used for storing clothes."
            },

            {
                type: "multiple-choice",
                question: "What keeps food cold?",
                options: [
                    "Oven",
                    "Lamp",
                    "Fridge",
                    "Desk"
                ],
                answer: "Fridge",
                explanation: "A fridge keeps food and drinks cold."
            },

            {
                type: "multiple-choice",
                question: "What do you use to wash clothes?",
                options: [
                    "Washing machine",
                    "Bookshelf",
                    "Mirror",
                    "Oven"
                ],
                answer: "Washing machine",
                explanation: "A washing machine washes clothes."
            },

            {
                type: "multiple-choice",
                question: "Where can you keep your books?",
                options: [
                    "Shower",
                    "Fridge",
                    "Bookshelf",
                    "Bed"
                ],
                answer: "Bookshelf",
                explanation: "A bookshelf is used for storing books."
            },

            {
                type: "fill-blank",
                question: "I sleep in my _____.",
                answer: ["bed", "bedroom"],
                explanation: "We sleep in a bed or in a bedroom."
            },

            {
                type: "fill-blank",
                question: "I cook dinner in the _____.",
                answer: "kitchen",
                explanation: "The kitchen is where we cook."
            },

            {
                type: "fill-blank",
                question: "I keep my clothes in a _____.",
                answer: "wardrobe",
                explanation: "A wardrobe stores clothes."
            },

            {
                type: "listening",
                audioText: "Living room",
                question: "Listen and choose the correct word.",
                options: [
                    "Dining room",
                    "Living room",
                    "Bedroom",
                    "Bathroom"
                ],
                answer: "Living room",
                explanation: "The speaker says living room."
            },

            {
                type: "listening",
                audioText: "Bookshelf",
                question: "Which word do you hear?",
                options: [
                    "Bathroom",
                    "Bookshelf",
                    "Balcony",
                    "Bedroom"
                ],
                answer: "Bookshelf",
                explanation: "The speaker says bookshelf."
            },

            {
                type: "listening",
                audioText: "Washing machine",
                question: "Listen and select the correct answer.",
                options: [
                    "Dining room",
                    "Washing machine",
                    "Wardrobe",
                    "Window"
                ],
                answer: "Washing machine",
                explanation: "The speaker says washing machine."
            }

        ]

    },

    /* =====================================
       UNIT 01 — GRAMMAR
       ===================================== */

    "a1-unit01-grammar": {

        level: "A1",
        unit: "UNIT 01",
        skill: "GRAMMAR",

        title: "There is / There are",

        description:
            "Learn to describe rooms, furniture and the location of objects.",

        backLink: "a1-unit01.html",

        materialTitle: "Grammar lesson",

        shuffleQuestions: false,

        material: `
<style>
.grammar-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:16px 0 28px}.grammar-card{border:1px solid #e2e8f0;border-radius:16px;padding:14px;text-align:center;background:white;min-width:0}.grammar-card img{width:100%;aspect-ratio:16/9;object-fit:contain;border-radius:10px;background:#f5f3ff}.grammar-card strong{display:block;color:#4338ca;font-size:19px;margin:8px 0}.grammar-card p{margin:8px 0}.grammar-listen{padding:7px 12px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer}.grammar-rule{padding:16px;border-radius:12px;margin:12px 0;background:#f5f3ff}.grammar-rule.positive{background:#ecfdf5}.grammar-rule.negative{background:#fff1f2}.grammar-rule.question{background:#eff6ff}@media(max-width:520px){.grammar-grid{grid-template-columns:1fr}}
</style><h3>1. There is / There are</h3><p>Use these structures to say that something exists in a place.</p><div class="grammar-grid"><div class="grammar-card"><img src="assets/grammar/there-is.webp" alt="There is a sofa in the living room." loading="lazy"><strong>There is + singular noun</strong><p>There is a sofa in the living room.</p><button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="There is a sofa in the living room.">🔊 Listen</button><p>One thing.</p></div><div class="grammar-card"><img src="assets/grammar/there-are.webp" alt="There are chairs in the dining room." loading="lazy"><strong>There are + plural noun</strong><p>There are chairs in the dining room.</p><button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="There are chairs in the dining room.">🔊 Listen</button><p>Two or more things.</p></div></div><h3>2. Positive sentences</h3><div class="grammar-rule positive"><p>There is a bed in the bedroom. <button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="There is a bed in the bedroom.">🔊 Listen</button></p><p>There are two chairs in the kitchen. <button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="There are two chairs in the kitchen.">🔊 Listen</button></p></div><h3>3. Negative sentences</h3><div class="grammar-rule negative"><p>There isn't a TV. <button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="There isn't a TV.">🔊 Listen</button></p><p>There aren't any chairs. <button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="There aren't any chairs.">🔊 Listen</button></p></div><h3>4. Questions and short answers</h3><div class="grammar-rule question"><p>Is there a garden? <button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="Is there a garden?">🔊 Listen</button></p><p>Yes, there is. <button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="Yes, there is.">🔊 Listen</button></p><p>No, there isn't. <button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="No, there isn't.">🔊 Listen</button></p><p>Are there two bedrooms? <button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="Are there two bedrooms?">🔊 Listen</button></p><p>Yes, there are. <button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="Yes, there are.">🔊 Listen</button></p><p>No, there aren't. <button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="No, there aren't.">🔊 Listen</button></p></div><h3>5. Prepositions of place</h3><p>Look at the cat and learn where it is.</p><div class="grammar-grid"><div class="grammar-card"><img src="assets/grammar/in.webp" alt="The cat is in the box." loading="lazy"><strong>In</strong><p>The cat is in the box.</p><button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="The cat is in the box.">🔊 Listen</button><p></p></div><div class="grammar-card"><img src="assets/grammar/on.webp" alt="The cat is on the box." loading="lazy"><strong>On</strong><p>The cat is on the box.</p><button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="The cat is on the box.">🔊 Listen</button><p></p></div><div class="grammar-card"><img src="assets/grammar/under.webp" alt="The cat is under the table." loading="lazy"><strong>Under</strong><p>The cat is under the table.</p><button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="The cat is under the table.">🔊 Listen</button><p></p></div><div class="grammar-card"><img src="assets/grammar/next-to.webp" alt="The cat is next to the box." loading="lazy"><strong>Next to</strong><p>The cat is next to the box.</p><button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="The cat is next to the box.">🔊 Listen</button><p></p></div><div class="grammar-card"><img src="assets/grammar/behind.webp" alt="The cat is behind the box." loading="lazy"><strong>Behind</strong><p>The cat is behind the box.</p><button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="The cat is behind the box.">🔊 Listen</button><p></p></div><div class="grammar-card"><img src="assets/grammar/in-front-of.webp" alt="The cat is in front of the box." loading="lazy"><strong>In front of</strong><p>The cat is in front of the box.</p><button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="The cat is in front of the box.">🔊 Listen</button><p></p></div><div class="grammar-card"><img src="assets/grammar/between.webp" alt="The cat is between two boxes." loading="lazy"><strong>Between</strong><p>The cat is between two boxes.</p><button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="The cat is between two boxes.">🔊 Listen</button><p></p></div><div class="grammar-card"><img src="assets/grammar/above.webp" alt="The cat is above the box." loading="lazy"><strong>Above</strong><p>The cat is above the box.</p><button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="The cat is above the box.">🔊 Listen</button><p></p></div></div><h3>6. Describe a room</h3><div class="grammar-card"><img src="assets/grammar/living-room.webp" alt="There is a sofa in the living room." loading="lazy"><strong>Look and listen</strong><p>There is a sofa in the living room.</p><button type="button" class="grammar-listen" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.sentence);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}" data-sentence="There is a sofa in the living room.">🔊 Listen</button><p>Try to describe three more things in the picture.</p></div><div class="tip-box"><strong>Remember:</strong> Use there is with a singular countable noun and there are with plural nouns.</div>
        `,

        questions: [

            {
                type: "multiple-choice",
                question: "_____ a sofa in the living room.",
                options: [
                    "There is",
                    "There are",
                    "There am"
                ],
                answer: "There is",
                explanation: "A sofa is singular."
            },

            {
                type: "multiple-choice",
                question: "_____ two chairs in the kitchen.",
                options: [
                    "There is",
                    "There are",
                    "There am"
                ],
                answer: "There are",
                explanation: "Two chairs is plural."
            },

            {
                type: "multiple-choice",
                question: "_____ a mirror in the bathroom.",
                options: [
                    "There are",
                    "There is",
                    "There be"
                ],
                answer: "There is",
                explanation: "A mirror is singular."
            },

            {
                type: "multiple-choice",
                question: "There _____ three bedrooms in my house.",
                options: ["is", "are", "am"],
                answer: "are",
                explanation: "We use are with plural nouns."
            },

            {
                type: "multiple-choice",
                question: "There _____ a garden behind the house.",
                options: ["are", "am", "is"],
                answer: "is",
                explanation: "A garden is singular."
            },

            {
                type: "multiple-choice",
                question: "There _____ any chairs in the room.",
                options: [
                    "isn't",
                    "aren't",
                    "am not"
                ],
                answer: "aren't",
                explanation: "Chairs is plural, so we use aren't."
            },

            {
                type: "multiple-choice",
                question: "_____ there a bathroom upstairs?",
                options: ["Are", "Is", "Am"],
                answer: "Is",
                explanation: "Use Is there with singular nouns."
            },

            {
                type: "multiple-choice",
                question: "_____ there two windows?",
                options: ["Is", "Are", "Am"],
                answer: "Are",
                explanation: "Use Are there with plural nouns."
            },

            {
                type: "fill-blank",
                question: "There _____ a bed in my bedroom.",
                answer: "is",
                explanation: "A bed is singular."
            },

            {
                type: "fill-blank",
                question: "There _____ four chairs in the dining room.",
                answer: "are",
                explanation: "Four chairs is plural."
            },

            {"type": "picture", "image": "assets/grammar/on.webp", "imageAlt": "A cat and the box", "question": "The cat is _____ the box.", "options": ["on", "in", "under"], "answer": "on", "explanation": "The cat is on the box."},

            {"type": "picture", "image": "assets/grammar/in.webp", "imageAlt": "A cat and the box", "question": "The cat is _____ the box.", "options": ["in", "on", "under"], "answer": "in", "explanation": "The cat is in the box."},

            {"type": "picture", "image": "assets/grammar/under.webp", "imageAlt": "A cat and the table", "question": "The cat is _____ the table.", "options": ["under", "in", "on"], "answer": "under", "explanation": "The cat is under the table."},

            {"type": "picture", "image": "assets/grammar/next-to.webp", "imageAlt": "A cat and the box", "question": "The cat is _____ the box.", "options": ["next to", "in", "on"], "answer": "next to", "explanation": "The cat is next to the box."},

            {"type": "picture", "image": "assets/grammar/between.webp", "imageAlt": "A cat and two boxes", "question": "The cat is _____ two boxes.", "options": ["between", "in", "on"], "answer": "between", "explanation": "The cat is between two boxes."},

            {
                type: "sentence-building",
                instructions: "Put the words in the correct order.",
                question: "Make a correct sentence.",
                words: [
                    "There",
                    "is",
                    "a",
                    "sofa",
                    "in",
                    "the",
                    "room"
                ],
                answer: "There is a sofa in the room",
                explanation: "There is + singular noun + place."
            },

            {
                type: "sentence-building",
                instructions: "Put the words in the correct order.",
                question: "Make a correct sentence.",
                words: [
                    "There",
                    "are",
                    "two",
                    "chairs",
                    "in",
                    "the",
                    "kitchen"
                ],
                answer: "There are two chairs in the kitchen",
                explanation: "There are + plural noun + place."
            },

            {
                type: "sentence-building",
                instructions: "Build a question.",
                question: "Ask about a garden.",
                words: [
                    "Is",
                    "there",
                    "a",
                    "garden"
                ],
                answer: "Is there a garden",
                explanation: "Questions begin with Is there or Are there."
            },

            {
                type: "true-false",
                question: "'There are a bed in my room' is grammatically correct.",
                answer: "False",
                explanation: "The correct sentence is: There is a bed in my room."
            },

            {
                type: "true-false",
                question: "'There are three windows in my house' is grammatically correct.",
                answer: "True",
                explanation: "Three windows is plural, so there are is correct."
            }

        ]

    }

};


/* =========================================
   UNIT 01 — LISTENING
   ========================================= */

Object.assign(window.FluentStepsLessons, {

    "a1-unit01-listening": {

        level: "A1",
        unit: "UNIT 01",
        skill: "LISTENING",

        title: "Listening — Home & Furniture",

        description:
            "Develop your listening skills through words, sentences, conversations and descriptions of homes.",

        backLink: "a1-unit01.html",

        materialTitle: "Prepare for listening practice",

        shuffleQuestions: false,

        material: `
<style>.listen-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:16px 0 24px}.listen-card{border:1px solid #e2e8f0;border-radius:16px;padding:14px;background:white;min-width:0}.listen-card img{width:100%;aspect-ratio:16/9;object-fit:contain;background:#f5f3ff;border-radius:10px}.listen-card strong{display:block;color:#4338ca;margin:8px 0}.listen-card p{margin:8px 0}.listen-demo{padding:8px 12px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer}.listen-stage{font-size:13px;color:#4338ca;font-weight:600}@media(max-width:520px){.listen-grid{grid-template-columns:1fr}}</style><h3>🎧 Your listening journey</h3><p>Practise recognising words, understanding sentences and finding key information in conversations and descriptions.</p><div class="listen-grid"><div class="listen-card"><img src="assets/vocabulary/wardrobe.webp" alt="" loading="lazy"><span class="listen-stage">PART 1 · 5 QUESTIONS</span><strong>Listen and identify</strong><p>Choose the picture that matches the word.</p></div><div class="listen-card"><img src="assets/vocabulary/sofa.webp" alt="" loading="lazy"><span class="listen-stage">PART 2 · 5 QUESTIONS</span><strong>Understand sentences</strong><p>Listen for colours, numbers and locations.</p></div><div class="listen-card"><img src="assets/vocabulary/kitchen.webp" alt="" loading="lazy"><span class="listen-stage">PART 3 · 5 QUESTIONS</span><strong>Everyday conversations</strong><p>Listen to a question and its reply.</p></div><div class="listen-card"><img src="assets/vocabulary/house.webp" alt="" loading="lazy"><span class="listen-stage">PART 4 · 5 QUESTIONS</span><strong>Understand descriptions</strong><p>Find important details in a longer recording.</p></div></div><h3>1. Warm up your ears</h3><p>Listen to each expression and repeat it aloud.</p><div class="listen-grid"><div class="listen-card"><strong>Upstairs</strong><p>On a higher floor</p><button type="button" class="listen-demo" data-audio="Upstairs" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="listen-card"><strong>Downstairs</strong><p>On a lower floor</p><button type="button" class="listen-demo" data-audio="Downstairs" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="listen-card"><img src="assets/grammar/next-to.webp" alt="" loading="lazy"><strong>Next to</strong><p>Beside something</p><button type="button" class="listen-demo" data-audio="Next to" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="listen-card"><strong>Opposite</strong><p>Facing something</p><button type="button" class="listen-demo" data-audio="Opposite" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="listen-card"><img src="assets/grammar/between.webp" alt="" loading="lazy"><strong>Between</strong><p>In the middle of two things</p><button type="button" class="listen-demo" data-audio="Between" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="listen-card"><img src="assets/grammar/behind.webp" alt="" loading="lazy"><strong>Behind</strong><p>At the back of something</p><button type="button" class="listen-demo" data-audio="Behind" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="listen-card"><img src="assets/grammar/in-front-of.webp" alt="" loading="lazy"><strong>In front of</strong><p>Before something in position</p><button type="button" class="listen-demo" data-audio="In front of" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="listen-card"><strong>Favourite</strong><p>The thing you like most</p><button type="button" class="listen-demo" data-audio="Favourite" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div></div><h3>2. Listen to useful sentences</h3><div class="listen-grid"><div class="listen-card"><img src="assets/vocabulary/living-room.webp" alt="" loading="lazy"><p>There is a sofa in the living room.</p><button type="button" class="listen-demo" data-audio="There is a sofa in the living room." onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="listen-card"><img src="assets/vocabulary/bedroom.webp" alt="" loading="lazy"><p>There are two bedrooms upstairs.</p><button type="button" class="listen-demo" data-audio="There are two bedrooms upstairs." onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="listen-card"><img src="assets/vocabulary/lamp.webp" alt="" loading="lazy"><p>The lamp is next to the bed.</p><button type="button" class="listen-demo" data-audio="The lamp is next to the bed." onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="listen-card"><img src="assets/vocabulary/kitchen.webp" alt="" loading="lazy"><p>My favourite room is the kitchen.</p><button type="button" class="listen-demo" data-audio="My favourite room is the kitchen." onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="listen-card"><img src="assets/vocabulary/apartment.webp" alt="" loading="lazy"><p>We live in a small apartment.</p><button type="button" class="listen-demo" data-audio="We live in a small apartment." onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div></div><h3>3. How to practise</h3><div class="tip-box"><p>Read the question, listen at normal speed, and replay at slow speed if needed. Focus on the key words rather than every word. Choose an answer, then read the transcript and explanation.</p><strong>20 questions · 4 parts · Progress saved to your account</strong></div>
        `,

        questions: [

            /* =====================================
               PART 1 — RECOGNISE WORDS
               ===================================== */

            {
                type: "listening",

                instructions:
                    "Part 1 of 4 — Listen and identify. Select the matching picture.",

                audioText: "Wardrobe",

                question: "Which picture matches the word?",

                options: [
                    "Window",
                    "Wardrobe",
                    "Bathroom",
                    "Bookshelf"
                ],
                optionImages: {"Window": "assets/vocabulary/window.webp", "Wardrobe": "assets/vocabulary/wardrobe.webp", "Bathroom": "assets/vocabulary/bathroom.webp", "Bookshelf": "assets/vocabulary/bookshelf.webp"},

                answer: "Wardrobe",

                explanation:
                    "You heard: Wardrobe. A wardrobe is used for keeping clothes."
            },

            {
                type: "listening",

                instructions:
                    "Part 1 of 4 — Listen and identify. Select the matching picture.",

                audioText: "Curtains",

                question: "Which picture matches the word?",

                options: [
                    "Carpet",
                    "Cupboard",
                    "Curtains",
                    "Kitchen"
                ],
                optionImages: {"Carpet": "assets/vocabulary/carpet.webp", "Cupboard": "assets/vocabulary/cupboard.webp", "Curtains": "assets/vocabulary/curtains.webp", "Kitchen": "assets/vocabulary/kitchen.webp"},

                answer: "Curtains",

                explanation:
                    "You heard: Curtains. Curtains are used to cover windows."
            },

            {
                type: "listening",

                instructions:
                    "Part 1 of 4 — Listen and identify. Select the matching picture.",

                audioText: "Armchair",

                question: "Which picture matches the word?",

                options: [
                    "Armchair",
                    "Apartment",
                    "Carpet",
                    "Bathroom"
                ],
                optionImages: {"Armchair": "assets/vocabulary/armchair.webp", "Apartment": "assets/vocabulary/apartment.webp", "Carpet": "assets/vocabulary/carpet.webp", "Bathroom": "assets/vocabulary/bathroom.webp"},

                answer: "Armchair",

                explanation:
                    "You heard: Armchair. An armchair is a comfortable chair with arms."
            },

            {
                type: "listening",

                instructions:
                    "Part 1 of 4 — Listen and identify. Select the matching picture.",

                audioText: "Dining room",

                question: "Which room matches the audio?",

                options: [
                    "Living room",
                    "Bedroom",
                    "Bathroom",
                    "Dining room"
                ],
                optionImages: {"Living room": "assets/vocabulary/living-room.webp", "Bedroom": "assets/vocabulary/bedroom.webp", "Bathroom": "assets/vocabulary/bathroom.webp", "Dining room": "assets/vocabulary/dining-room.webp"},

                answer: "Dining room",

                explanation:
                    "You heard: Dining room. This is a room where people eat meals."
            },

            {
                type: "listening",

                instructions:
                    "Part 1 of 4 — Listen and identify. Select the matching picture.",

                audioText: "Washing machine",

                question: "Which object matches the audio?",

                options: [
                    "Washing machine",
                    "Bookshelf",
                    "Fridge",
                    "Oven"
                ],
                optionImages: {"Washing machine": "assets/vocabulary/washing-machine.webp", "Bookshelf": "assets/vocabulary/bookshelf.webp", "Fridge": "assets/vocabulary/fridge.webp", "Oven": "assets/vocabulary/oven.webp"},

                answer: "Washing machine",

                explanation:
                    "You heard: Washing machine. We use it to wash clothes."
            },

            /* =====================================
               PART 2 — UNDERSTAND SENTENCES
               ===================================== */

            {
                type: "listening",

                instructions:
                    "Part 2 of 4 — Understand sentences. Listen for the correct information.",

                audioText:
                    "There is a blue sofa in the living room.",

                question: "What colour is the sofa?",

                options: [
                    "Green",
                    "Blue",
                    "Brown",
                    "White"
                ],

                answer: "Blue",

                explanation:
                    "The speaker says: There is a blue sofa in the living room."
            },

            {
                type: "listening",

                instructions:
                    "Part 2 of 4 — Understand sentences.",

                audioText:
                    "There are four chairs in the kitchen.",

                question: "How many chairs are there?",

                options: [
                    "Two",
                    "Three",
                    "Four",
                    "Five"
                ],

                answer: "Four",

                explanation:
                    "The speaker says there are four chairs in the kitchen."
            },

            {
                type: "listening",

                instructions:
                    "Part 2 of 4 — Understand sentences.",

                audioText:
                    "The shoes are under the bed.",

                question: "Where are the shoes?",

                options: [
                    "On the bed",
                    "Under the bed",
                    "Next to the door",
                    "In the wardrobe"
                ],

                answer: "Under the bed",

                explanation:
                    "The speaker says: The shoes are under the bed."
            },

            {
                type: "listening",

                instructions:
                    "Part 2 of 4 — Understand sentences.",

                audioText:
                    "There is a large mirror next to the bathroom door.",

                question: "Where is the mirror?",

                options: [
                    "Above the bed",
                    "Behind the sofa",
                    "Next to the bathroom door",
                    "Under the table"
                ],

                answer: "Next to the bathroom door",

                explanation:
                    "The mirror is next to the bathroom door. Next to means beside."
            },

            {
                type: "listening",

                instructions:
                    "Part 2 of 4 — Understand sentences.",

                audioText:
                    "There are two bedrooms upstairs and a kitchen downstairs.",

                question: "What is downstairs?",

                options: [
                    "The kitchen",
                    "Two bedrooms",
                    "The bathroom",
                    "The garden"
                ],

                answer: "The kitchen",

                explanation:
                    "The bedrooms are upstairs, but the kitchen is downstairs."
            },

            /* =====================================
               PART 3 — UNDERSTAND CONVERSATIONS
               ===================================== */

            {
                type: "listening",

                instructions:
                    "Part 3 of 4 — Understand conversations. Listen to the question and reply.",

                audioText:
                    "Where are my keys? ... They are on the kitchen table.",
                dialogue: ["Where are my keys?", "They are on the kitchen table."],

                question: "Where are the keys?",

                options: [
                    "In the bedroom",
                    "On the kitchen table",
                    "Under the sofa",
                    "Next to the television"
                ],

                answer: "On the kitchen table",

                explanation:
                    "Conversation: Where are my keys? They are on the kitchen table."
            },

            {
                type: "listening",

                instructions:
                    "Part 3 of 4 — Understand conversations.",

                audioText:
                    "Is there a television in your bedroom? ... No, there isn't. There is a television in the living room.",
                dialogue: ["Is there a television in your bedroom?", "No, there isn't. There is a television in the living room."],

                question: "Where is the television?",

                options: [
                    "In the bedroom",
                    "In the kitchen",
                    "In the living room",
                    "In the bathroom"
                ],

                answer: "In the living room",

                explanation:
                    "There is no television in the bedroom. The television is in the living room."
            },

            {
                type: "listening",

                instructions:
                    "Part 3 of 4 — Understand conversations.",

                audioText:
                    "How many bedrooms are there in your house? ... There are three bedrooms.",
                dialogue: ["How many bedrooms are there in your house?", "There are three bedrooms."],

                question: "How many bedrooms are there?",

                options: [
                    "One",
                    "Two",
                    "Three",
                    "Four"
                ],

                answer: "Three",

                explanation:
                    "The answer to the question is: There are three bedrooms."
            },

            {
                type: "listening",

                instructions:
                    "Part 3 of 4 — Understand conversations.",

                audioText:
                    "What is your favourite room? ... My favourite room is the kitchen. I love cooking.",
                dialogue: ["What is your favourite room?", "My favourite room is the kitchen. I love cooking."],

                question: "What is the person's favourite room?",

                options: [
                    "The bedroom",
                    "The kitchen",
                    "The bathroom",
                    "The living room"
                ],

                answer: "The kitchen",

                explanation:
                    "The person's favourite room is the kitchen because they love cooking."
            },

            {
                type: "listening",

                instructions:
                    "Part 3 of 4 — Understand conversations.",

                audioText:
                    "Do you have a garden? ... No, but we have a small balcony.",
                dialogue: ["Do you have a garden?", "No, but we have a small balcony."],

                question: "What does the person have?",

                options: [
                    "A large garden",
                    "A small garden",
                    "A small balcony",
                    "A garage"
                ],

                answer: "A small balcony",

                explanation:
                    "The person does not have a garden, but they have a small balcony."
            },

            /* =====================================
               PART 4 — UNDERSTAND DESCRIPTIONS
               ===================================== */

            {
                type: "listening",

                instructions:
                    "Part 4 of 4 — Understand descriptions. Listen carefully to the whole description.",

                audioText:
                    "Hello. My name is Emma. I live in a small apartment. There are two bedrooms, a kitchen and a living room. My favourite room is the living room.",

                question: "Where does Emma live?",

                options: [
                    "In a large house",
                    "In a small apartment",
                    "In a hotel",
                    "In a big apartment"
                ],

                answer: "In a small apartment",

                explanation:
                    "Emma says: I live in a small apartment."
            },

            {
                type: "listening",

                instructions:
                    "Part 4 of 4 — Understand descriptions.",

                audioText:
                    "This is my bedroom. There is a large bed next to the window. There is a small desk and a chair. My books are on the desk.",

                question: "Where are the books?",

                options: [
                    "On the bed",
                    "In the wardrobe",
                    "On the desk",
                    "Under the chair"
                ],

                answer: "On the desk",

                explanation:
                    "The speaker says: My books are on the desk."
            },

            {
                type: "listening",

                instructions:
                    "Part 4 of 4 — Understand descriptions.",

                audioText:
                    "Our kitchen is small but nice. There is a white fridge and a black oven. There is a round table with three chairs.",

                question: "What colour is the oven?",

                options: [
                    "White",
                    "Black",
                    "Blue",
                    "Grey"
                ],

                answer: "Black",

                explanation:
                    "The fridge is white, but the oven is black."
            },

            {
                type: "listening",

                instructions:
                    "Part 4 of 4 — Understand descriptions.",

                audioText:
                    "My living room is very comfortable. There is a green sofa opposite the television. There are two lamps next to the sofa. There is a carpet on the floor.",

                question: "How many lamps are there?",

                options: [
                    "One",
                    "Two",
                    "Three",
                    "Four"
                ],

                answer: "Two",

                explanation:
                    "There are two lamps next to the sofa."
            },

            {
                type: "listening",

                instructions:
                    "Part 4 of 4 — Understand descriptions.",

                audioText:
                    "We live in a house with three bedrooms. There is a small garden behind the house. There is a garage next to the house. My favourite place is the garden because I like flowers.",

                question: "Where is the garden?",

                options: [
                    "In front of the house",
                    "Next to the garage",
                    "Behind the house",
                    "Between two houses"
                ],

                answer: "Behind the house",

                explanation:
                    "The speaker says: There is a small garden behind the house."
            }

        ]

    }

});


/* =========================================
   UNIT 01 — READING
   ========================================= */

Object.assign(window.FluentStepsLessons, {

    "a1-unit01-reading": {

        level: "A1",
        unit: "UNIT 01",
        skill: "READING",

        title: "Reading — Home & Furniture",

        description:
            "Improve your reading comprehension through everyday texts about homes, rooms and furniture.",

        backLink: "a1-unit01.html",

        materialTitle: "Prepare for reading practice",

        shuffleQuestions: false,

        material: `
<style>.read-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:16px 0 24px}.read-card{border:1px solid #e2e8f0;border-radius:16px;padding:14px;background:white;min-width:0}.read-card img{width:100%;aspect-ratio:16/9;object-fit:contain;background:#f5f3ff;border-radius:10px}.read-card strong{display:block;color:#4338ca;margin:8px 0}.read-card p{margin:8px 0}.read-audio{padding:8px 12px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer}.read-example{padding:16px;background:#f5f3ff;border-radius:12px;line-height:1.8}@media(max-width:520px){.read-grid{grid-template-columns:1fr}}</style><h3>Your reading journey</h3><p>Read four short texts about homes. Find names, numbers, rooms and places.</p><div class="read-grid"><div class="read-card"><img src="assets/vocabulary/bedroom.webp" alt="" loading="lazy"><strong>PART 1 · 5 QUESTIONS</strong><h4>My bedroom</h4><p>Read about a room and its furniture.</p></div><div class="read-card"><img src="assets/vocabulary/apartment.webp" alt="" loading="lazy"><strong>PART 2 · 5 QUESTIONS</strong><h4>Emma’s apartment</h4><p>Read about Emma and her home.</p></div><div class="read-card"><img src="assets/vocabulary/house.webp" alt="" loading="lazy"><strong>PART 3 · 5 QUESTIONS</strong><h4>A house for rent</h4><p>Find information in a short advertisement.</p></div><div class="read-card"><img src="assets/vocabulary/dining-room.webp" alt="" loading="lazy"><strong>PART 4 · 5 QUESTIONS</strong><h4>My family’s home</h4><p>Read about a family and their house.</p></div></div><h3>1. Key vocabulary</h3><p>Read the meanings. Listen if you need help with pronunciation.</p><div class="read-grid"><div class="read-card"><strong>Comfortable</strong><p>Nice to sit or relax in</p><button type="button" class="read-audio" data-word="Comfortable" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.word);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="read-card"><strong>Bright</strong><p>Full of light</p><button type="button" class="read-audio" data-word="Bright" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.word);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="read-card"><strong>Quiet</strong><p>Not noisy</p><button type="button" class="read-audio" data-word="Quiet" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.word);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="read-card"><strong>Spacious</strong><p>With a lot of space</p><button type="button" class="read-audio" data-word="Spacious" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.word);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="read-card"><strong>Modern</strong><p>New in style</p><button type="button" class="read-audio" data-word="Modern" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.word);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="read-card"><strong>Rent</strong><p>Pay money to use a home</p><button type="button" class="read-audio" data-word="Rent" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.word);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="read-card"><strong>Furnished</strong><p>With furniture</p><button type="button" class="read-audio" data-word="Furnished" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.word);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="read-card"><strong>Near</strong><p>Not far away</p><button type="button" class="read-audio" data-word="Near" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.word);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="read-card"><strong>Share</strong><p>Use something together</p><button type="button" class="read-audio" data-word="Share" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.word);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div><div class="read-card"><strong>Neighbour</strong><p>A person who lives near you</p><button type="button" class="read-audio" data-word="Neighbour" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.word);u.lang='en-GB';u.rate=0.85;window.speechSynthesis.speak(u);}">🔊 Listen</button></div></div><h3>2. How to read</h3><div class="read-example"><p><strong>Read for the main idea:</strong> What is the text about?</p><p><strong>Find details:</strong> Look for names, numbers and places.</p><p><strong>Check:</strong> Read the important sentence again.</p></div><h3>3. Try a short example</h3><div class="read-card"><img src="assets/vocabulary/kitchen.webp" alt="Illustration of a kitchen" loading="lazy"><div class="read-example">My kitchen is small. There is a white table and there are two chairs.</div><p>How many chairs are there?</p><details><summary>Show answer</summary><p>Two. The text says: “there are two chairs.”</p></details></div><div class="tip-box"><strong>Reading tip:</strong> You do not need to translate every word. Use the text, not the illustration, to find your answer. <p>20 questions · 4 parts · Progress saved to your account</p></div>
        `,

        questions: [

            /* =====================================
               PART 1 — MY BEDROOM
               ===================================== */

            ...[

                {
                    type: "multiple-choice",

                    question: "What colour are the bedroom walls?",

                    options: [
                        "Green",
                        "White",
                        "Blue",
                        "Yellow"
                    ],

                    answer: "White",

                    explanation:
                        "The text says that the walls are white."
                },

                {
                    type: "multiple-choice",

                    question: "Where is the bed?",

                    options: [
                        "Next to the window",
                        "Behind the door",
                        "Under the desk",
                        "Next to the wardrobe"
                    ],

                    answer: "Next to the window",

                    explanation:
                        "There is a bed next to the window."
                },

                {
                    type: "multiple-choice",

                    question: "What is on the desk?",

                    options: [
                        "A television",
                        "A clock and a mirror",
                        "A computer and some books",
                        "A telephone and a lamp"
                    ],

                    answer: "A computer and some books",

                    explanation:
                        "The text says there is a computer and there are some books on the desk."
                },

                {
                    type: "true-false",

                    question:
                        "There is a television in the bedroom.",

                    answer: "False",

                    explanation:
                        "The writer says there isn't a television in the room."
                },

                {
                    type: "multiple-choice",

                    question: "Why does the writer like the bedroom?",

                    options: [
                        "It is very large",
                        "It has a television",
                        "It is quiet and comfortable",
                        "It has two windows"
                    ],

                    answer: "It is quiet and comfortable",

                    explanation:
                        "The writer likes the bedroom because it is quiet and comfortable."
                }

            ].map(question => ({

                ...question,

                instructions:
                    "Part 1 of 4 — Read the text and answer the question.",
                image: "assets/vocabulary/bedroom.webp",
                imageAlt: "Topic illustration",

                passage: `
                    MY BEDROOM

                    My bedroom is small but nice.
                    The walls are white, and there is
                    a blue carpet on the floor.

                    There is a bed next to the window.
                    There is a desk and a chair.
                    There is a computer on the desk,
                    and there are some books.

                    My clothes are in a large wardrobe.
                    There isn't a television in my room.

                    I like my bedroom because it is
                    quiet and comfortable.
                `

            })),

            /* =====================================
               PART 2 — EMMA'S APARTMENT
               ===================================== */

            ...[

                {
                    type: "multiple-choice",

                    question: "Where does Emma live?",

                    options: [
                        "London",
                        "Paris",
                        "Manchester",
                        "Prague"
                    ],

                    answer: "London",

                    explanation:
                        "Emma lives in a small apartment in London."
                },

                {
                    type: "multiple-choice",

                    question: "Who lives with Emma?",

                    options: [
                        "Her brother",
                        "Her parents",
                        "Her sister",
                        "Her friend"
                    ],

                    answer: "Her sister",

                    explanation:
                        "Emma shares the apartment with her sister."
                },

                {
                    type: "multiple-choice",

                    question: "How many bedrooms are there?",

                    options: [
                        "One",
                        "Two",
                        "Three",
                        "Four"
                    ],

                    answer: "Two",

                    explanation:
                        "The apartment has two bedrooms."
                },

                {
                    type: "true-false",

                    question:
                        "There is a large garden outside the apartment.",

                    answer: "False",

                    explanation:
                        "There isn't a garden, but there is a small balcony."
                },

                {
                    type: "multiple-choice",

                    question: "What does Emma do on the balcony?",

                    options: [
                        "She cooks dinner",
                        "She watches television",
                        "She drinks coffee",
                        "She washes clothes"
                    ],

                    answer: "She drinks coffee",

                    explanation:
                        "Emma drinks coffee on the balcony every morning."
                }

            ].map(question => ({

                ...question,

                instructions:
                    "Part 2 of 4 — Read about Emma's apartment.",
                image: "assets/vocabulary/apartment.webp",
                imageAlt: "Topic illustration",

                passage: `
                    EMMA'S APARTMENT

                    My name is Emma. I live in a small
                    apartment in London with my sister.

                    There are two bedrooms, a bathroom,
                    a kitchen and a living room.

                    The living room is bright.
                    There is a grey sofa, a small table
                    and a television.

                    Our kitchen is modern.
                    There is a fridge, an oven and
                    a washing machine.

                    We haven't got a garden, but there
                    is a small balcony.

                    I drink coffee on the balcony
                    every morning.
                `

            })),

            /* =====================================
               PART 3 — A HOUSE FOR RENT
               ===================================== */

            ...[

                {
                    type: "multiple-choice",

                    question: "How many bedrooms does the house have?",

                    options: [
                        "One",
                        "Two",
                        "Three",
                        "Four"
                    ],

                    answer: "Three",

                    explanation:
                        "The advertisement says the house has three bedrooms."
                },

                {
                    type: "multiple-choice",

                    question: "How much is the monthly rent?",

                    options: [
                        "£700",
                        "£800",
                        "£900",
                        "£1,200"
                    ],

                    answer: "£900",

                    explanation:
                        "The monthly rent is £900."
                },

                {
                    type: "multiple-choice",

                    question: "Where is the garden?",

                    options: [
                        "In front of the house",
                        "Behind the house",
                        "Next to the kitchen",
                        "Opposite the supermarket"
                    ],

                    answer: "Behind the house",

                    explanation:
                        "There is a small garden behind the house."
                },

                {
                    type: "true-false",

                    question:
                        "The house is near a supermarket.",

                    answer: "True",

                    explanation:
                        "The advertisement says the house is near a supermarket and a bus stop."
                },

                {
                    type: "multiple-choice",

                    question: "What is included in the house?",

                    options: [
                        "A car",
                        "Furniture",
                        "A swimming pool",
                        "Free food"
                    ],

                    answer: "Furniture",

                    explanation:
                        "The house is furnished. This means furniture is included."
                }

            ].map(question => ({

                ...question,

                instructions:
                    "Part 3 of 4 — Read the rental advertisement.",
                image: "assets/vocabulary/house.webp",
                imageAlt: "Topic illustration",

                passage: `
                    HOUSE FOR RENT

                    Beautiful three-bedroom house
                    in a quiet area.

                    FEATURES:

                    - Three bedrooms
                    - Two bathrooms
                    - Modern kitchen
                    - Spacious living room
                    - Small garden behind the house
                    - Garage

                    The house is fully furnished.

                    It is near a supermarket
                    and a bus stop.

                    Monthly rent: £900

                    Available from 1 September.

                    Contact us for more information.
                `

            })),

            /* =====================================
               PART 4 — MY FAMILY'S HOME
               ===================================== */

            ...[

                {
                    type: "multiple-choice",

                    question: "How many people live in the house?",

                    options: [
                        "Three",
                        "Four",
                        "Five",
                        "Six"
                    ],

                    answer: "Four",

                    explanation:
                        "Daniel lives with his parents and his younger sister. There are four people."
                },

                {
                    type: "multiple-choice",

                    question: "What rooms are upstairs?",

                    options: [
                        "The kitchen and dining room",
                        "The living room and kitchen",
                        "Three bedrooms and a bathroom",
                        "Two bedrooms and a kitchen"
                    ],

                    answer: "Three bedrooms and a bathroom",

                    explanation:
                        "There are three bedrooms and a bathroom upstairs."
                },

                {
                    type: "true-false",

                    question:
                        "The family eats dinner together in the dining room.",

                    answer: "True",

                    explanation:
                        "The text says the family eats dinner together in the dining room."
                },

                {
                    type: "multiple-choice",

                    question: "What does Daniel's mother do in the garden?",

                    options: [
                        "She plays football",
                        "She grows flowers",
                        "She reads books",
                        "She washes the car"
                    ],

                    answer: "She grows flowers",

                    explanation:
                        "Daniel's mother grows flowers in the garden."
                },

                {
                    type: "multiple-choice",

                    question: "What is Daniel's favourite place?",

                    options: [
                        "The kitchen",
                        "The bathroom",
                        "The dining room",
                        "His bedroom"
                    ],

                    answer: "His bedroom",

                    explanation:
                        "Daniel's favourite place is his bedroom, where he reads and studies."
                }

            ].map(question => ({

                ...question,

                instructions:
                    "Part 4 of 4 — Read about Daniel's family home.",
                image: "assets/vocabulary/dining-room.webp",
                imageAlt: "Topic illustration",

                passage: `
                    MY FAMILY'S HOME

                    Hello! My name is Daniel.
                    I live with my parents and my
                    younger sister in a house.

                    Our house has two floors.

                    Downstairs, there is a kitchen,
                    a dining room and a living room.

                    Upstairs, there are three bedrooms
                    and a bathroom.

                    Every evening, we eat dinner
                    together in the dining room.

                    There is a large garden behind
                    our house. My mother grows flowers
                    there, and my sister plays outside.

                    My favourite place is my bedroom.
                    I read books and study at my desk.

                    I love our home because it is
                    comfortable and we are happy there.
                `

            }))

        ]

    }

});


/* =========================================
   UNIT 01 — SPEAKING
   ========================================= */

Object.assign(window.FluentStepsLessons, {

    "a1-unit01-speaking": {

        level: "A1",
        unit: "UNIT 01",
        skill: "SPEAKING",

        title: "Speaking — Home & Furniture",

        description:
            "Build your speaking confidence through pronunciation, everyday conversations and descriptions of homes.",

        backLink: "a1-unit01.html",

        materialTitle: "Prepare for speaking practice",

        shuffleQuestions: false,

        material: `
<style>.speak-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:16px 0 24px}.speak-card{border:1px solid #e2e8f0;border-radius:16px;padding:14px;background:white;min-width:0}.speak-card img{width:100%;aspect-ratio:16/9;object-fit:contain;background:#f5f3ff;border-radius:10px}.speak-card strong{display:block;color:#4338ca;margin:8px 0}.speak-card p{margin:8px 0}.speak-audio{padding:8px 12px;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;color:#4338ca;cursor:pointer;margin:4px}.speak-check label{display:flex;align-items:flex-start;gap:8px;margin:10px 0}.speak-check input{width:18px;height:18px;flex-shrink:0}@media(max-width:520px){.speak-grid{grid-template-columns:1fr}}</style>
<h3>🎙️ Your speaking journey</h3><p>Listen, repeat, record and speak about your home in simple English.</p><div class="speak-grid"><div class="speak-card"><img src="assets/vocabulary/sofa.webp" alt="" loading="lazy"><strong>PART 1 · Pronunciation</strong><p>5 tasks — Listen and repeat words.</p></div><div class="speak-card"><img src="assets/vocabulary/bedroom.webp" alt="" loading="lazy"><strong>PART 2 · Sentence practice</strong><p>5 tasks — Say complete sentences.</p></div><div class="speak-card"><img src="assets/vocabulary/apartment.webp" alt="" loading="lazy"><strong>PART 3 · Everyday conversations</strong><p>5 tasks — Answer questions about your home.</p></div><div class="speak-card"><img src="assets/vocabulary/house.webp" alt="" loading="lazy"><strong>PART 4 · Independent speaking</strong><p>5 tasks — Describe your home and ask questions.</p></div></div><h3>1. Warm up your voice</h3><p>Listen at normal or slow speed. Repeat each word aloud.</p><div class="speak-grid"><div class="speak-card"><img src="assets/vocabulary/sofa.webp" alt="" loading="lazy"><strong>Sofa</strong><p>Two syllables: SO-fa.</p><button type="button" class="speak-audio" data-audio="Sofa" data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Listen</button><button type="button" class="speak-audio" data-audio="Sofa" data-rate="0.65" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🐢 Slow</button></div><div class="speak-card"><img src="assets/vocabulary/chair.webp" alt="" loading="lazy"><strong>Chair</strong><p>One syllable.</p><button type="button" class="speak-audio" data-audio="Chair" data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Listen</button><button type="button" class="speak-audio" data-audio="Chair" data-rate="0.65" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🐢 Slow</button></div><div class="speak-card"><img src="assets/vocabulary/bedroom.webp" alt="" loading="lazy"><strong>Bedroom</strong><p>Stress BED.</p><button type="button" class="speak-audio" data-audio="Bedroom" data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Listen</button><button type="button" class="speak-audio" data-audio="Bedroom" data-rate="0.65" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🐢 Slow</button></div><div class="speak-card"><img src="assets/vocabulary/wardrobe.webp" alt="" loading="lazy"><strong>Wardrobe</strong><p>Stress WAR.</p><button type="button" class="speak-audio" data-audio="Wardrobe" data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Listen</button><button type="button" class="speak-audio" data-audio="Wardrobe" data-rate="0.65" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🐢 Slow</button></div><div class="speak-card"><img src="assets/vocabulary/washing-machine.webp" alt="" loading="lazy"><strong>Washing machine</strong><p>Say both words clearly.</p><button type="button" class="speak-audio" data-audio="Washing machine" data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Listen</button><button type="button" class="speak-audio" data-audio="Washing machine" data-rate="0.65" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🐢 Slow</button></div></div><h3>2. Useful speaking phrases</h3><div class="speak-grid"><div class="speak-card"><img src="assets/vocabulary/apartment.webp" alt="" loading="lazy"><strong>I live in an apartment.</strong><p>Say where you live.</p><button type="button" class="speak-audio" data-audio="I live in an apartment." data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Listen</button><button type="button" class="speak-audio" data-audio="I live in an apartment." data-rate="0.65" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🐢 Slow</button></div><div class="speak-card"><img src="assets/vocabulary/living-room.webp" alt="" loading="lazy"><strong>There is a sofa in the living room.</strong><p>Describe one object.</p><button type="button" class="speak-audio" data-audio="There is a sofa in the living room." data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Listen</button><button type="button" class="speak-audio" data-audio="There is a sofa in the living room." data-rate="0.65" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🐢 Slow</button></div><div class="speak-card"><img src="assets/vocabulary/dining-room.webp" alt="" loading="lazy"><strong>There are two chairs.</strong><p>Describe more than one object.</p><button type="button" class="speak-audio" data-audio="There are two chairs." data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Listen</button><button type="button" class="speak-audio" data-audio="There are two chairs." data-rate="0.65" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🐢 Slow</button></div><div class="speak-card"><img src="assets/vocabulary/bedroom.webp" alt="" loading="lazy"><strong>My favourite room is my bedroom.</strong><p>Say which room you like.</p><button type="button" class="speak-audio" data-audio="My favourite room is my bedroom." data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Listen</button><button type="button" class="speak-audio" data-audio="My favourite room is my bedroom." data-rate="0.65" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🐢 Slow</button></div><div class="speak-card"><img src="assets/vocabulary/house.webp" alt="" loading="lazy"><strong>Is there a garden?</strong><p>Ask about a home.</p><button type="button" class="speak-audio" data-audio="Is there a garden?" data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Listen</button><button type="button" class="speak-audio" data-audio="Is there a garden?" data-rate="0.65" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🐢 Slow</button></div><div class="speak-card"><img src="assets/vocabulary/kitchen.webp" alt="" loading="lazy"><strong>How many rooms are there?</strong><p>Ask about the number of rooms.</p><button type="button" class="speak-audio" data-audio="How many rooms are there?" data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Listen</button><button type="button" class="speak-audio" data-audio="How many rooms are there?" data-rate="0.65" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🐢 Slow</button></div></div><h3>3. Practise a conversation</h3><div class="speak-card"><img src="assets/vocabulary/house.webp" alt="House"><p><strong>A: Do you live in a house or an apartment?</strong></p><button type="button" class="speak-audio" data-audio="Do you live in a house or an apartment?" data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Question</button><p>Answer aloud first.</p><details><summary>Show example answer</summary><p>B: I live in a house.</p><button type="button" class="speak-audio" data-audio="I live in a house." data-rate="0.85" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(this.dataset.audio);u.lang='en-GB';u.rate=Number(this.dataset.rate);window.speechSynthesis.speak(u);}">🔊 Answer</button></details></div><h3>4. How to practise</h3><div class="tip-box"><p>Listen to the prompt, speak aloud, record if you wish, and play back your recording. Compare with the model answer. Your own answers can be different.</p><p>Recordings are for local practice. Pronunciation is not automatically graded. Completion is saved to your account.</p></div><h3>5. Self-assessment</h3><p>Use this checklist before or after practice. These checks are not saved.</p><div class="speak-check"><label><input type="checkbox">I can say furniture words clearly.</label><label><input type="checkbox">I can use there is and there are.</label><label><input type="checkbox">I can answer simple questions about my home.</label><label><input type="checkbox">I can describe a room in several sentences.</label></div>
        `,

        questions: [

            /* =====================================
               PART 1 — VOCABULARY PRONUNCIATION
               ===================================== */

            {
                type: "speaking",
                image: "assets/vocabulary/sofa.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Part 1 of 4 — Listen, repeat and record.",

                emoji: "🛋️",

                question: "Say the word: Sofa",

                audioText: "Sofa",

                modelAnswer: "Sofa",

                explanation:
                    "Practise saying the word slowly and clearly."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/chair.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Listen and repeat the word.",

                emoji: "🪑",

                question: "Say the word: Chair",

                audioText: "Chair",

                modelAnswer: "Chair",

                explanation:
                    "Listen carefully to the vowel sound."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/bedroom.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Listen and repeat the word.",

                emoji: "🛏️",

                question: "Say the word: Bedroom",

                audioText: "Bedroom",

                modelAnswer: "Bedroom",

                explanation:
                    "The main stress is on the first syllable."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/wardrobe.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Listen and repeat the word.",

                question: "Say the word: Wardrobe",

                audioText: "Wardrobe",

                modelAnswer: "Wardrobe",

                explanation:
                    "Say both syllables clearly."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/washing-machine.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Listen and repeat the phrase.",

                question: "Say the phrase: Washing machine",

                audioText: "Washing machine",

                modelAnswer: "Washing machine",

                explanation:
                    "Practise saying both words together naturally."
            },

            /* =====================================
               PART 2 — SENTENCE PRACTICE
               ===================================== */

            {
                type: "speaking",
                image: "assets/vocabulary/living-room.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Part 2 of 4 — Listen and repeat the complete sentence.",

                question:
                    "There is a sofa in the living room.",

                audioText:
                    "There is a sofa in the living room.",

                modelAnswer:
                    "There is a sofa in the living room.",

                explanation:
                    "Use there is when describing one object."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/kitchen.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Listen and repeat the complete sentence.",

                question:
                    "There are four chairs in the kitchen.",

                audioText:
                    "There are four chairs in the kitchen.",

                modelAnswer:
                    "There are four chairs in the kitchen.",

                explanation:
                    "Use there are when describing plural objects."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/lamp.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Listen and repeat the complete sentence.",

                question:
                    "The lamp is next to the bed.",

                audioText:
                    "The lamp is next to the bed.",

                modelAnswer:
                    "The lamp is next to the bed.",

                explanation:
                    "Next to means beside something."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/bedroom.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Listen and repeat the complete sentence.",

                question:
                    "There isn't a television in my bedroom.",

                audioText:
                    "There isn't a television in my bedroom.",

                modelAnswer:
                    "There isn't a television in my bedroom.",

                explanation:
                    "Practise using the negative form there isn't."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/kitchen.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Listen and repeat the complete sentence.",

                question:
                    "My favourite room is the kitchen.",

                audioText:
                    "My favourite room is the kitchen.",

                modelAnswer:
                    "My favourite room is the kitchen.",

                explanation:
                    "Use favourite to talk about something you like most."
            },

            /* =====================================
               PART 3 — EVERYDAY CONVERSATIONS
               ===================================== */

            {
                type: "speaking",
                image: "assets/vocabulary/apartment.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Part 3 of 4 — Listen to the question and answer aloud.",

                question:
                    "Do you live in a house or an apartment?",

                audioText:
                    "Do you live in a house or an apartment?",

                modelAnswer:
                    "I live in an apartment.",

                explanation:
                    "Give a complete sentence using I live in."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/bedroom.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Answer the question using your own information.",

                question:
                    "How many bedrooms are there in your home?",

                audioText:
                    "How many bedrooms are there in your home?",

                modelAnswer:
                    "There are two bedrooms in my home.",

                explanation:
                    "Use there is for one bedroom and there are for two or more."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/living-room.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Answer the question using your own information.",

                question:
                    "What is in your living room?",

                audioText:
                    "What is in your living room?",

                modelAnswer:
                    "There is a sofa, a television and a small table.",

                explanation:
                    "Name two or three objects in your living room."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/wardrobe.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Answer the question in a complete sentence.",

                question:
                    "Where do you keep your clothes?",

                audioText:
                    "Where do you keep your clothes?",

                modelAnswer:
                    "I keep my clothes in a wardrobe.",

                explanation:
                    "Use in to describe where your clothes are."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/bedroom.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Answer the question and give a reason.",

                question:
                    "What is your favourite room and why?",

                audioText:
                    "What is your favourite room and why?",

                modelAnswer:
                    "My favourite room is my bedroom because it is quiet and comfortable.",

                explanation:
                    "Use because to explain your answer."
            },

            /* =====================================
               PART 4 — INDEPENDENT SPEAKING
               ===================================== */

            {
                type: "speaking",
                image: "assets/vocabulary/bedroom.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Part 4 of 4 — Speak for 20 to 30 seconds.",

                emoji: "🛏️",

                question:
                    "Describe your bedroom.",

                passage:
                    "Talk about its size, colours, furniture and the location of objects.",

                modelAnswer:
                    "My bedroom is small but comfortable. There is a bed next to the window. There is a desk and a chair. My clothes are in a wardrobe. The walls are white.",

                explanation:
                    "Try to use at least four complete sentences."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/kitchen.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Speak for 20 to 30 seconds.",

                emoji: "🍳",

                question:
                    "Describe your kitchen.",

                passage:
                    "Talk about the furniture, kitchen appliances and what you do there.",

                modelAnswer:
                    "My kitchen is bright. There is a fridge and an oven. There are four chairs and a table. I cook dinner in the kitchen every evening.",

                explanation:
                    "Include furniture and everyday activities."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/house.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Imagine you are talking to a landlord.",

                emoji: "🏡",

                question:
                    "Ask three questions about a house for rent.",

                passage:
                    "Ask about bedrooms, furniture and the monthly rent.",

                modelAnswer:
                    "How many bedrooms are there? Is there any furniture? How much is the monthly rent?",

                explanation:
                    "Practise forming three different questions."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/house.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Speak for 30 to 45 seconds.",

                question:
                    "Describe your dream home.",

                passage:
                    "Talk about the rooms, furniture, garden and location.",

                modelAnswer:
                    "My dream home is a big house. There are four bedrooms and two bathrooms. There is a modern kitchen and a large living room. There is a beautiful garden behind the house.",

                explanation:
                    "Use your imagination and familiar vocabulary."
            },

            {
                type: "speaking",
                image: "assets/vocabulary/house.webp",
                imageAlt: "Speaking topic illustration",

                instructions:
                    "Final speaking challenge — Speak for 30 to 60 seconds.",

                emoji: "🏠",

                question:
                    "Tell me about your home.",

                passage:
                    "Where do you live? Who lives with you? How many rooms are there? What is your favourite room? Why do you like your home?",

                modelAnswer:
                    "I live in an apartment with my family. There are two bedrooms, a kitchen, a bathroom and a living room. My favourite room is the living room because I can relax there. There is a comfortable sofa and a television. I like my home because my family is there.",

                explanation:
                    "Try to speak independently without reading the model answer."
            }

        ]

    }

});

/* UNIT 01 - WRITING 2.0 */
Object.assign(window.FluentStepsLessons, {
    "a1-unit01-writing": {
        "level": "A1",
        "unit": "UNIT 01",
        "skill": "WRITING",
        "title": "Writing — Home & Furniture",
        "description": "Practise spelling, building sentences and writing short texts about your home.",
        "backLink": "a1-unit01.html",
        "materialTitle": "Prepare for writing practice",
        "shuffleQuestions": false,
        "material": "<style>.write-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:16px 0 24px}.write-card{border:1px solid #e2e8f0;border-radius:16px;padding:14px;background:white;min-width:0}.write-card img{width:100%;aspect-ratio:16/9;object-fit:contain;background:#f5f3ff;border-radius:10px}.write-card strong{display:block;color:#4338ca;margin:8px 0}.write-card p{margin:8px 0}.write-example{padding:14px;background:#f5f3ff;border-radius:12px;margin:12px 0}.write-check label{display:block;padding:8px 0;cursor:pointer}@media(max-width:520px){.write-grid{grid-template-columns:1fr}}</style>\n<h3>✍️ Your writing journey</h3><p>Learn to write simple words, sentences and short texts about your home.</p><div class=\"write-grid\"><div class=\"write-card\"><img src=\"assets/vocabulary/wardrobe.webp\" alt=\"\" loading=\"lazy\"><strong>PART 1 · Spell words</strong><p>Write the names of furniture and household objects.</p><p>5 exercises</p></div><div class=\"write-card\"><img src=\"assets/vocabulary/kitchen.webp\" alt=\"\" loading=\"lazy\"><strong>PART 2 · Complete sentences</strong><p>Choose the correct grammar and missing words.</p><p>5 exercises</p></div><div class=\"write-card\"><img src=\"assets/vocabulary/bedroom.webp\" alt=\"\" loading=\"lazy\"><strong>PART 3 · Build sentences</strong><p>Put words in the correct order.</p><p>5 exercises</p></div><div class=\"write-card\"><img src=\"assets/vocabulary/house.webp\" alt=\"\" loading=\"lazy\"><strong>PART 4 · Write independently</strong><p>Describe rooms, write a message and describe your dream home.</p><p>5 exercises</p></div></div><h3>1. Spell useful words</h3><div class=\"write-grid\"><div class=\"write-card\"><img src=\"assets/vocabulary/wardrobe.webp\" alt=\"\" loading=\"lazy\"><strong>wardrobe</strong><p>Look, cover the word, write it, then check.</p></div><div class=\"write-card\"><img src=\"assets/vocabulary/bookshelf.webp\" alt=\"\" loading=\"lazy\"><strong>bookshelf</strong><p>Look, cover the word, write it, then check.</p></div><div class=\"write-card\"><img src=\"assets/vocabulary/curtains.webp\" alt=\"\" loading=\"lazy\"><strong>curtains</strong><p>Look, cover the word, write it, then check.</p></div><div class=\"write-card\"><img src=\"assets/vocabulary/washing-machine.webp\" alt=\"\" loading=\"lazy\"><strong>washing machine</strong><p>Look, cover the word, write it, then check.</p></div></div><h3>2. Build clear sentences</h3><div class=\"write-example\"><p><strong>One thing:</strong> There is a bed in my room.</p><p><strong>More than one:</strong> There are two chairs in the kitchen.</p><p><strong>Location:</strong> The lamp is next to the bed.</p><p><strong>Question:</strong> Is there a garden?</p><p>Use a before a consonant sound (a bed) and an before a vowel sound (an oven).</p></div><h3>3. Capital letters and punctuation</h3><div class=\"write-example\"><p>✗ my room is small</p><p>✓ My room is small.</p><p>Start a sentence with a capital letter. Always write I with a capital letter. Finish a statement with a full stop and a question with a question mark.</p></div><h3>4. From sentences to a short text</h3><div class=\"write-card\"><img src=\"assets/vocabulary/bedroom.webp\" alt=\"Bedroom\" loading=\"lazy\"><strong>My bedroom</strong><p>My bedroom is small. There is a bed and a wardrobe. There is a lamp next to the bed. I like my bedroom because it is quiet.</p><p>Start with the room, name the furniture, describe locations, then give your opinion.</p></div><h3>5. Check your writing</h3><div class=\"write-example write-check\"><label><input type=\"checkbox\"> I answered the question.</label><label><input type=\"checkbox\"> I checked my spelling.</label><label><input type=\"checkbox\"> I used capital letters and punctuation.</label><label><input type=\"checkbox\"> I checked there is / there are.</label><label><input type=\"checkbox\"> I checked word order.</label><p>This checklist is for your own practice and is not saved.</p></div><div class=\"tip-box\"><strong>20 exercises · 15 graded · 5 self-assessed</strong><p>Complete all 20 exercises. Your score is based on the first 15. Compare your independent writing with the model answers; these tasks are not automatically graded. Capitalisation and final punctuation are not scored automatically, so check them yourself. Your overall lesson result is saved to your account, not your written texts.</p></div>",
        "questions": [
            {
                "type": "text-input",
                "question": "Furniture for clothes. Write the word.",
                "image": "assets/vocabulary/wardrobe.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Correct spelling: wardrobe.",
                "answer": "wardrobe",
                "instructions": "Part 1 of 4 — Spell the word. Do not include an article."
            },
            {
                "type": "text-input",
                "question": "Furniture for books. Write the word.",
                "image": "assets/vocabulary/bookshelf.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Correct spelling: bookshelf.",
                "answer": "bookshelf",
                "instructions": "Part 1 of 4 — Spell the word. Do not include an article."
            },
            {
                "type": "text-input",
                "question": "They cover windows. Write the word.",
                "image": "assets/vocabulary/curtains.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Correct spelling: curtains.",
                "answer": "curtains",
                "instructions": "Part 1 of 4 — Spell the word. Do not include an article."
            },
            {
                "type": "text-input",
                "question": "It keeps food cold. Write the word.",
                "image": "assets/vocabulary/fridge.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Correct spelling: fridge.",
                "answer": "fridge",
                "instructions": "Part 1 of 4 — Spell the word. Do not include an article."
            },
            {
                "type": "text-input",
                "question": "It washes clothes. Write the word.",
                "image": "assets/vocabulary/washing-machine.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Correct spelling: washing machine.",
                "answer": "washing machine",
                "instructions": "Part 1 of 4 — Spell the word. Do not include an article."
            },
            {
                "type": "fill-blank",
                "question": "There _____ a bed in my room.",
                "image": "assets/vocabulary/bed.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Use is with one thing.",
                "answer": "is",
                "instructions": "Part 2 of 4 — Type the missing word."
            },
            {
                "type": "fill-blank",
                "question": "There _____ two chairs in the kitchen.",
                "image": "assets/vocabulary/chair.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Use are with plural nouns.",
                "answer": "are",
                "instructions": "Part 2 of 4 — Type the missing word."
            },
            {
                "type": "fill-blank",
                "question": "There is _____ oven in the kitchen.",
                "image": "assets/vocabulary/oven.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Use an before a vowel sound.",
                "answer": "an",
                "instructions": "Part 2 of 4 — Type the missing word."
            },
            {
                "type": "fill-blank",
                "question": "The cat is _____ the box.",
                "image": "assets/grammar/behind.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Behind means at the back of something.",
                "answer": "behind",
                "instructions": "Part 2 of 4 — Type the missing word."
            },
            {
                "type": "fill-blank",
                "question": "The cat is _____ two boxes.",
                "image": "assets/grammar/between.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Between means in the middle of two things.",
                "answer": "between",
                "instructions": "Part 2 of 4 — Type the missing word."
            },
            {
                "type": "sentence-building",
                "question": "Put the words in order.",
                "image": "assets/vocabulary/lamp.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "There is introduces one thing.",
                "words": [
                    "There",
                    "is",
                    "a",
                    "lamp",
                    "in",
                    "my",
                    "bedroom"
                ],
                "answer": "There is a lamp in my bedroom",
                "instructions": "Part 3 of 4 — Build a complete sentence."
            },
            {
                "type": "sentence-building",
                "question": "Put the words in order.",
                "image": "assets/vocabulary/window.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "There are introduces more than one thing.",
                "words": [
                    "There",
                    "are",
                    "two",
                    "windows",
                    "in",
                    "my",
                    "room"
                ],
                "answer": "There are two windows in my room",
                "instructions": "Part 3 of 4 — Build a complete sentence."
            },
            {
                "type": "sentence-building",
                "question": "Put the words in order.",
                "image": "assets/grammar/under.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Use under to describe position.",
                "words": [
                    "The",
                    "cat",
                    "is",
                    "under",
                    "the",
                    "table"
                ],
                "answer": "The cat is under the table",
                "instructions": "Part 3 of 4 — Build a complete sentence."
            },
            {
                "type": "sentence-building",
                "question": "Put the words in order.",
                "image": "assets/vocabulary/garden.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Start a singular question with Is there.",
                "words": [
                    "Is",
                    "there",
                    "a",
                    "garden"
                ],
                "answer": "Is there a garden",
                "instructions": "Part 3 of 4 — Build a complete sentence."
            },
            {
                "type": "sentence-building",
                "question": "Put the words in order.",
                "image": "assets/vocabulary/kitchen.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Use My favourite room is to express a preference.",
                "words": [
                    "My",
                    "favourite",
                    "room",
                    "is",
                    "the",
                    "kitchen"
                ],
                "answer": "My favourite room is the kitchen",
                "instructions": "Part 3 of 4 — Build a complete sentence."
            },
            {
                "type": "writing",
                "question": "Describe your bedroom",
                "image": "assets/vocabulary/bedroom.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Check there is and the names of furniture.",
                "passage": "Write two sentences. Name two things in your bedroom.",
                "minWords": 8,
                "modelAnswer": "There is a bed in my bedroom. There is a desk next to the window.",
                "instructions": "Part 4 of 4 — Write your own answer (at least 8 words), then compare it with the model."
            },
            {
                "type": "writing",
                "question": "Describe your kitchen",
                "image": "assets/vocabulary/kitchen.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Check a/an and singular or plural nouns.",
                "passage": "Write two or three sentences. Say what is in your kitchen.",
                "minWords": 12,
                "modelAnswer": "My kitchen is small. There is a fridge and an oven. There are two chairs.",
                "instructions": "Part 4 of 4 — Write your own answer (at least 12 words), then compare it with the model."
            },
            {
                "type": "writing",
                "question": "Write about your favourite room",
                "image": "assets/vocabulary/living-room.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Check capital letters, full stops and your reason.",
                "passage": "Name your favourite room. Describe it and say why you like it.",
                "minWords": 15,
                "modelAnswer": "My favourite room is the living room. There is a big sofa. I like this room because it is comfortable.",
                "instructions": "Part 4 of 4 — Write your own answer (at least 15 words), then compare it with the model."
            },
            {
                "type": "writing",
                "question": "Write a message to a friend",
                "image": "assets/vocabulary/apartment.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Check that your message has a greeting and clear details.",
                "passage": "Tell a friend about your home. Say where you live and name some rooms.",
                "minWords": 20,
                "modelAnswer": "Hi Anna! I live in a small flat. There are two bedrooms and a kitchen. There is a nice living room. I like my flat.",
                "instructions": "Part 4 of 4 — Write your own answer (at least 20 words), then compare it with the model."
            },
            {
                "type": "writing",
                "question": "Describe your dream home",
                "image": "assets/vocabulary/house.webp",
                "imageAlt": "Illustration for the exercise",
                "explanation": "Check sentence order, spelling, punctuation and prepositions.",
                "passage": "Write four or five simple sentences about your dream home. Include rooms, furniture and locations.",
                "minWords": 25,
                "modelAnswer": "My dream home is a small house. There are three bedrooms. There is a big kitchen. There is a garden behind the house. My favourite room is the living room.",
                "instructions": "Part 4 of 4 — Write your own answer (at least 25 words), then compare it with the model."
            }
        ]
    }
});


Object.assign(window.FluentStepsLessons, {
    "a1-unit01-assessment": {
        "level": "A1",
        "unit": "UNIT 01",
        "skill": "FINAL ASSESSMENT",
        "title": "Final Assessment — Home & Furniture",
        "description": "Demonstrate your knowledge of all six skills in Unit 01.",
        "backLink": "a1-unit01.html",
        "materialTitle": "Before you begin",
        "shuffleQuestions": false,
        "assessmentMode": true,
        "passingPercentage": 80,
        "material": "<h3>Unit 01 Final Assessment</h3><p>50 exercises · 45–60 minutes recommended.</p><div class=\"tip-box\"><strong>Passing target: 32 out of 40 graded questions (80%).</strong><p>Complete all five speaking and five writing tasks as well. These are self-assessed and do not affect your percentage.</p></div><h3>Assessment sections</h3><ol><li>Vocabulary — 10 questions</li><li>Grammar — 10 questions</li><li>Listening — 10 questions</li><li>Reading — 10 questions</li><li>Speaking — 5 tasks</li><li>Writing — 5 tasks</li></ol><p>Work independently. Listen carefully, record your speaking answers and write your own responses.</p>",
        "questions": [
            {
                "type": "picture",
                "instructions": "Part 1 of 6 — Vocabulary",
                "question": "Choose the word for the picture.",
                "options": [
                    "Desk",
                    "Armchair",
                    "Bed",
                    "Table"
                ],
                "answer": "Armchair",
                "explanation": "The picture shows: armchair.",
                "image": "assets/vocabulary/armchair.webp",
                "imageAlt": "Identify the pictured object"
            },
            {
                "type": "picture",
                "instructions": "Part 1 of 6 — Vocabulary",
                "question": "Choose the word for the picture.",
                "options": [
                    "Cupboard",
                    "Carpet",
                    "Curtains",
                    "Clock"
                ],
                "answer": "Cupboard",
                "explanation": "The picture shows: cupboard.",
                "image": "assets/vocabulary/cupboard.webp",
                "imageAlt": "Identify the pictured object"
            },
            {
                "type": "picture",
                "instructions": "Part 1 of 6 — Vocabulary",
                "question": "Choose the word for the picture.",
                "options": [
                    "Garden",
                    "Hallway",
                    "Balcony",
                    "Kitchen"
                ],
                "answer": "Balcony",
                "explanation": "The picture shows: balcony.",
                "image": "assets/vocabulary/balcony.webp",
                "imageAlt": "Identify the pictured object"
            },
            {
                "type": "picture",
                "instructions": "Part 1 of 6 — Vocabulary",
                "question": "Choose the word for the picture.",
                "options": [
                    "Mirror",
                    "Lamp",
                    "Oven",
                    "Door"
                ],
                "answer": "Lamp",
                "explanation": "The picture shows: lamp.",
                "image": "assets/vocabulary/lamp.webp",
                "imageAlt": "Identify the pictured object"
            },
            {
                "type": "picture",
                "instructions": "Part 1 of 6 — Vocabulary",
                "question": "Choose the word for the picture.",
                "options": [
                    "Curtains",
                    "Window",
                    "Carpet",
                    "Wardrobe"
                ],
                "answer": "Carpet",
                "explanation": "The picture shows: carpet.",
                "image": "assets/vocabulary/carpet.webp",
                "imageAlt": "Identify the pictured object"
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 1 of 6 — Vocabulary",
                "question": "We eat dinner together in the _____.",
                "options": [
                    "bathroom",
                    "dining room",
                    "hallway",
                    "bedroom"
                ],
                "answer": "dining room",
                "explanation": "The dining room is for meals."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 1 of 6 — Vocabulary",
                "question": "I do my homework at my _____.",
                "options": [
                    "desk",
                    "shower",
                    "fridge",
                    "oven"
                ],
                "answer": "desk",
                "explanation": "A desk is used for studying."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 1 of 6 — Vocabulary",
                "question": "Open the _____ to let fresh air into the room.",
                "options": [
                    "carpet",
                    "lamp",
                    "window",
                    "clock"
                ],
                "answer": "window",
                "explanation": "A window can let fresh air in."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 1 of 6 — Vocabulary",
                "question": "I bake bread in the _____.",
                "options": [
                    "mirror",
                    "oven",
                    "wardrobe",
                    "bookshelf"
                ],
                "answer": "oven",
                "explanation": "An oven is used for baking."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 1 of 6 — Vocabulary",
                "question": "There are flowers and trees in our _____.",
                "options": [
                    "garden",
                    "bathroom",
                    "cupboard",
                    "hallway"
                ],
                "answer": "garden",
                "explanation": "A garden is an outdoor area with plants."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 2 of 6 — Grammar",
                "question": "There _____ a clock on the wall.",
                "options": [
                    "is",
                    "are",
                    "am"
                ],
                "answer": "is",
                "explanation": "A clock is singular."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 2 of 6 — Grammar",
                "question": "There _____ five books on the desk.",
                "options": [
                    "is",
                    "are",
                    "am"
                ],
                "answer": "are",
                "explanation": "Five books is plural."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 2 of 6 — Grammar",
                "question": "There _____ any windows in this room.",
                "options": [
                    "isn't",
                    "aren't",
                    "am not"
                ],
                "answer": "aren't",
                "explanation": "Use aren’t with plural nouns."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 2 of 6 — Grammar",
                "question": "There _____ a balcony in this flat.",
                "options": [
                    "aren't",
                    "isn't",
                    "am not"
                ],
                "answer": "isn't",
                "explanation": "A balcony is singular."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 2 of 6 — Grammar",
                "question": "_____ there an oven in the kitchen?",
                "options": [
                    "Are",
                    "Is",
                    "Am"
                ],
                "answer": "Is",
                "explanation": "An oven is singular."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 2 of 6 — Grammar",
                "question": "_____ there any lamps in the room?",
                "options": [
                    "Is",
                    "Am",
                    "Are"
                ],
                "answer": "Are",
                "explanation": "Lamps is plural."
            },
            {
                "type": "picture",
                "instructions": "Part 2 of 6 — Grammar",
                "question": "Where is the cat in relation to the box?",
                "options": [
                    "behind",
                    "under",
                    "next to"
                ],
                "answer": "behind",
                "explanation": "The cat is behind the box.",
                "image": "assets/grammar/behind.webp",
                "imageAlt": "Identify the pictured object"
            },
            {
                "type": "picture",
                "instructions": "Part 2 of 6 — Grammar",
                "question": "Where is the cat in relation to the box?",
                "options": [
                    "above",
                    "under",
                    "next to"
                ],
                "answer": "above",
                "explanation": "The cat is above the box.",
                "image": "assets/grammar/above.webp",
                "imageAlt": "Identify the pictured object"
            },
            {
                "type": "picture",
                "instructions": "Part 2 of 6 — Grammar",
                "question": "Where is the cat in relation to the box?",
                "options": [
                    "in front of",
                    "under",
                    "next to"
                ],
                "answer": "in front of",
                "explanation": "The cat is in front of the box.",
                "image": "assets/grammar/in-front-of.webp",
                "imageAlt": "Identify the pictured object"
            },
            {
                "type": "sentence-building",
                "instructions": "Part 2 of 6 — Grammar",
                "question": "Build a question about windows.",
                "words": [
                    "Are",
                    "there",
                    "two",
                    "windows"
                ],
                "answer": "Are there two windows",
                "explanation": "Use Are there for plural questions."
            },
            {
                "type": "listening",
                "instructions": "Part 3 of 6 — Listening",
                "question": "What colour is the carpet?",
                "options": [
                    "Blue",
                    "Green",
                    "Red",
                    "White"
                ],
                "answer": "Green",
                "explanation": "You heard: The carpet in my bedroom is green.",
                "audioText": "The carpet in my bedroom is green."
            },
            {
                "type": "listening",
                "instructions": "Part 3 of 6 — Listening",
                "question": "How many chairs are there?",
                "options": [
                    "Four",
                    "Five",
                    "Six",
                    "Seven"
                ],
                "answer": "Six",
                "explanation": "You heard: There are six chairs around the dining table.",
                "audioText": "There are six chairs around the dining table."
            },
            {
                "type": "listening",
                "instructions": "Part 3 of 6 — Listening",
                "question": "Where is the bag?",
                "options": [
                    "On the desk",
                    "Behind the door",
                    "Under the bed",
                    "In the kitchen"
                ],
                "answer": "Behind the door",
                "explanation": "You heard: My bag is behind the door.",
                "audioText": "My bag is behind the door."
            },
            {
                "type": "listening",
                "instructions": "Part 3 of 6 — Listening",
                "question": "Which room is upstairs?",
                "options": [
                    "Kitchen",
                    "Dining room",
                    "Bathroom",
                    "Living room"
                ],
                "answer": "Bathroom",
                "explanation": "You heard: The bathroom is upstairs.",
                "audioText": "The bathroom is upstairs."
            },
            {
                "type": "listening",
                "instructions": "Part 3 of 6 — Listening",
                "question": "What is on the desk?",
                "options": [
                    "A lamp",
                    "A clock",
                    "A mirror",
                    "A book"
                ],
                "answer": "A lamp",
                "explanation": "You heard: There is a small lamp on the desk.",
                "audioText": "There is a small lamp on the desk."
            },
            {
                "type": "listening",
                "instructions": "Part 3 of 6 — Listening",
                "question": "What does the home have?",
                "options": [
                    "A garden",
                    "A balcony",
                    "A garage",
                    "A big kitchen"
                ],
                "answer": "A balcony",
                "explanation": "You heard: Is there a garden? ... No, but there is a balcony.",
                "audioText": "Is there a garden? ... No, but there is a balcony.",
                "dialogue": [
                    "Is there a garden?",
                    "No, but there is a balcony."
                ]
            },
            {
                "type": "listening",
                "instructions": "Part 3 of 6 — Listening",
                "question": "Where is the phone?",
                "options": [
                    "On the bed",
                    "Next to the fridge",
                    "Under the chair",
                    "In the garden"
                ],
                "answer": "Next to the fridge",
                "explanation": "You heard: Where is your phone? ... It is next to the fridge.",
                "audioText": "Where is your phone? ... It is next to the fridge.",
                "dialogue": [
                    "Where is your phone?",
                    "It is next to the fridge."
                ]
            },
            {
                "type": "listening",
                "instructions": "Part 3 of 6 — Listening",
                "question": "How many bedrooms?",
                "options": [
                    "One",
                    "Two",
                    "Three",
                    "Four"
                ],
                "answer": "Two",
                "explanation": "You heard: How many bedrooms are there? ... There are two bedrooms and one bathroom.",
                "audioText": "How many bedrooms are there? ... There are two bedrooms and one bathroom.",
                "dialogue": [
                    "How many bedrooms are there?",
                    "There are two bedrooms and one bathroom."
                ]
            },
            {
                "type": "listening",
                "instructions": "Part 3 of 6 — Listening",
                "question": "Which room is big?",
                "options": [
                    "Kitchen",
                    "Bathroom",
                    "Living room",
                    "Bedroom"
                ],
                "answer": "Living room",
                "explanation": "You heard: I live in a flat. My kitchen is small, but my living room is big.",
                "audioText": "I live in a flat. My kitchen is small, but my living room is big."
            },
            {
                "type": "listening",
                "instructions": "Part 3 of 6 — Listening",
                "question": "What is NOT in the room?",
                "options": [
                    "A bed",
                    "A wardrobe",
                    "A desk",
                    "A bed and a wardrobe"
                ],
                "answer": "A desk",
                "explanation": "You heard: In my room there is a bed and a wardrobe. There is no desk.",
                "audioText": "In my room there is a bed and a wardrobe. There is no desk."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 4 of 6 — Reading",
                "question": "Who lives with Leo?",
                "options": [
                    "His sister",
                    "His friend",
                    "His brother"
                ],
                "answer": "His sister",
                "explanation": "The text gives this information: His sister.",
                "passage": "Hello! I am Leo. I live in a small house with my sister. There are two bedrooms. My bedroom has a white desk and a blue carpet. The kitchen is downstairs. There is a garden in front of the house."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 4 of 6 — Reading",
                "question": "How many bedrooms are there?",
                "options": [
                    "One",
                    "Two",
                    "Three"
                ],
                "answer": "Two",
                "explanation": "The text gives this information: Two.",
                "passage": "Hello! I am Leo. I live in a small house with my sister. There are two bedrooms. My bedroom has a white desk and a blue carpet. The kitchen is downstairs. There is a garden in front of the house."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 4 of 6 — Reading",
                "question": "What colour is the desk?",
                "options": [
                    "Blue",
                    "White",
                    "Green"
                ],
                "answer": "White",
                "explanation": "The text gives this information: White.",
                "passage": "Hello! I am Leo. I live in a small house with my sister. There are two bedrooms. My bedroom has a white desk and a blue carpet. The kitchen is downstairs. There is a garden in front of the house."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 4 of 6 — Reading",
                "question": "Where is the kitchen?",
                "options": [
                    "Upstairs",
                    "Downstairs",
                    "Outside"
                ],
                "answer": "Downstairs",
                "explanation": "The text gives this information: Downstairs.",
                "passage": "Hello! I am Leo. I live in a small house with my sister. There are two bedrooms. My bedroom has a white desk and a blue carpet. The kitchen is downstairs. There is a garden in front of the house."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 4 of 6 — Reading",
                "question": "Where is the garden?",
                "options": [
                    "Behind the house",
                    "In front of the house",
                    "Next to the desk"
                ],
                "answer": "In front of the house",
                "explanation": "The text gives this information: In front of the house.",
                "passage": "Hello! I am Leo. I live in a small house with my sister. There are two bedrooms. My bedroom has a white desk and a blue carpet. The kitchen is downstairs. There is a garden in front of the house."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 4 of 6 — Reading",
                "question": "How many bedrooms are there?",
                "options": [
                    "One",
                    "Two",
                    "Three"
                ],
                "answer": "One",
                "explanation": "The text gives this information: One.",
                "passage": "Flat for rent. There is one bedroom, a bathroom and a large living room. In the kitchen there is a fridge and an oven. There is no washing machine. The living room has two windows and a small balcony."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 4 of 6 — Reading",
                "question": "Which room is large?",
                "options": [
                    "Bathroom",
                    "Living room",
                    "Bedroom"
                ],
                "answer": "Living room",
                "explanation": "The text gives this information: Living room.",
                "passage": "Flat for rent. There is one bedroom, a bathroom and a large living room. In the kitchen there is a fridge and an oven. There is no washing machine. The living room has two windows and a small balcony."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 4 of 6 — Reading",
                "question": "What is in the kitchen?",
                "options": [
                    "A fridge and an oven",
                    "A bed and a desk",
                    "A sofa and a lamp"
                ],
                "answer": "A fridge and an oven",
                "explanation": "The text gives this information: A fridge and an oven.",
                "passage": "Flat for rent. There is one bedroom, a bathroom and a large living room. In the kitchen there is a fridge and an oven. There is no washing machine. The living room has two windows and a small balcony."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 4 of 6 — Reading",
                "question": "Is there a washing machine?",
                "options": [
                    "Yes",
                    "No"
                ],
                "answer": "No",
                "explanation": "The text gives this information: No.",
                "passage": "Flat for rent. There is one bedroom, a bathroom and a large living room. In the kitchen there is a fridge and an oven. There is no washing machine. The living room has two windows and a small balcony."
            },
            {
                "type": "multiple-choice",
                "instructions": "Part 4 of 6 — Reading",
                "question": "How many windows are in the living room?",
                "options": [
                    "One",
                    "Two",
                    "Four"
                ],
                "answer": "Two",
                "explanation": "The text gives this information: Two.",
                "passage": "Flat for rent. There is one bedroom, a bathroom and a large living room. In the kitchen there is a fridge and an oven. There is no washing machine. The living room has two windows and a small balcony."
            },
            {
                "type": "speaking",
                "instructions": "Part 5 of 6 — Speaking · self-assessed",
                "question": "Name three household objects",
                "passage": "Say three things you can find in a bathroom.",
                "modelAnswer": "There is a mirror, a shower and a cupboard.",
                "image": "assets/vocabulary/bathroom.webp",
                "imageAlt": "Topic illustration",
                "explanation": "Check that your answer covers the task and is clear."
            },
            {
                "type": "speaking",
                "instructions": "Part 5 of 6 — Speaking · self-assessed",
                "question": "Ask about a flat",
                "passage": "Ask two questions about rooms or furniture.",
                "modelAnswer": "Is there a balcony? Are there two bedrooms?",
                "image": "assets/vocabulary/apartment.webp",
                "imageAlt": "Topic illustration",
                "explanation": "Check that your answer covers the task and is clear."
            },
            {
                "type": "speaking",
                "instructions": "Part 5 of 6 — Speaking · self-assessed",
                "question": "Explain where things are",
                "passage": "Say where two objects are in an imaginary bedroom.",
                "modelAnswer": "The lamp is next to the bed. The books are on the desk.",
                "image": "assets/vocabulary/bedroom.webp",
                "imageAlt": "Topic illustration",
                "explanation": "Check that your answer covers the task and is clear."
            },
            {
                "type": "speaking",
                "instructions": "Part 5 of 6 — Speaking · self-assessed",
                "question": "Answer a visitor",
                "passage": "A visitor asks: Where is your kitchen? Is there a fridge? Answer both questions.",
                "modelAnswer": "The kitchen is downstairs. Yes, there is a fridge.",
                "image": "assets/vocabulary/kitchen.webp",
                "imageAlt": "Topic illustration",
                "explanation": "Check that your answer covers the task and is clear."
            },
            {
                "type": "speaking",
                "instructions": "Part 5 of 6 — Speaking · self-assessed",
                "question": "Describe a living room",
                "passage": "Say three or four sentences about an imaginary living room.",
                "modelAnswer": "There is a big sofa. There are two chairs. The carpet is green. There is a lamp next to the sofa.",
                "image": "assets/vocabulary/living-room.webp",
                "imageAlt": "Topic illustration",
                "explanation": "Check that your answer covers the task and is clear."
            },
            {
                "type": "writing",
                "instructions": "Part 6 of 6 — Writing · self-assessed",
                "question": "Write about a bathroom",
                "passage": "Write two sentences about things in a bathroom.",
                "modelAnswer": "There is a mirror above the sink. There is a shower.",
                "minWords": 8,
                "explanation": "Check spelling, sentence order, capital letters and full stops."
            },
            {
                "type": "writing",
                "instructions": "Part 6 of 6 — Writing · self-assessed",
                "question": "Write two questions",
                "passage": "Ask a landlord about a garden and bedrooms.",
                "modelAnswer": "Is there a garden? Are there two bedrooms?",
                "minWords": 8,
                "explanation": "Check spelling, sentence order, capital letters and full stops."
            },
            {
                "type": "writing",
                "instructions": "Part 6 of 6 — Writing · self-assessed",
                "question": "Describe object locations",
                "passage": "Write three sentences about where things are in a room.",
                "modelAnswer": "The lamp is on the desk. The chair is next to the bed. The bag is under the chair.",
                "minWords": 12,
                "explanation": "Check spelling, sentence order, capital letters and full stops."
            },
            {
                "type": "writing",
                "instructions": "Part 6 of 6 — Writing · self-assessed",
                "question": "Write a short rental advert",
                "passage": "Describe an imaginary flat. Include rooms and furniture.",
                "modelAnswer": "Small flat for rent. There are two bedrooms and a kitchen. There is a sofa in the living room.",
                "minWords": 15,
                "explanation": "Check spelling, sentence order, capital letters and full stops."
            },
            {
                "type": "writing",
                "instructions": "Part 6 of 6 — Writing · self-assessed",
                "question": "Write a reply to a friend",
                "passage": "Your friend asks about your new home. Write four simple sentences about it.",
                "modelAnswer": "Hi Sam! My new home is a small house. There are two bedrooms. There is a garden behind the house. I like my kitchen.",
                "minWords": 20,
                "explanation": "Check spelling, sentence order, capital letters and full stops."
            }
        ]
    }
});
