/* FluentSteps original A1 Introductions & Greetings — Pilot V1.0 */
(function(){
"use strict";
if (!window.FluentStepsLessons) { console.error("FluentSteps lessons catalogue unavailable."); return; }
window.FluentStepsIntroSpeak=function(text){
  const note=document.querySelector("#material-content .intro-status");
  if(!("speechSynthesis" in window)||typeof window.SpeechSynthesisUtterance!=="function"){if(note)note.textContent="Audio is not available on this device. Read the phrase aloud instead.";return;}
  try {window.speechSynthesis.cancel();const u=new window.SpeechSynthesisUtterance(text);u.lang="en-GB";u.rate=0.82;const voices=window.speechSynthesis.getVoices();const v=voices.find(x=>x.lang.toLowerCase()==="en-gb")||voices.find(x=>/^en(?:-|$)/i.test(x.lang));if(v)u.voice=v;u.onerror=e=>{if(note&&!["interrupted","canceled"].includes(e.error))note.textContent="Playback unavailable. Try again or read aloud.";};if(note)note.textContent="";window.speechSynthesis.speak(u);}catch(e){if(note)note.textContent="Playback unavailable. Read the phrase aloud.";}};
const newLessons={
  "a1-intro-vocabulary": {
    "level": "A1",
    "unit": "UNIT 01",
    "skill": "VOCABULARY",
    "title": "Introductions & Greetings — Vocabulary",
    "description": "Learn everyday greetings, small numbers, days, countries and useful classroom phrases. Listen, say every phrase aloud and practise a first conversation.",
    "backLink": "a1-introductions.html",
    "materialTitle": "Learn, listen and speak",
    "shuffleQuestions": false,
    "material": "<style>.intro-scope{color:#172033}.intro-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 24px}.intro-word{border:1px solid #e6e3f1;border-radius:14px;background:#faf9ff;padding:14px;min-width:0}.intro-word strong{display:block;color:#3730a3;font-size:17px}.intro-word small{display:block;margin:4px 0;color:#475569}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:8px 11px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-callout{background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;padding:14px 18px;margin:16px 0}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-tom{width:min(190px,42%);height:auto;object-fit:contain;float:right;margin:0 0 12px 18px;border-radius:14px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-rule{overflow:hidden}.intro-scope h3{margin:22px 0 10px}.intro-scope ul{padding-left:22px}.intro-scope p{margin:8px 0}@media(max-width:700px){.intro-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:420px){.intro-grid{grid-template-columns:1fr}.intro-tom{float:none;width:130px;margin:8px 0}}</style><div class=\"intro-scope\"><p>Learn a few phrases, listen to each one, and say it aloud. The goal is to greet someone and introduce yourself, not simply recognise words.</p><div class=\"intro-callout\"><strong>Listen → repeat → use it.</strong><p>After each group, close your eyes or look away and say three words or phrases from memory.</p><p>The audio uses your device’s English text-to-speech voice; the final recorded FluentSteps audio will be added later.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div><h3>Greetings and polite replies</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Hello</strong><small>A greeting at any time.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Hello\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Hi</strong><small>An informal greeting.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Hi\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Good morning</strong><small>A greeting in the morning.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good morning\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Good afternoon</strong><small>A greeting in the afternoon.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good afternoon\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Good evening</strong><small>A greeting in the evening.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good evening\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Nice to meet you</strong><small>Say this when you meet someone for the first time.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Thank you</strong><small>Say this after someone helps you.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Thank you\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Please</strong><small>Use this to make a request polite.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Please\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Goodbye</strong><small>Say this when you leave.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Goodbye\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Good night</strong><small>Say this when leaving in the late evening or going to bed.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good night\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><h3>Numbers 0–10</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Zero</strong><small>0</small><button type=\"button\" class=\"intro-audio\" data-text=\"Zero\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>One</strong><small>1</small><button type=\"button\" class=\"intro-audio\" data-text=\"One\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Two</strong><small>2</small><button type=\"button\" class=\"intro-audio\" data-text=\"Two\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Three</strong><small>3</small><button type=\"button\" class=\"intro-audio\" data-text=\"Three\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Four</strong><small>4</small><button type=\"button\" class=\"intro-audio\" data-text=\"Four\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Five</strong><small>5</small><button type=\"button\" class=\"intro-audio\" data-text=\"Five\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Six</strong><small>6</small><button type=\"button\" class=\"intro-audio\" data-text=\"Six\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Seven</strong><small>7</small><button type=\"button\" class=\"intro-audio\" data-text=\"Seven\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Eight</strong><small>8</small><button type=\"button\" class=\"intro-audio\" data-text=\"Eight\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Nine</strong><small>9</small><button type=\"button\" class=\"intro-audio\" data-text=\"Nine\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Ten</strong><small>10</small><button type=\"button\" class=\"intro-audio\" data-text=\"Ten\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><h3>Alphabet: spell your name</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>A</strong><button type=\"button\" class=\"intro-audio\" data-text=\"A\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>B</strong><button type=\"button\" class=\"intro-audio\" data-text=\"B\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>C</strong><button type=\"button\" class=\"intro-audio\" data-text=\"C\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>D</strong><button type=\"button\" class=\"intro-audio\" data-text=\"D\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>E</strong><button type=\"button\" class=\"intro-audio\" data-text=\"E\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>F</strong><button type=\"button\" class=\"intro-audio\" data-text=\"F\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>G</strong><button type=\"button\" class=\"intro-audio\" data-text=\"G\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>H</strong><button type=\"button\" class=\"intro-audio\" data-text=\"H\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>I</strong><button type=\"button\" class=\"intro-audio\" data-text=\"I\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>J</strong><button type=\"button\" class=\"intro-audio\" data-text=\"J\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>K</strong><button type=\"button\" class=\"intro-audio\" data-text=\"K\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>L</strong><button type=\"button\" class=\"intro-audio\" data-text=\"L\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>M</strong><button type=\"button\" class=\"intro-audio\" data-text=\"M\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>N</strong><button type=\"button\" class=\"intro-audio\" data-text=\"N\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>O</strong><button type=\"button\" class=\"intro-audio\" data-text=\"O\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>P</strong><button type=\"button\" class=\"intro-audio\" data-text=\"P\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Q</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Q\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>R</strong><button type=\"button\" class=\"intro-audio\" data-text=\"R\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>S</strong><button type=\"button\" class=\"intro-audio\" data-text=\"S\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>T</strong><button type=\"button\" class=\"intro-audio\" data-text=\"T\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>U</strong><button type=\"button\" class=\"intro-audio\" data-text=\"U\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>V</strong><button type=\"button\" class=\"intro-audio\" data-text=\"V\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>W</strong><button type=\"button\" class=\"intro-audio\" data-text=\"W\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>X</strong><button type=\"button\" class=\"intro-audio\" data-text=\"X\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Y</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Y\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Z</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Z\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><h3>Days of the week</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Monday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Monday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Tuesday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Tuesday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Wednesday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Wednesday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Thursday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Thursday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Friday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Friday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Saturday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Saturday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Sunday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Sunday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><h3>Countries</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Germany</strong><small>Tom is from Germany.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Germany\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Uzbekistan</strong><small>I am from Uzbekistan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Uzbekistan\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Czechia</strong><small>I am from Czechia.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Czechia\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Spain</strong><small>She is from Spain.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Spain\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Poland</strong><small>He is from Poland.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Poland\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Japan</strong><small>She is from Japan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Japan\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><h3>Useful classroom phrases</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>What&#39;s your name?</strong><small>Ask for a name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"What&#39;s your name?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>I&#39;m Tom.</strong><small>Say your name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I&#39;m Tom.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Where are you from?</strong><small>Ask about a country.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Can you repeat that, please?</strong><small>Ask someone to say it again.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Can you repeat that, please?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>How do you spell it?</strong><small>Ask for the letters in a name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"How do you spell it?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>I don&#39;t understand.</strong><small>Say that you need help.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I don&#39;t understand.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Listen, please.</strong><small>A classroom instruction.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Listen, please.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Pronunciation and spelling</strong><p>Listen to your name or say it slowly. Practise with Tom: T – O – M. Emphasise the stressed part of familiar words: GOOD morning, THANK you. Clear communication is the goal, not imitation of a particular accent.</p><button type=\"button\" class=\"intro-audio\" data-text=\"T. O. M.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Hear the letters</button></div><h3>Listen and speak with Tom</h3><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Tom:</strong> Hello! I am Tom. <button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> Hi, Tom. I am Nasiba. <button type=\"button\" class=\"intro-audio\" data-text=\"Hi, Tom. I am Nasiba.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Nice to meet you, Nasiba. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, Nasiba.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> Nice to meet you, too. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, too.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> I am from Uzbekistan. Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"I am from Uzbekistan. Where are you from?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> I am from Germany. <button type=\"button\" class=\"intro-audio\" data-text=\"I am from Germany.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Now you speak.</strong><p>Read both roles aloud. Say the same conversation again without reading, using your own name and country. If you have a partner, take turns.</p></div><h3>Read, understand, then retell</h3><div class=\"intro-rule\"><img class=\"intro-tom\" src=\"assets/homepage/level-a1.webp\" alt=\"FluentSteps A1 learner illustration\" loading=\"lazy\" onerror=\"this.hidden=true\"><p>Hello! I am Tom. I am from Germany. I am a student. Today is Monday.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom. I am from Germany. I am a student. Today is Monday.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Answer aloud: What is his name? Where is he from? What day is it?</p><p>Now retell: <strong>He is Tom. He is from Germany. He is a student.</strong></p><p>Finally, introduce yourself without reading. You may invent your details.</p></div></div>",
    "questions": [
      {
        "type": "multiple-choice",
        "question": "You meet a new classmate at 9 a.m. What do you say?",
        "options": [
          "Good morning",
          "Good night",
          "Goodbye",
          "Thank you"
        ],
        "answer": "Good morning",
        "explanation": "Use Good morning in the morning.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      },
      {
        "type": "multiple-choice",
        "question": "You meet someone for the first time. Which phrase is friendly?",
        "options": [
          "Nice to meet you",
          "Good night",
          "Listen, please",
          "Zero"
        ],
        "answer": "Nice to meet you",
        "explanation": "Use it when meeting someone new.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      },
      {
        "type": "multiple-choice",
        "question": "Someone helps you. What do you say?",
        "options": [
          "Thank you",
          "Monday",
          "Good evening",
          "Japan"
        ],
        "answer": "Thank you",
        "explanation": "Thank you shows appreciation.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      },
      {
        "type": "multiple-choice",
        "question": "You leave your class. What do you say?",
        "options": [
          "Goodbye",
          "Good morning",
          "Hello",
          "Seven"
        ],
        "answer": "Goodbye",
        "explanation": "Say goodbye when leaving.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      },
      {
        "type": "multiple-choice",
        "question": "You see your teacher at 3 p.m. Choose the greeting.",
        "options": [
          "Good afternoon",
          "Good night",
          "Goodbye",
          "Good morning"
        ],
        "answer": "Good afternoon",
        "explanation": "Good afternoon is a daytime greeting after midday.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      },
      {
        "type": "listening",
        "question": "Which number do you hear?",
        "audioText": "Three",
        "options": [
          "2",
          "3",
          "5",
          "7"
        ],
        "answer": "3",
        "explanation": "Three is number 3.",
        "instructions": "Listen, repeat what you hear, then select the answer."
      },
      {
        "type": "listening",
        "question": "Which number do you hear?",
        "audioText": "Zero",
        "options": [
          "0",
          "1",
          "6",
          "10"
        ],
        "answer": "0",
        "explanation": "Zero is number 0.",
        "instructions": "Listen, repeat what you hear, then select the answer."
      },
      {
        "type": "listening",
        "question": "Which number do you hear?",
        "audioText": "Eight",
        "options": [
          "5",
          "6",
          "8",
          "9"
        ],
        "answer": "8",
        "explanation": "Say eight aloud once more.",
        "instructions": "Listen, repeat what you hear, then select the answer."
      },
      {
        "type": "multiple-choice",
        "question": "Which word means 10?",
        "options": [
          "Ten",
          "Two",
          "One",
          "Nine"
        ],
        "answer": "Ten",
        "explanation": "Ten is 10.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      },
      {
        "type": "multiple-choice",
        "question": "Which number comes after four?",
        "options": [
          "Three",
          "Five",
          "Six",
          "Seven"
        ],
        "answer": "Five",
        "explanation": "Four, five, six.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      },
      {
        "type": "listening",
        "question": "Which day do you hear?",
        "audioText": "Monday",
        "options": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Sunday"
        ],
        "answer": "Monday",
        "explanation": "Repeat Monday.",
        "instructions": "Listen, repeat what you hear, then select the answer."
      },
      {
        "type": "listening",
        "question": "Which day do you hear?",
        "audioText": "Thursday",
        "options": [
          "Tuesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "answer": "Thursday",
        "explanation": "Repeat Thursday.",
        "instructions": "Listen, repeat what you hear, then select the answer."
      },
      {
        "type": "multiple-choice",
        "question": "Which day comes after Friday?",
        "options": [
          "Thursday",
          "Monday",
          "Saturday",
          "Wednesday"
        ],
        "answer": "Saturday",
        "explanation": "Friday, Saturday, Sunday.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      },
      {
        "type": "listening",
        "question": "Where is Tom from?",
        "audioText": "I am Tom. I am from Germany.",
        "options": [
          "Germany",
          "Japan",
          "Spain",
          "Poland"
        ],
        "answer": "Germany",
        "explanation": "Say: He is from Germany.",
        "instructions": "Listen, repeat what you hear, then select the answer."
      },
      {
        "type": "listening",
        "question": "Where is Nasiba from?",
        "audioText": "I am from Uzbekistan.",
        "options": [
          "Czechia",
          "Spain",
          "Uzbekistan",
          "Japan"
        ],
        "answer": "Uzbekistan",
        "explanation": "Say: She is from Uzbekistan.",
        "instructions": "Listen, repeat what you hear, then select the answer."
      },
      {
        "type": "multiple-choice",
        "question": "You need to know a new student’s name. What do you ask?",
        "options": [
          "What's your name?",
          "Where are you from?",
          "Good night",
          "Thank you"
        ],
        "answer": "What's your name?",
        "explanation": "Ask for their name with this question.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      },
      {
        "type": "multiple-choice",
        "question": "You want to know someone’s country. What do you ask?",
        "options": [
          "Where are you from?",
          "How do you spell it?",
          "Goodbye",
          "Listen, please."
        ],
        "answer": "Where are you from?",
        "explanation": "This phrase asks about a country.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      },
      {
        "type": "multiple-choice",
        "question": "You cannot hear the teacher clearly. What do you say?",
        "options": [
          "Can you repeat that, please?",
          "Good night",
          "Nice to meet you",
          "I'm Tom."
        ],
        "answer": "Can you repeat that, please?",
        "explanation": "This is a polite request to hear something again.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      },
      {
        "type": "multiple-choice",
        "question": "Which question asks for the letters in a name?",
        "options": [
          "How do you spell it?",
          "Where are you from?",
          "What's your name?",
          "Good morning"
        ],
        "answer": "How do you spell it?",
        "explanation": "Spell a name by saying its letters.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      },
      {
        "type": "multiple-choice",
        "question": "Read: Tom is from Germany. Today is Monday. What day is it?",
        "options": [
          "Monday",
          "Friday",
          "Thursday",
          "Sunday"
        ],
        "answer": "Monday",
        "explanation": "Say the whole sentence: It is Monday.",
        "instructions": "Say your chosen phrase aloud before selecting it."
      }
    ]
  },
  "a1-intro-speaking": {
    "level": "A1",
    "unit": "UNIT 01",
    "skill": "SPEAKING",
    "title": "Introductions & Greetings — Speaking",
    "description": "Practise greetings, introductions and simple questions with Tom. Listen, repeat, change details and speak without reading.",
    "backLink": "a1-introductions.html",
    "materialTitle": "Speak from the first lesson",
    "shuffleQuestions": false,
    "material": "<style>.intro-scope{color:#172033}.intro-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 24px}.intro-word{border:1px solid #e6e3f1;border-radius:14px;background:#faf9ff;padding:14px;min-width:0}.intro-word strong{display:block;color:#3730a3;font-size:17px}.intro-word small{display:block;margin:4px 0;color:#475569}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:8px 11px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-callout{background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;padding:14px 18px;margin:16px 0}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-tom{width:min(190px,42%);height:auto;object-fit:contain;float:right;margin:0 0 12px 18px;border-radius:14px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-rule{overflow:hidden}.intro-scope h3{margin:22px 0 10px}.intro-scope ul{padding-left:22px}.intro-scope p{margin:8px 0}@media(max-width:700px){.intro-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:420px){.intro-grid{grid-template-columns:1fr}.intro-tom{float:none;width:130px;margin:8px 0}}</style><div class=\"intro-scope\"><p>Use short, clear sentences to meet someone, exchange simple information and introduce another person. Work through the tasks aloud. Recording is optional; the lesson records practice completion, not a pronunciation score.</p><div class=\"intro-callout\"><strong>Speaking routine</strong><p>Listen → repeat → change one detail → speak without looking. At the end, record a 30–60 second introduction or practise with a partner.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div><h3>Useful sentence patterns</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>I am / I&#39;m</strong><small>I&#39;m Tom.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I&#39;m Tom.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>You are / You&#39;re</strong><small>You&#39;re a student.</small><button type=\"button\" class=\"intro-audio\" data-text=\"You&#39;re a student.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>He is / He&#39;s</strong><small>He&#39;s from Germany.</small><button type=\"button\" class=\"intro-audio\" data-text=\"He&#39;s from Germany.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>She is / She&#39;s</strong><small>She&#39;s from Uzbekistan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"She&#39;s from Uzbekistan.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>It is / It&#39;s</strong><small>It&#39;s Monday.</small><button type=\"button\" class=\"intro-audio\" data-text=\"It&#39;s Monday.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Is he …?</strong><small>Is he Tom?</small><button type=\"button\" class=\"intro-audio\" data-text=\"Is he Tom?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Are you …?</strong><small>Are you a student?</small><button type=\"button\" class=\"intro-audio\" data-text=\"Are you a student?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><h3>Listen and speak with Tom</h3><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Tom:</strong> Hello! I am Tom. <button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> Hi, Tom. I am Nasiba. <button type=\"button\" class=\"intro-audio\" data-text=\"Hi, Tom. I am Nasiba.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Nice to meet you, Nasiba. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, Nasiba.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> Nice to meet you, too. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, too.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> I am from Uzbekistan. Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"I am from Uzbekistan. Where are you from?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> I am from Germany. <button type=\"button\" class=\"intro-audio\" data-text=\"I am from Germany.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Now you speak.</strong><p>Read both roles aloud. Say the same conversation again without reading, using your own name and country. If you have a partner, take turns.</p></div><h3>Read, understand, then retell</h3><div class=\"intro-rule\"><img class=\"intro-tom\" src=\"assets/homepage/level-a1.webp\" alt=\"FluentSteps A1 learner illustration\" loading=\"lazy\" onerror=\"this.hidden=true\"><p>Hello! I am Tom. I am from Germany. I am a student. Today is Monday.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom. I am from Germany. I am a student. Today is Monday.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Answer aloud: What is his name? Where is he from? What day is it?</p><p>Now retell: <strong>He is Tom. He is from Germany. He is a student.</strong></p><p>Finally, introduce yourself without reading. You may invent your details.</p></div><div class=\"intro-callout\"><strong>Self-check</strong><ul><li>Did I greet the listener?</li><li>Did I say a name and a country clearly?</li><li>Did I ask and answer a simple question?</li><li>Could another person understand me?</li></ul></div></div>",
    "questions": [
      {
        "type": "speaking",
        "question": "Greet a new classmate.",
        "modelAnswer": "Hello! Nice to meet you.",
        "instructions": "Listen, repeat, then say the greeting again without looking.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "Hello! Nice to meet you."
      },
      {
        "type": "speaking",
        "question": "Say your own name.",
        "modelAnswer": "Hello. I am Tom.",
        "instructions": "Use your own name or an invented name.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "Hello. I am Tom."
      },
      {
        "type": "speaking",
        "question": "Use the short form of I am.",
        "modelAnswer": "Hi! I'm Tom.",
        "instructions": "Say a full form and then a short form.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "Hi! I'm Tom."
      },
      {
        "type": "speaking",
        "question": "Ask someone’s name.",
        "modelAnswer": "What's your name?",
        "instructions": "Say the question clearly.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "What's your name?"
      },
      {
        "type": "speaking",
        "question": "Answer: What is your name?",
        "modelAnswer": "I'm Nasiba.",
        "instructions": "Use your own or invented name, then repeat.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "What's your name?"
      },
      {
        "type": "speaking",
        "question": "Ask where someone is from.",
        "modelAnswer": "Where are you from?",
        "instructions": "Listen and repeat the question.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "Where are you from?"
      },
      {
        "type": "speaking",
        "question": "Say your country.",
        "modelAnswer": "I'm from Uzbekistan.",
        "instructions": "Use your country or an invented country.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "Where are you from?"
      },
      {
        "type": "speaking",
        "question": "Introduce yourself in two sentences.",
        "modelAnswer": "I'm Tom. I'm from Germany.",
        "instructions": "Say your name and country without reading the model first.",
        "explanation": "Say it again without looking. Use your own details when asked."
      },
      {
        "type": "speaking",
        "question": "Tell your partner: You are a student.",
        "modelAnswer": "You're a student.",
        "instructions": "Say the sentence using the short form.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "You're a student."
      },
      {
        "type": "speaking",
        "question": "Introduce Tom to another student.",
        "modelAnswer": "He's Tom. He's from Germany.",
        "instructions": "Use he is or he’s.",
        "explanation": "Say it again without looking. Use your own details when asked."
      },
      {
        "type": "speaking",
        "question": "Introduce Nasiba to another student.",
        "modelAnswer": "She's Nasiba. She's from Uzbekistan.",
        "instructions": "Use she is or she’s.",
        "explanation": "Say it again without looking. Use your own details when asked."
      },
      {
        "type": "speaking",
        "question": "Ask if someone is Tom. Anticipate a reply.",
        "modelAnswer": "Are you Tom? Yes, I am.",
        "instructions": "Play both roles. Then use another name.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "Are you Tom?"
      },
      {
        "type": "speaking",
        "question": "Correct the name politely.",
        "modelAnswer": "No, I'm not Tom. I'm Nasiba.",
        "instructions": "Imagine someone calls you Tom. Use another name if you like.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "Are you Tom?"
      },
      {
        "type": "speaking",
        "question": "Say the numbers from zero to ten.",
        "modelAnswer": "Zero, one, two, three, four, five, six, seven, eight, nine, ten.",
        "instructions": "Say the numbers clearly, then repeat from memory.",
        "explanation": "Say it again without looking. Use your own details when asked."
      },
      {
        "type": "speaking",
        "question": "Spell the name Tom.",
        "modelAnswer": "T – O – M.",
        "instructions": "Say each letter aloud, then spell your own or an invented name.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "How do you spell it?"
      },
      {
        "type": "speaking",
        "question": "Say today’s day.",
        "modelAnswer": "It is Monday.",
        "instructions": "Say the actual day or choose any day from the week.",
        "explanation": "Say it again without looking. Use your own details when asked."
      },
      {
        "type": "speaking",
        "question": "Ask someone to repeat something.",
        "modelAnswer": "Can you repeat that, please?",
        "instructions": "Practise asking for help without feeling embarrassed.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "Can you repeat that, please?"
      },
      {
        "type": "speaking",
        "question": "Retell a short introduction.",
        "modelAnswer": "He's Tom. He's from Germany. He's a student.",
        "instructions": "Read the lines below, look away and retell using he.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "I am Tom. I am from Germany. I am a student.",
        "passage": "Hello! I am Tom. I am from Germany. I am a student."
      },
      {
        "type": "speaking",
        "question": "Have a mini conversation with a new student.",
        "modelAnswer": "Hello! I am Tom. What is your name? Nice to meet you. Where are you from?",
        "instructions": "Play both roles or speak with a partner. Ask at least two questions.",
        "explanation": "Say it again without looking. Use your own details when asked."
      },
      {
        "type": "speaking",
        "question": "Introduce yourself for 30–60 seconds.",
        "modelAnswer": "Hello! I’m Tom. I’m from Germany. I’m a student. Nice to meet you.",
        "instructions": "Use a greeting, your name, country, one simple detail and a polite closing. Record or practise aloud. Your details may be fictional.",
        "explanation": "Self-check: Were your name and country clear? Did you speak in short complete phrases? Try again with less reading."
      }
    ]
  }
};
for(const [id,lesson] of Object.entries(newLessons)){if(Object.hasOwn(window.FluentStepsLessons,id)){console.error("Refusing to overwrite lesson ID:",id);continue;}window.FluentStepsLessons[id]=lesson;}
})();

/* Phase 20.2 — Four original A1 skill modules; Phase 20.1 content unchanged. */
(function(){
"use strict";
if (!window.FluentStepsLessons) { console.error("FluentSteps catalogue unavailable."); return; }
const newLessons={
  "a1-intro-grammar": {
    "level": "A1",
    "unit": "UNIT 01",
    "skill": "GRAMMAR",
    "title": "Introductions & Greetings — Grammar",
    "description": "Use am, is and are, short forms, negatives and simple questions. Practise speaking every pattern.",
    "backLink": "a1-introductions.html",
    "materialTitle": "Learn grammar through conversation",
    "shuffleQuestions": false,
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><p>Use the verb be to introduce yourself, talk about another person and ask simple questions. Practise each example aloud.</p><h3>1. Say who you are</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Subject</th><th scope=\"col\">Full form</th><th scope=\"col\">Short form</th></tr></thead><tbody><tr><th scope=\"row\">I</th><td>I am</td><td>I’m</td></tr><tr><th scope=\"row\">you</th><td>you are</td><td>you’re</td></tr><tr><th scope=\"row\">he</th><td>he is</td><td>he’s</td></tr><tr><th scope=\"row\">she</th><td>she is</td><td>she’s</td></tr><tr><th scope=\"row\">it</th><td>it is</td><td>it’s</td></tr></tbody></table></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Introduce yourself</h4><p>I am Tom. I’m from Germany.</p><button type=\"button\" class=\"intro-audio\" data-text=\"I am Tom. I’m from Germany.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></article><article class=\"intro-card\"><h4>Introduce someone else</h4><p>She is Nasiba. She’s from Uzbekistan.</p><button type=\"button\" class=\"intro-audio\" data-text=\"She is Nasiba. She’s from Uzbekistan.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></article></div><div class=\"intro-callout\"><strong>Speak</strong><p>Say your name and country using I am. Say the same sentences again with I’m.</p></div><h3>2. Say no politely</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Full form</th><th scope=\"col\">Short form</th></tr></thead><tbody><tr><th scope=\"row\">I am not Tom.</th><td>I’m not Tom.</td></tr><tr><th scope=\"row\">You are not Tom.</th><td>You aren’t Tom.</td></tr><tr><th scope=\"row\">He is not Tom.</th><td>He isn’t Tom.</td></tr><tr><th scope=\"row\">She is not from Germany.</th><td>She isn’t from Germany.</td></tr></tbody></table></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Correct a name</h4><p>I’m not Tom. I’m Nasiba.</p><button type=\"button\" class=\"intro-audio\" data-text=\"I’m not Tom. I’m Nasiba.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></article><article class=\"intro-card\"><h4>Correct a country</h4><p>She isn’t from Germany. She’s from Uzbekistan.</p><button type=\"button\" class=\"intro-audio\" data-text=\"She isn’t from Germany. She’s from Uzbekistan.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></article></div><h3>3. Ask and answer</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Statement</th><th scope=\"col\">Question</th><th scope=\"col\">Short answer</th></tr></thead><tbody><tr><th scope=\"row\">You are Tom.</th><td>Are you Tom?</td><td>Yes, I am. / No, I’m not.</td></tr><tr><th scope=\"row\">He is from Germany.</th><td>Is he from Germany?</td><td>Yes, he is. / No, he isn’t.</td></tr><tr><th scope=\"row\">She is Nasiba.</th><td>Is she Nasiba?</td><td>Yes, she is. / No, she isn’t.</td></tr></tbody></table></div><div class=\"intro-callout\"><strong>Question word order</strong><p>Put am, is or are before the person in yes/no questions. With what and where, say the question word first: What is your name? Where are you from?</p></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Ask for a name</h4><p>What is your name? My name is Tom.</p><button type=\"button\" class=\"intro-audio\" data-text=\"What is your name? My name is Tom.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></article><article class=\"intro-card\"><h4>Ask for a country</h4><p>Where are you from? I’m from Germany.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from? I’m from Germany.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></article></div><h3>4. Real conversation</h3><div class=\"intro-profile\"><p>Tom: Hello! Are you Nasiba?</p><button type=\"button\" class=\"intro-audio\" data-text=\"Tom: Hello! Are you Nasiba?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Nasiba: Yes, I am. Are you Tom?</p><button type=\"button\" class=\"intro-audio\" data-text=\"Nasiba: Yes, I am. Are you Tom?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Tom: Yes, I am. Where are you from?</p><button type=\"button\" class=\"intro-audio\" data-text=\"Tom: Yes, I am. Where are you from?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Nasiba: I’m from Uzbekistan. Nice to meet you!</p><button type=\"button\" class=\"intro-audio\" data-text=\"Nasiba: I’m from Uzbekistan. Nice to meet you!\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-callout\"><strong>Speak without reading</strong><p>Play both roles. Change the names and countries. Ask one question and answer it with a partner or on your own.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>",
    "questions": [
      {
        "type": "multiple-choice",
        "question": "I ___ Tom.",
        "options": [
          "am",
          "is",
          "are",
          "be"
        ],
        "answer": "am",
        "explanation": "Use am with I. Say: I am Tom.",
        "instructions": "Say your answer aloud, then choose it."
      },
      {
        "type": "multiple-choice",
        "question": "You ___ a student.",
        "options": [
          "is",
          "am",
          "are",
          "be"
        ],
        "answer": "are",
        "explanation": "Use are with you.",
        "instructions": "Say your answer aloud, then choose it."
      },
      {
        "type": "multiple-choice",
        "question": "He ___ from Germany.",
        "options": [
          "am",
          "are",
          "is",
          "be"
        ],
        "answer": "is",
        "explanation": "Use is with he.",
        "instructions": "Say your answer aloud, then choose it."
      },
      {
        "type": "multiple-choice",
        "question": "She ___ Nasiba.",
        "options": [
          "are",
          "is",
          "am",
          "be"
        ],
        "answer": "is",
        "explanation": "Use is with she.",
        "instructions": "Say your answer aloud, then choose it."
      },
      {
        "type": "multiple-choice",
        "question": "It ___ Monday.",
        "options": [
          "are",
          "am",
          "be",
          "is"
        ],
        "answer": "is",
        "explanation": "Use is with it.",
        "instructions": "Say your answer aloud, then choose it."
      },
      {
        "type": "multiple-choice",
        "question": "Choose the short form of I am.",
        "options": [
          "I’m",
          "I’s",
          "I’re",
          "I amn’t"
        ],
        "answer": "I’m",
        "explanation": "I am = I’m.",
        "instructions": "Say your answer aloud, then choose it."
      },
      {
        "type": "multiple-choice",
        "question": "Choose the short form of You are.",
        "options": [
          "You’s",
          "You’re",
          "You’m",
          "Your"
        ],
        "answer": "You’re",
        "explanation": "You are = you’re.",
        "instructions": "Say your answer aloud, then choose it."
      },
      {
        "type": "multiple-choice",
        "question": "Choose the short form of She is.",
        "options": [
          "She’m",
          "She’re",
          "She’s",
          "Shes are"
        ],
        "answer": "She’s",
        "explanation": "She is = she’s.",
        "instructions": "Say your answer aloud, then choose it."
      },
      {
        "type": "fill-blank",
        "question": "I ___ not from Spain.",
        "answer": "am",
        "explanation": "Say: I am not from Spain.",
        "instructions": "Say the complete sentence aloud, then type the missing word."
      },
      {
        "type": "fill-blank",
        "question": "He is ___ Tom. He is Ali.",
        "answer": "not",
        "explanation": "Use not after is.",
        "instructions": "Say the complete sentence aloud, then type the missing word."
      },
      {
        "type": "multiple-choice",
        "question": "Which sentence means She is not from Germany?",
        "options": [
          "She isn’t from Germany.",
          "She aren’t from Germany.",
          "She’m not from Germany.",
          "She’s from Germany."
        ],
        "answer": "She isn’t from Germany.",
        "explanation": "Is not = isn’t.",
        "instructions": "Say your answer aloud, then choose it."
      },
      {
        "type": "multiple-choice",
        "question": "Which is a question?",
        "options": [
          "You are Tom.",
          "Are you Tom?",
          "You am Tom.",
          "Tom you are."
        ],
        "answer": "Are you Tom?",
        "explanation": "Use are before you to ask a question.",
        "instructions": "Say your answer aloud, then choose it."
      },
      {
        "type": "fill-blank",
        "question": "___ he from Germany?",
        "answer": "is",
        "explanation": "Say: Is he from Germany?",
        "instructions": "Say the complete sentence aloud, then type the missing word."
      },
      {
        "type": "fill-blank",
        "question": "___ you a student?",
        "answer": "are",
        "explanation": "Use Are you ...? to ask someone directly.",
        "instructions": "Say the complete sentence aloud, then type the missing word."
      },
      {
        "type": "multiple-choice",
        "question": "Are you Tom? Choose a positive short answer.",
        "options": [
          "Yes, I am.",
          "Yes, I is.",
          "Yes, you are.",
          "Yes, I’m."
        ],
        "answer": "Yes, I am.",
        "explanation": "Use I am in a positive short answer, not I’m.",
        "instructions": "Say your answer aloud, then choose it."
      },
      {
        "type": "multiple-choice",
        "question": "Is she Nasiba? Choose a negative short answer.",
        "options": [
          "No, she aren’t.",
          "No, she isn’t.",
          "No, I am not.",
          "Yes, she is."
        ],
        "answer": "No, she isn’t.",
        "explanation": "She is not = she isn’t.",
        "instructions": "Say your answer aloud, then choose it."
      },
      {
        "type": "sentence-building",
        "question": "Make an introduction.",
        "words": [
          "I",
          "am",
          "from",
          "Japan."
        ],
        "answer": "I am from Japan.",
        "explanation": "Subject + am + from + country.",
        "instructions": "Say the sentence aloud, then put the words in the correct order."
      },
      {
        "type": "sentence-building",
        "question": "Ask for a name.",
        "words": [
          "What",
          "is",
          "your",
          "name?"
        ],
        "answer": "What is your name?",
        "explanation": "What + is + your name?",
        "instructions": "Say the sentence aloud, then put the words in the correct order."
      },
      {
        "type": "sentence-building",
        "question": "Ask about a country.",
        "words": [
          "Where",
          "are",
          "you",
          "from?"
        ],
        "answer": "Where are you from?",
        "explanation": "Where + are + you + from?",
        "instructions": "Say the sentence aloud, then put the words in the correct order."
      },
      {
        "type": "multiple-choice",
        "question": "A: Where are you from? B: ___",
        "options": [
          "I’m from Czechia.",
          "My name is Czechia.",
          "Yes, I am.",
          "I are from Czechia."
        ],
        "answer": "I’m from Czechia.",
        "explanation": "Answer with I’m from + country. Now ask and answer the question using your own or invented details.",
        "instructions": "Say your answer aloud, then choose it."
      }
    ]
  },
  "a1-intro-listening": {
    "level": "A1",
    "unit": "UNIT 01",
    "skill": "LISTENING",
    "title": "Introductions & Greetings — Listening",
    "description": "Listen to greetings, short messages and first-meeting dialogues. Identify key facts and answer aloud.",
    "backLink": "a1-introductions.html",
    "materialTitle": "Listen for meaning",
    "shuffleQuestions": false,
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><p>Listen for the key information: a name, country, day or number. You do not need to understand every word.</p><div class=\"intro-callout\"><strong>Listen → find → say</strong><p>First, listen without reading. Say the key word you hear. Listen again, then check the transcript. Repeat one complete sentence aloud.</p></div><h3>Warm-up: three short messages</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>A first meeting</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! My name is Hana. I’m from Poland.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Play message</button><details><summary>Show transcript</summary><p>Hello! My name is Hana. I’m from Poland.</p></details></article><article class=\"intro-card\"><h4>A name check</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Are you Tom? No, I’m not. I’m Adam.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Play message</button><details><summary>Show transcript</summary><p>Are you Tom? No, I’m not. I’m Adam.</p></details></article><article class=\"intro-card\"><h4>A classroom message</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Good morning! It’s Tuesday. Listen, please.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Play message</button><details><summary>Show transcript</summary><p>Good morning! It’s Tuesday. Listen, please.</p></details></article></div><h3>What to listen for</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>A person</h4><p>My name is … / I’m …</p><p>Listen for the name. Say: Her name is … or His name is …</p></article><article class=\"intro-card\"><h4>A place</h4><p>I’m from …</p><p>Listen for the country. Say: He’s from … or She’s from …</p></article><article class=\"intro-card\"><h4>A day or number</h4><p>Today is … / Number …</p><p>Listen for the day or number and repeat it.</p></article><article class=\"intro-card\"><h4>A polite reply</h4><p>Nice to meet you. / Can you repeat that, please?</p><p>Repeat the reply, then use it in your own conversation.</p></article></div><div class=\"intro-callout\"><strong>Audio practice</strong><p>The practice exercises use your browser’s English voice. Normal speed and slow replay are available. The transcript appears after answering. If audio is unavailable, check your device or try a supported browser before starting.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>",
    "questions": [
      {
        "type": "listening",
        "question": "What greeting do you hear?",
        "audioText": "Good afternoon!",
        "options": [
          "Good afternoon",
          "Good morning",
          "Good night",
          "Goodbye"
        ],
        "answer": "Good afternoon",
        "explanation": "Repeat: Good afternoon.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "What is the speaker’s name?",
        "audioText": "Hi. I’m Diego.",
        "options": [
          "Diego",
          "Tom",
          "Adam",
          "Ali"
        ],
        "answer": "Diego",
        "explanation": "Say: This is Diego.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "Where is the speaker from?",
        "audioText": "My name is Aisha. I’m from Spain.",
        "options": [
          "Japan",
          "Spain",
          "Poland",
          "Germany"
        ],
        "answer": "Spain",
        "explanation": "Say: Aisha is from Spain.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "Which day is it?",
        "audioText": "Hello, class. Today is Wednesday.",
        "options": [
          "Monday",
          "Wednesday",
          "Friday",
          "Sunday"
        ],
        "answer": "Wednesday",
        "explanation": "Say: Today is Wednesday.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "Which number do you hear?",
        "audioText": "Number seven, please.",
        "options": [
          "3",
          "5",
          "7",
          "9"
        ],
        "answer": "7",
        "explanation": "Say: Number seven.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "What does the speaker ask?",
        "audioText": "Can you repeat that, please?",
        "options": [
          "Can you repeat that, please?",
          "What is your name?",
          "Where are you from?",
          "How do you spell it?"
        ],
        "answer": "Can you repeat that, please?",
        "explanation": "Use this question if you need to hear something again.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "Which letters do you hear?",
        "audioText": "B. E. N.",
        "options": [
          "B E N",
          "T O M",
          "M A X",
          "S A M"
        ],
        "answer": "B E N",
        "explanation": "The name is Adam. Say the letters aloud.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "What is the correct reply?",
        "audioText": "Nice to meet you.",
        "options": [
          "Nice to meet you, too.",
          "Good night.",
          "I don’t understand.",
          "Number four."
        ],
        "answer": "Nice to meet you, too.",
        "explanation": "Say: Nice to meet you, too.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "Is the speaker Tom?",
        "dialogue": [
          "Are you Tom?",
          "No, I’m not. I’m Diego."
        ],
        "options": [
          "No, he isn’t.",
          "Yes, he is.",
          "Yes, she is.",
          "He is Tom."
        ],
        "answer": "No, he isn’t.",
        "explanation": "The speaker says he is Diego.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "Where is Nasiba from?",
        "dialogue": [
          "Hello, I’m Nasiba.",
          "Where are you from?",
          "I’m from Uzbekistan."
        ],
        "options": [
          "Uzbekistan",
          "Germany",
          "Czechia",
          "Japan"
        ],
        "answer": "Uzbekistan",
        "explanation": "Retell: Nasiba is from Uzbekistan.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "Which name is spelled?",
        "dialogue": [
          "What is your name?",
          "I’m Eva.",
          "How do you spell it?",
          "E. V. A."
        ],
        "options": [
          "Nasiba",
          "Eva",
          "Hana",
          "Anna"
        ],
        "answer": "Eva",
        "explanation": "Say: Her name is Eva. E, V, A.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "What day is the class?",
        "dialogue": [
          "Good morning. Is it Monday?",
          "No, it’s Tuesday."
        ],
        "options": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday"
        ],
        "answer": "Tuesday",
        "explanation": "Say: The class is on Tuesday.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "Which number is correct?",
        "dialogue": [
          "Number nine?",
          "No, number five."
        ],
        "options": [
          "9",
          "5",
          "8",
          "4"
        ],
        "answer": "5",
        "explanation": "The second speaker corrects the number: five.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "What is Ali’s country?",
        "dialogue": [
          "Hi! My name is Ali. I’m from Czechia.",
          "Nice to meet you, Ali."
        ],
        "options": [
          "Germany",
          "Uzbekistan",
          "Poland",
          "Czechia"
        ],
        "answer": "Czechia",
        "explanation": "Say: Ali is from Czechia.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "What does the student need?",
        "dialogue": [
          "I don’t understand. Can you repeat that, please?",
          "Yes, of course."
        ],
        "options": [
          "To hear it again",
          "To spell a country",
          "To say goodbye",
          "To choose a day"
        ],
        "answer": "To hear it again",
        "explanation": "Practise asking for a repeat.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "What is the name of the new student?",
        "dialogue": [
          "Good morning! Are you Hana?",
          "No, I’m Emma. I’m from Poland."
        ],
        "options": [
          "Hana",
          "Emma",
          "Nasiba",
          "Aisha"
        ],
        "answer": "Emma",
        "explanation": "Say: Her name is Emma.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "Where is Emma from?",
        "dialogue": [
          "Good morning! Are you Hana?",
          "No, I’m Emma. I’m from Poland."
        ],
        "options": [
          "Japan",
          "Germany",
          "Poland",
          "Spain"
        ],
        "answer": "Poland",
        "explanation": "Retell both facts: Emma is from Poland.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "Which day and number are mentioned?",
        "audioText": "Hello, everyone. Today is Thursday. Number six, please.",
        "options": [
          "Thursday, six",
          "Tuesday, six",
          "Thursday, seven",
          "Friday, six"
        ],
        "answer": "Thursday, six",
        "explanation": "Say both details aloud: Thursday, number six.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "Who is from Germany?",
        "dialogue": [
          "Hi. I’m Tom. I’m from Germany.",
          "Hello, Tom. I’m Nasiba. I’m from Uzbekistan."
        ],
        "options": [
          "Nasiba",
          "Tom",
          "Both students",
          "Neither student"
        ],
        "answer": "Tom",
        "explanation": "Retell: Tom is from Germany and Nasiba is from Uzbekistan.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "How does the conversation finish?",
        "dialogue": [
          "Hello! My name is Pablo. Where are you from?",
          "I’m from Japan. Nice to meet you.",
          "Nice to meet you, too. Goodbye!"
        ],
        "options": [
          "Goodbye!",
          "Good morning!",
          "Can you repeat that?",
          "What is your name?"
        ],
        "answer": "Goodbye!",
        "explanation": "Retell the greeting, country and closing. Then play both roles with different details.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      }
    ]
  },
  "a1-intro-reading": {
    "level": "A1",
    "unit": "UNIT 01",
    "skill": "READING",
    "title": "Introductions & Greetings — Reading",
    "description": "Read original profiles, a student card, messages and a dialogue. Find key facts, retell and discuss them aloud.",
    "backLink": "a1-introductions.html",
    "materialTitle": "Read, understand and retell",
    "shuffleQuestions": false,
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><p>Read short personal profiles, classroom messages and dialogues. Find key information, understand meaning and retell what you read.</p><div class=\"intro-callout\"><strong>Read → understand → retell</strong><p>Read the text quietly first. Find a name, place, day or other detail. Read it again if you need to. Then close the text and tell someone the key information.</p></div><h3>1. Read a profile</h3><div class=\"intro-profile\"><strong>Tom’s class profile</strong><p>Hi! I’m Tom. I’m from Germany. I’m a student. Today is Monday. Nice to meet you!</p><details><summary>Check key information</summary><dl><dt>Name</dt><dd>Tom</dd><dt>Country</dt><dd>Germany</dd><dt>Day</dt><dd>Monday</dd></dl></details></div><div class=\"intro-callout\"><strong>Say it in your own words</strong><p>What is his name? Where is he from? What day is it? Retell: His name is Tom. He’s from Germany. It’s Monday.</p></div><h3>2. Read a second profile</h3><div class=\"intro-profile\"><strong>A new classmate</strong><p>Hello! My name is Nasiba. I’m from Uzbekistan. I’m a student. My name is N-A-S-I-B-A. Nice to meet you!</p><details><summary>Check key information</summary><dl><dt>Name</dt><dd>Nasiba</dd><dt>Country</dt><dd>Uzbekistan</dd><dt>Role</dt><dd>Student</dd></dl></details></div><div class=\"intro-callout\"><strong>Compare</strong><p>Who is from Germany? Who is from Uzbekistan? Say two sentences about the students.</p></div><h3>3. Read a dialogue</h3><div class=\"intro-profile\"><p>Hana: Good morning! Are you Tom?</p><p>Adam: No, I’m not. I’m Adam.</p><p>Hana: Nice to meet you, Adam. Where are you from?</p><p>Adam: I’m from Spain. Nice to meet you, too!</p></div><div class=\"intro-callout\"><strong>From reading to speaking</strong><p>Who says Good morning? Who is from Spain? Once you understand the dialogue, read both roles aloud. Say the conversation again without the text, using a different name and country.</p></div><h3>4. Useful reading habits</h3><ul><li>Look for names and capital letters.</li><li>Look for from before a country.</li><li>Use the question to find the right part of the text.</li><li>Retell one or two key facts in simple English.</li></ul><p>The 20 reading questions are scored. Your retell and personal answers are oral practice, not automatically scored.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>",
    "questions": [
      {
        "type": "multiple-choice",
        "question": "What is the student’s name?",
        "options": [
          "Noor",
          "Tom",
          "Eva",
          "Nasiba"
        ],
        "answer": "Noor",
        "explanation": "Say: This is Noor.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Hello! I am Noor. I am from Japan. I am a student. Today is Tuesday. Nice to meet you!"
      },
      {
        "type": "multiple-choice",
        "question": "Where is Noor from?",
        "options": [
          "Spain",
          "Japan",
          "Germany",
          "Czechia"
        ],
        "answer": "Japan",
        "explanation": "Say: Noor is from Japan.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Hello! I am Noor. I am from Japan. I am a student. Today is Tuesday. Nice to meet you!"
      },
      {
        "type": "multiple-choice",
        "question": "Is Noor a student?",
        "options": [
          "Yes, Noor is a student.",
          "No, Noor is a teacher.",
          "No, Noor is not a student.",
          "The text does not say."
        ],
        "answer": "Yes, Noor is a student.",
        "explanation": "The text says: I am a student.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Hello! I am Noor. I am from Japan. I am a student. Today is Tuesday. Nice to meet you!"
      },
      {
        "type": "multiple-choice",
        "question": "Which day is it?",
        "options": [
          "Monday",
          "Wednesday",
          "Tuesday",
          "Friday"
        ],
        "answer": "Tuesday",
        "explanation": "Find Today is Tuesday.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Hello! I am Noor. I am from Japan. I am a student. Today is Tuesday. Nice to meet you!"
      },
      {
        "type": "multiple-choice",
        "question": "What does Noor say at the end?",
        "options": [
          "Good night!",
          "Thank you!",
          "Can you repeat that?",
          "Nice to meet you!"
        ],
        "answer": "Nice to meet you!",
        "explanation": "Look away and retell the name, country and day in your own words.",
        "instructions": "Read the text and choose the closing. Then retell three facts aloud.",
        "passage": "Hello! I am Noor. I am from Japan. I am a student. Today is Tuesday. Nice to meet you!"
      },
      {
        "type": "multiple-choice",
        "question": "What is the name on the student card?",
        "options": [
          "Diego",
          "Adam",
          "Ali",
          "Tom"
        ],
        "answer": "Diego",
        "explanation": "Say: This is Diego.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Student card\nName: Diego\nCountry: Spain\nDay: Thursday\nClass number: 4\nRole: Student"
      },
      {
        "type": "multiple-choice",
        "question": "Which country is on the card?",
        "options": [
          "Japan",
          "Poland",
          "Spain",
          "Germany"
        ],
        "answer": "Spain",
        "explanation": "Say: Diego is from Spain.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Student card\nName: Diego\nCountry: Spain\nDay: Thursday\nClass number: 4\nRole: Student"
      },
      {
        "type": "multiple-choice",
        "question": "Which day is on the card?",
        "options": [
          "Tuesday",
          "Thursday",
          "Saturday",
          "Sunday"
        ],
        "answer": "Thursday",
        "explanation": "Find the line labelled Day.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Student card\nName: Diego\nCountry: Spain\nDay: Thursday\nClass number: 4\nRole: Student"
      },
      {
        "type": "multiple-choice",
        "question": "What is the class number?",
        "options": [
          "Four",
          "Five",
          "Six",
          "Seven"
        ],
        "answer": "Four",
        "explanation": "4 = four. Say: Class number four.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Student card\nName: Diego\nCountry: Spain\nDay: Thursday\nClass number: 4\nRole: Student"
      },
      {
        "type": "multiple-choice",
        "question": "Which introduction matches the card?",
        "options": [
          "I’m Diego. I’m from Spain.",
          "I’m Diego. I’m from Japan.",
          "I’m Tom. I’m from Spain.",
          "I’m Adam. I’m from Poland."
        ],
        "answer": "I’m Diego. I’m from Spain.",
        "explanation": "Use the card to introduce yourself as Diego. Then introduce another person with new details.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Student card\nName: Diego\nCountry: Spain\nDay: Thursday\nClass number: 4\nRole: Student"
      },
      {
        "type": "multiple-choice",
        "question": "How does Tom start the conversation?",
        "options": [
          "Good evening!",
          "Good night!",
          "Good morning!",
          "Goodbye!"
        ],
        "answer": "Good morning!",
        "explanation": "The first line begins with Good morning.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Tom: Good morning! Are you Hana?\nEva: No, I’m not. I’m Eva.\nTom: Nice to meet you. Where are you from?\nEva: I’m from Poland. Nice to meet you, too!"
      },
      {
        "type": "multiple-choice",
        "question": "Is the new person Hana?",
        "options": [
          "Yes, she is.",
          "No, she isn’t.",
          "Yes, he is.",
          "The text does not say."
        ],
        "answer": "No, she isn’t.",
        "explanation": "She corrects Tom: I’m Eva.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Tom: Good morning! Are you Hana?\nEva: No, I’m not. I’m Eva.\nTom: Nice to meet you. Where are you from?\nEva: I’m from Poland. Nice to meet you, too!"
      },
      {
        "type": "multiple-choice",
        "question": "Where is Eva from?",
        "options": [
          "Poland",
          "Spain",
          "Japan",
          "Germany"
        ],
        "answer": "Poland",
        "explanation": "Say: Eva is from Poland.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Tom: Good morning! Are you Hana?\nEva: No, I’m not. I’m Eva.\nTom: Nice to meet you. Where are you from?\nEva: I’m from Poland. Nice to meet you, too!"
      },
      {
        "type": "multiple-choice",
        "question": "What does Tom ask to find Eva’s country?",
        "options": [
          "How do you spell it?",
          "What day is it?",
          "What is your name?",
          "Where are you from?"
        ],
        "answer": "Where are you from?",
        "explanation": "Read the question aloud with a natural question intonation.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Tom: Good morning! Are you Hana?\nEva: No, I’m not. I’m Eva.\nTom: Nice to meet you. Where are you from?\nEva: I’m from Poland. Nice to meet you, too!"
      },
      {
        "type": "multiple-choice",
        "question": "What is Eva’s polite reply to Nice to meet you?",
        "options": [
          "Good night.",
          "Nice to meet you, too!",
          "I’m not Tom.",
          "Listen, please."
        ],
        "answer": "Nice to meet you, too!",
        "explanation": "Retell the first meeting and act it out with a different name and country.",
        "instructions": "Read the final line. Choose the reply, then say both roles.",
        "passage": "Tom: Good morning! Are you Hana?\nEva: No, I’m not. I’m Eva.\nTom: Nice to meet you. Where are you from?\nEva: I’m from Poland. Nice to meet you, too!"
      },
      {
        "type": "multiple-choice",
        "question": "Who wrote this message?",
        "options": [
          "Hana",
          "Pablo",
          "Tom",
          "Noor"
        ],
        "answer": "Pablo",
        "explanation": "Say: My name is Pablo.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Hello, classmates! My name is Pablo. I am from Czechia. My name is S-A-M. Today is Friday. Listen, please. Can you repeat your name? Thank you!"
      },
      {
        "type": "multiple-choice",
        "question": "Where is Pablo from?",
        "options": [
          "Czechia",
          "Spain",
          "Germany",
          "Uzbekistan"
        ],
        "answer": "Czechia",
        "explanation": "Say: Pablo is from Czechia.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Hello, classmates! My name is Pablo. I am from Czechia. My name is S-A-M. Today is Friday. Listen, please. Can you repeat your name? Thank you!"
      },
      {
        "type": "multiple-choice",
        "question": "How does Pablo spell the name?",
        "options": [
          "S-A-M",
          "T-O-M",
          "E-V-A",
          "B-E-N"
        ],
        "answer": "S-A-M",
        "explanation": "Spell S – A – M aloud, then spell your own or invented name.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Hello, classmates! My name is Pablo. I am from Czechia. My name is S-A-M. Today is Friday. Listen, please. Can you repeat your name? Thank you!"
      },
      {
        "type": "multiple-choice",
        "question": "What day is it?",
        "options": [
          "Friday",
          "Monday",
          "Wednesday",
          "Thursday"
        ],
        "answer": "Friday",
        "explanation": "Say: It’s Friday.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Hello, classmates! My name is Pablo. I am from Czechia. My name is S-A-M. Today is Friday. Listen, please. Can you repeat your name? Thank you!"
      },
      {
        "type": "multiple-choice",
        "question": "What does Pablo ask the class to repeat?",
        "options": [
          "The country",
          "The day",
          "Their name",
          "The class number"
        ],
        "answer": "Their name",
        "explanation": "Retell Pablo’s name, country and day. Then introduce yourself without reading.",
        "instructions": "Find the final question. Answer aloud and retell the message.",
        "passage": "Hello, classmates! My name is Pablo. I am from Czechia. My name is S-A-M. Today is Friday. Listen, please. Can you repeat your name? Thank you!"
      }
    ]
  },
  "a1-intro-writing": {
    "level": "A1",
    "unit": "UNIT 01",
    "skill": "WRITING",
    "title": "Introductions & Greetings — Writing",
    "description": "Spell words, complete sentences, write simple messages and prepare an introduction you can say without notes.",
    "backLink": "a1-introductions.html",
    "materialTitle": "Write to speak",
    "shuffleQuestions": false,
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><p>Write simple words, clear sentences and a short introduction. Use written English to prepare for a conversation, then speak without your notes.</p><h3>1. Listen and spell</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Hello</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Hello\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Monday</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Monday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Germany</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Germany\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Student</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Student\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Say it, look away, and write it from memory.</p></article></div><h3>2. Capital letters and punctuation</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Check</th><th scope=\"col\">Example</th></tr></thead><tbody><tr><th scope=\"row\">Capital I</th><td>I am Tom.</td></tr><tr><th scope=\"row\">Name</th><td>My name is Nasiba.</td></tr><tr><th scope=\"row\">Country</th><td>I am from Uzbekistan.</td></tr><tr><th scope=\"row\">Day</th><td>Today is Monday.</td></tr><tr><th scope=\"row\">Full stop</th><td>I am a student.</td></tr><tr><th scope=\"row\">Question mark</th><td>Where are you from?</td></tr></tbody></table></div><div class=\"intro-callout\"><strong>Writing check</strong><p>The engine checks spelling and word order in the graded tasks; it does not score capitalisation or final punctuation. Check these yourself.</p></div><h3>3. From notes to sentences</h3><div class=\"intro-profile\"><dl><dt>Name</dt><dd>Tom</dd><dt>Country</dt><dd>Germany</dd><dt>Role</dt><dd>Student</dd></dl><p><strong>Model:</strong> Hello! I’m Tom. I’m from Germany. I’m a student. Nice to meet you!</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I’m Tom. I’m from Germany. I’m a student. Nice to meet you!\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen to model</button></div><div class=\"intro-callout\"><strong>Write → read aloud → speak</strong><p>Write your own introduction using real or invented details. Read it aloud once. Look away and introduce yourself again without reading.</p></div><h3>4. Self-check</h3><div class=\"intro-card\"><label><input type=\"checkbox\"> I used a greeting and a name.</label><label><input type=\"checkbox\"> I used am, is or are correctly.</label><label><input type=\"checkbox\"> I checked spelling, capital letters and punctuation.</label><label><input type=\"checkbox\"> I read my writing aloud and spoke without reading.</label><p>This checklist is for practice and is not saved.</p></div><div class=\"intro-callout\"><strong>How the lesson is scored</strong><p>Complete 20 tasks: 15 scored spelling, grammar and word-order exercises, followed by 5 independent writing tasks. Compare your last five responses with model answers. Those tasks are not automatically graded. Your account saves the scored result once all tasks are complete, not your personal written texts.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>",
    "questions": [
      {
        "type": "text-input",
        "question": "Listen to the word. Write exactly what you hear.",
        "audioText": "Hello",
        "answer": "Hello",
        "explanation": "Hello is a greeting. Capitalise it at the start of a sentence.",
        "instructions": "Listen, repeat aloud, then type the word. No extra words."
      },
      {
        "type": "text-input",
        "question": "Listen to the word. Write exactly what you hear.",
        "audioText": "Monday",
        "answer": "Monday",
        "explanation": "Days of the week begin with a capital letter.",
        "instructions": "Listen, repeat aloud, then type the word. No extra words."
      },
      {
        "type": "text-input",
        "question": "Listen to the word. Write exactly what you hear.",
        "audioText": "Japan",
        "answer": "Japan",
        "explanation": "Country names begin with a capital letter.",
        "instructions": "Listen, repeat aloud, then type the word. No extra words."
      },
      {
        "type": "text-input",
        "question": "Listen to the word. Write exactly what you hear.",
        "audioText": "Student",
        "answer": "Student",
        "explanation": "A student is a person who studies.",
        "instructions": "Listen, repeat aloud, then type the word. No extra words."
      },
      {
        "type": "text-input",
        "question": "Listen to the word. Write exactly what you hear.",
        "audioText": "Seven",
        "answer": "Seven",
        "explanation": "Seven = 7. Repeat the word aloud.",
        "instructions": "Listen, repeat aloud, then type the word. No extra words."
      },
      {
        "type": "fill-blank",
        "question": "I ___ from Germany.",
        "answer": "am",
        "explanation": "Use am with I.",
        "instructions": "Say the complete sentence aloud, then type the missing word."
      },
      {
        "type": "fill-blank",
        "question": "She ___ Nasiba.",
        "answer": "is",
        "explanation": "Use is with she.",
        "instructions": "Say the complete sentence aloud, then type the missing word."
      },
      {
        "type": "fill-blank",
        "question": "You ___ a student.",
        "answer": "are",
        "explanation": "Use are with you.",
        "instructions": "Say the complete sentence aloud, then type the missing word."
      },
      {
        "type": "fill-blank",
        "question": "What is ___ name?",
        "answer": "your",
        "explanation": "Ask: What is your name?",
        "instructions": "Say the complete sentence aloud, then type the missing word."
      },
      {
        "type": "fill-blank",
        "question": "Where are you ___?",
        "answer": "from",
        "explanation": "Ask: Where are you from?",
        "instructions": "Say the complete sentence aloud, then type the missing word."
      },
      {
        "type": "sentence-building",
        "question": "Build a statement.",
        "words": [
          "My",
          "name",
          "is",
          "Tom."
        ],
        "answer": "My name is Tom.",
        "explanation": "Use My name is + name.",
        "instructions": "Say the sentence aloud, then put the words in the correct order."
      },
      {
        "type": "sentence-building",
        "question": "Build a sentence about a country.",
        "words": [
          "I",
          "am",
          "from",
          "Spain."
        ],
        "answer": "I am from Spain.",
        "explanation": "Use I am from + country.",
        "instructions": "Say the sentence aloud, then put the words in the correct order."
      },
      {
        "type": "sentence-building",
        "question": "Build a sentence about a day.",
        "words": [
          "Today",
          "is",
          "Friday."
        ],
        "answer": "Today is Friday.",
        "explanation": "Use Today is + day.",
        "instructions": "Say the sentence aloud, then put the words in the correct order."
      },
      {
        "type": "sentence-building",
        "question": "Build a question.",
        "words": [
          "Are",
          "you",
          "Nasiba?"
        ],
        "answer": "Are you Nasiba?",
        "explanation": "Use Are you + name?",
        "instructions": "Say the sentence aloud, then put the words in the correct order."
      },
      {
        "type": "sentence-building",
        "question": "Ask for a repeat.",
        "words": [
          "Can",
          "you",
          "repeat",
          "that,",
          "please?"
        ],
        "answer": "Can you repeat that, please?",
        "explanation": "Use this polite classroom phrase.",
        "instructions": "Say the sentence aloud, then put the words in the correct order."
      },
      {
        "type": "writing",
        "question": "Write a greeting and introduce yourself by name.",
        "modelAnswer": "Hello! I’m Tom.",
        "minWords": 3,
        "explanation": "Check that you have a greeting and name. Your name may be invented. Say the sentence aloud.",
        "instructions": "Say your idea aloud. Write it, compare with the model, then speak again without reading."
      },
      {
        "type": "writing",
        "question": "Write two short sentences: introduce yourself and say your country.",
        "modelAnswer": "I’m Nasiba. I’m from Uzbekistan.",
        "minWords": 5,
        "explanation": "Check I’m or I am and from + country. Read once, then speak without looking.",
        "instructions": "Say your idea aloud. Write it, compare with the model, then speak again without reading."
      },
      {
        "type": "writing",
        "question": "Write two questions for a new classmate: ask their name and country.",
        "modelAnswer": "What is your name? Where are you from?",
        "minWords": 6,
        "explanation": "Use what and where, the correct form of be, and question marks. Ask both questions aloud.",
        "instructions": "Say your idea aloud. Write it, compare with the model, then speak again without reading."
      },
      {
        "type": "writing",
        "question": "Read this note, then write two sentences about the person.",
        "modelAnswer": "He is Diego. He is from Spain.",
        "minWords": 6,
        "explanation": "Use he is or he’s instead of I am, because you are introducing another person. Retell aloud.",
        "instructions": "Read the profile, say two facts, then write them.",
        "passage": "Name: Diego\nCountry: Spain\nRole: Student"
      },
      {
        "type": "writing",
        "question": "Write a short first-meeting dialogue between two people. Include a greeting, a name question and a country question.",
        "modelAnswer": "A: Hello! What is your name? B: I’m Tom. A: Where are you from? B: I’m from Germany. A: Nice to meet you!",
        "minWords": 12,
        "explanation": "Compare the greetings, questions and replies with the model. Your details may be different. Act out both roles aloud without reading.",
        "instructions": "Plan your dialogue aloud, write it, compare it with the model, then speak both roles."
      }
    ]
  }
};
for(const [id,lesson] of Object.entries(newLessons)){if(Object.hasOwn(window.FluentStepsLessons,id)){console.error("Refusing to overwrite lesson ID:",id);continue;}window.FluentStepsLessons[id]=lesson;}
})();

/* FluentSteps A1 speaker-aware browser audio (opt-in; no change to legacy lessons).
   The Web Speech API has no standard gender property. Use explicit labels / known
   catalogue names, and let the learner audition a voice if automatic matching fails. */
(function(){
"use strict";
if (!window.FluentStepsLessons) return;
const roles = ["male","female","narrator"];
const maleNames = /\b(ryan|george|thomas|oliver|alfie|elliot|ethan|liam|arthur|noah|daniel|david|mark|guy|davis|jason|tony|alex|aaron|fred|ralph|tom|reed|andrew|brian|eric|roger|gregory|charlie)\b/i;
const femaleNames = /\b(sonia|libby|hazel|susan|kate|serena|martha|maisie|abbi|bella|hollie|olivia|emily|rachel|samantha|karen|moira|tessa|zira|aria|jenny|jane|sara|nancy|michelle|ana|emma|ava|allison|salli|joanna|ivy|kendra|amy)\b/i;
let run = 0;
const storageKey = "fluentsteps-intro-voice-preferences-v1";
let preferences={};
try {preferences=JSON.parse(window.localStorage.getItem(storageKey)||"{}")||{};} catch (_) {}
function voiceKey(v){return (v.voiceURI||v.name)+"|"+v.lang;}
function language(v){return String(v.lang||"").replaceAll("_","-").toLowerCase();}
function englishVoices() {
  if(!window.speechSynthesis) return [];
  try{return window.speechSynthesis.getVoices().filter(v=>/^en(?:-|$)/.test(language(v)));}catch(_){return [];}
}
function voiceRole(v){
  const n=String(v.name||"")+" "+String(v.voiceURI||"");
  if(/\bfemale\b/i.test(n))return "female";
  if(/\bmale\b/i.test(n))return "male";
  if(maleNames.test(n))return "male";
  if(femaleNames.test(n))return "female";
  return null;
}
function rank(v){return (language(v)==="en-gb"?100:language(v).startsWith("en-gb")?90:20)+(/\b(natural|neural|premium|enhanced)\b/i.test(v.name)?10:0)+(v.default?1:0);}
function choose(voices, role){
  const manual=preferences[role]&&voices.find(v=>voiceKey(v)===preferences[role]);
  if(manual)return manual;
  const pool=role==="narrator"?voices:voices.filter(v=>voiceRole(v)===role);
  return [...pool].sort((a,b)=>rank(b)-rank(a))[0]||null;
}
function setPreference(role,key){
  if(!roles.includes(role))return;
  if(key) preferences[role]=key; else delete preferences[role];
  try {window.localStorage.setItem(storageKey,JSON.stringify(preferences));}catch(_){}
}
function stop(){
  run++;
  if(window.speechSynthesis)try {window.speechSynthesis.cancel();}catch(_){}
}
function play(turns,rate=0.85,notify=()=>{}){
  stop();
  if(!window.speechSynthesis||typeof window.SpeechSynthesisUtterance!=="function"){
    notify("Audio is not supported on this device.");return;
  }
  if(!Array.isArray(turns)||!turns.length) return;
  const valid=turns.filter(t=>t&&typeof t.text==="string"&&t.text.trim()).map(t=>({text:t.text,role:roles.includes(t.role)?t.role:"narrator"}));
  if(!valid.length)return;
  const voices=englishVoices();
  const required=[...new Set(valid.map(t=>t.role))];
  const chosen=Object.fromEntries(required.map(role=>[role,choose(voices,role)]));
  const hasBoth=required.includes("male")&&required.includes("female");
  const duplicate=hasBoth&&chosen.male&&chosen.female&&voiceKey(chosen.male)===voiceKey(chosen.female);
  // No random assignment: if one character voice cannot be matched, read the
  // whole item as a clearly labelled single-narrator recording instead.
  const narratorMode=duplicate||required.some(role=>role!=="narrator"&&!chosen[role]);
  const narrator=choose(voices,"narrator");
  notify(narratorMode?"Single narrator mode: matching character voices were not found. Open Voice options to select or audit voices.":"");
  const token=run;
  function next(index){
    if(token!==run||index>=valid.length)return;
    const turn=valid[index];
    const v=narratorMode?narrator:chosen[turn.role];
    try{
      const u=new window.SpeechSynthesisUtterance(turn.text);
      u.lang=v?.lang||"en-GB";
      u.rate=rate;
      if(v)u.voice=v;
      u.onend=()=>next(index+1);
      u.onerror=e=>{if(token===run&&!["canceled","interrupted"].includes(e.error))notify("Playback failed. Try another English voice in Voice options.");};
      window.speechSynthesis.speak(u);
    }catch(_){if(token===run)notify("Playback unavailable. Try another English voice in Voice options.");}
  }
  next(0);
}
function make(tag,text){
  const el=document.createElement(tag);if(text!==undefined)el.textContent=text;return el;
}
function mountSettings(details){
  if(!details||details.dataset.loaded==="yes")return;
  details.dataset.loaded="yes";
  const pane=make("div");
  pane.style.cssText="margin:10px 0;padding:12px;border:1px solid #e2e8f0;border-radius:10px;background:#fff;color:#172033;display:grid;gap:12px;text-align:left";
  const instructions=make("p","Choose and preview English voices for the fictional characters. Automatic matching is used unless you select a voice. Settings stay on this device.");
  instructions.style.cssText="margin:0;font-size:13px;";
  pane.append(instructions);
  const rows=[];
  const message=make("p");message.setAttribute("role","status");message.style.cssText="font-size:13px;margin:0;color:#475569";
  function refresh(){
    const voices=englishVoices();
    for(const {role,select} of rows){
      const current=preferences[role]||"";
      select.replaceChildren();
      const matched=choose(voices,role);
      const automatic=make("option",current?"Automatic matching":matched?"Automatic — "+matched.name:"Automatic — no matching voice");
      automatic.value="";select.append(automatic);
      for(const voice of voices){
        const option=make("option",voice.name+" ("+voice.lang+")");option.value=voiceKey(voice);select.append(option);
      }
      select.value=voices.some(v=>voiceKey(v)===current)?current:"";
    }
    message.textContent=voices.length?"":"No English voices detected yet. Reopen this panel or try another browser.";
  }
  for(const [role,label,sample] of [["male","Male character (e.g. Tom)","Hello! I'm Tom. Nice to meet you."],["female","Female character (e.g. Nasiba)","Hello! I'm Nasiba. Nice to meet you."],["narrator","Narrator","Listen and repeat, please."]]){
    const row=make("div");row.style.cssText="display:grid;gap:6px;min-width:0";
    const labelEl=make("label",label);labelEl.style.cssText="font-weight:600;font-size:13px;display:grid;gap:6px";
    const select=make("select");select.setAttribute("aria-label",label);select.style.cssText="max-width:100%;width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font:inherit;font-size:13px";
    select.addEventListener("change",()=>{setPreference(role,select.value);message.textContent="Voice preference saved on this device.";});
    labelEl.append(select);
    const preview=make("button","Preview voice");preview.type="button";preview.style.cssText="font:inherit;font-size:13px;color:#4338ca;border:1px solid #ddd6fe;border-radius:8px;background:#eef2ff;padding:8px;cursor:pointer;justify-self:start";
    preview.addEventListener("click",()=>play([{role,text:sample}],0.85,text=>{message.textContent=text;}));
    row.append(labelEl,preview);pane.append(row);rows.push({role,select});
  }
  const reload=make("button","Refresh available voices");reload.type="button";reload.style.cssText="font:inherit;font-size:13px;color:#4338ca;border:1px solid #ddd6fe;border-radius:8px;background:#f8fafc;padding:8px;cursor:pointer;justify-self:start";
  reload.addEventListener("click",refresh);
  pane.append(reload,message);
  details.append(pane);refresh();
}
function createSettings(){
  const details=make("details");details.style.cssText="width:100%;text-align:left;font-size:13px;color:#475569;margin-top:8px";
  const summary=make("summary","Voice options");summary.style.cssText="cursor:pointer;font-weight:600;color:#4338ca";details.append(summary);
  details.addEventListener("toggle",()=>{if(details.open)mountSettings(details);});
  return details;
}
function playMaterial(button){
  if(!button)return;
  let turns;
  try {turns=button.dataset.turns?JSON.parse(button.dataset.turns):[{text:button.dataset.text,role:button.dataset.role||"narrator"}];}
  catch(_){turns=[{text:button.dataset.text,role:"narrator"}];}
  const sibling=button.nextElementSibling;
  const old=sibling?.classList?.contains("intro-voice-message")?sibling:null;
  if(old)old.remove();
  play(turns,0.82,message=>{
    if(!message)return;
    const note=make("span",message);
    note.className="intro-voice-message";
    note.setAttribute("role","status");
    note.style.cssText="display:block;font-size:12px;color:#475569;margin:6px 0";
    if(button.isConnected)button.after(note);
  });
}
window.FluentStepsIntroAudio={play,stop,mountSettings,createSettings,playMaterial};
window.FluentStepsIntroSpeak=function(text,role="narrator"){
  const note=document.querySelector("#material-content .intro-status");
  play([{text,role}],0.82,msg=>{if(note)note.textContent=msg;});
};
})();

/* Explicit speaker metadata for Phase 20.2 listening/learning audio. */
(function(){
"use strict";
const patches={
  "a1-intro-vocabulary": {
    "questions": {
      "5": [
        {
          "text": "Three",
          "role": "narrator"
        }
      ],
      "6": [
        {
          "text": "Zero",
          "role": "narrator"
        }
      ],
      "7": [
        {
          "text": "Eight",
          "role": "narrator"
        }
      ],
      "10": [
        {
          "text": "Monday",
          "role": "narrator"
        }
      ],
      "11": [
        {
          "text": "Thursday",
          "role": "narrator"
        }
      ],
      "13": [
        {
          "text": "I am Tom. I am from Germany.",
          "role": "male"
        }
      ],
      "14": [
        {
          "text": "I am from Uzbekistan.",
          "role": "female"
        }
      ]
    },
    "material": "<style>.intro-scope{color:#172033}.intro-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 24px}.intro-word{border:1px solid #e6e3f1;border-radius:14px;background:#faf9ff;padding:14px;min-width:0}.intro-word strong{display:block;color:#3730a3;font-size:17px}.intro-word small{display:block;margin:4px 0;color:#475569}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:8px 11px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-callout{background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;padding:14px 18px;margin:16px 0}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-tom{width:min(190px,42%);height:auto;object-fit:contain;float:right;margin:0 0 12px 18px;border-radius:14px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-rule{overflow:hidden}.intro-scope h3{margin:22px 0 10px}.intro-scope ul{padding-left:22px}.intro-scope p{margin:8px 0}@media(max-width:700px){.intro-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:420px){.intro-grid{grid-template-columns:1fr}.intro-tom{float:none;width:130px;margin:8px 0}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Learn a few phrases, listen to each one, and say it aloud. The goal is to greet someone and introduce yourself, not simply recognise words.</p><div class=\"intro-callout\"><strong>Listen → repeat → use it.</strong><p>After each group, close your eyes or look away and say three words or phrases from memory.</p><p>Character voices are matched to the speaker when available. Choose and preview different English voices in Voice options. Final recorded FluentSteps audio will be added later.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div><h3>Greetings and polite replies</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Hello</strong><small>A greeting at any time.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Hello\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Hi</strong><small>An informal greeting.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Hi\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Good morning</strong><small>A greeting in the morning.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good morning\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Good afternoon</strong><small>A greeting in the afternoon.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good afternoon\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Good evening</strong><small>A greeting in the evening.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good evening\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Nice to meet you</strong><small>Say this when you meet someone for the first time.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Thank you</strong><small>Say this after someone helps you.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Thank you\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Please</strong><small>Use this to make a request polite.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Please\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Goodbye</strong><small>Say this when you leave.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Goodbye\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Good night</strong><small>Say this when leaving in the late evening or going to bed.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good night\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Numbers 0–10</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Zero</strong><small>0</small><button type=\"button\" class=\"intro-audio\" data-text=\"Zero\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>One</strong><small>1</small><button type=\"button\" class=\"intro-audio\" data-text=\"One\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Two</strong><small>2</small><button type=\"button\" class=\"intro-audio\" data-text=\"Two\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Three</strong><small>3</small><button type=\"button\" class=\"intro-audio\" data-text=\"Three\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Four</strong><small>4</small><button type=\"button\" class=\"intro-audio\" data-text=\"Four\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Five</strong><small>5</small><button type=\"button\" class=\"intro-audio\" data-text=\"Five\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Six</strong><small>6</small><button type=\"button\" class=\"intro-audio\" data-text=\"Six\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Seven</strong><small>7</small><button type=\"button\" class=\"intro-audio\" data-text=\"Seven\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Eight</strong><small>8</small><button type=\"button\" class=\"intro-audio\" data-text=\"Eight\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Nine</strong><small>9</small><button type=\"button\" class=\"intro-audio\" data-text=\"Nine\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Ten</strong><small>10</small><button type=\"button\" class=\"intro-audio\" data-text=\"Ten\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Alphabet: spell your name</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>A</strong><button type=\"button\" class=\"intro-audio\" data-text=\"A\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>B</strong><button type=\"button\" class=\"intro-audio\" data-text=\"B\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>C</strong><button type=\"button\" class=\"intro-audio\" data-text=\"C\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>D</strong><button type=\"button\" class=\"intro-audio\" data-text=\"D\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>E</strong><button type=\"button\" class=\"intro-audio\" data-text=\"E\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>F</strong><button type=\"button\" class=\"intro-audio\" data-text=\"F\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>G</strong><button type=\"button\" class=\"intro-audio\" data-text=\"G\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>H</strong><button type=\"button\" class=\"intro-audio\" data-text=\"H\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>I</strong><button type=\"button\" class=\"intro-audio\" data-text=\"I\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>J</strong><button type=\"button\" class=\"intro-audio\" data-text=\"J\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>K</strong><button type=\"button\" class=\"intro-audio\" data-text=\"K\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>L</strong><button type=\"button\" class=\"intro-audio\" data-text=\"L\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>M</strong><button type=\"button\" class=\"intro-audio\" data-text=\"M\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>N</strong><button type=\"button\" class=\"intro-audio\" data-text=\"N\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>O</strong><button type=\"button\" class=\"intro-audio\" data-text=\"O\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>P</strong><button type=\"button\" class=\"intro-audio\" data-text=\"P\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Q</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Q\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>R</strong><button type=\"button\" class=\"intro-audio\" data-text=\"R\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>S</strong><button type=\"button\" class=\"intro-audio\" data-text=\"S\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>T</strong><button type=\"button\" class=\"intro-audio\" data-text=\"T\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>U</strong><button type=\"button\" class=\"intro-audio\" data-text=\"U\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>V</strong><button type=\"button\" class=\"intro-audio\" data-text=\"V\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>W</strong><button type=\"button\" class=\"intro-audio\" data-text=\"W\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>X</strong><button type=\"button\" class=\"intro-audio\" data-text=\"X\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Y</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Y\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Z</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Z\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Days of the week</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Monday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Monday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Tuesday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Tuesday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Wednesday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Wednesday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Thursday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Thursday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Friday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Friday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Saturday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Saturday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Sunday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Sunday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Countries</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Germany</strong><small>Tom is from Germany.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Germany\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Uzbekistan</strong><small>I am from Uzbekistan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Uzbekistan\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Czechia</strong><small>I am from Czechia.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Czechia\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Spain</strong><small>She is from Spain.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Spain\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Poland</strong><small>He is from Poland.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Poland\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Japan</strong><small>She is from Japan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Japan\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Useful classroom phrases</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>What&#39;s your name?</strong><small>Ask for a name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"What&#39;s your name?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>I&#39;m Tom.</strong><small>Say your name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I&#39;m Tom.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Where are you from?</strong><small>Ask about a country.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Can you repeat that, please?</strong><small>Ask someone to say it again.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Can you repeat that, please?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>How do you spell it?</strong><small>Ask for the letters in a name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"How do you spell it?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>I don&#39;t understand.</strong><small>Say that you need help.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I don&#39;t understand.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Listen, please.</strong><small>A classroom instruction.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Listen, please.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Pronunciation and spelling</strong><p>Listen to your name or say it slowly. Practise with Tom: T – O – M. Emphasise the stressed part of familiar words: GOOD morning, THANK you. Clear communication is the goal, not imitation of a particular accent.</p><button type=\"button\" class=\"intro-audio\" data-text=\"T. O. M.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Hear the letters</button></div><h3>Listen and speak with Tom</h3><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Tom:</strong> Hello! I am Tom. <button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> Hi, Tom. I am Nasiba. <button type=\"button\" class=\"intro-audio\" data-text=\"Hi, Tom. I am Nasiba.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Nice to meet you, Nasiba. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, Nasiba.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> Nice to meet you, too. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, too.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> I am from Uzbekistan. Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"I am from Uzbekistan. Where are you from?\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> I am from Germany. <button type=\"button\" class=\"intro-audio\" data-text=\"I am from Germany.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Now you speak.</strong><p>Read both roles aloud. Say the same conversation again without reading, using your own name and country. If you have a partner, take turns.</p></div><h3>Read, understand, then retell</h3><div class=\"intro-rule\"><img class=\"intro-tom\" src=\"assets/homepage/level-a1.webp\" alt=\"FluentSteps A1 learner illustration\" loading=\"lazy\" onerror=\"this.hidden=true\"><p>Hello! I am Tom. I am from Germany. I am a student. Today is Monday.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom. I am from Germany. I am a student. Today is Monday.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Answer aloud: What is his name? Where is he from? What day is it?</p><p>Now retell: <strong>He is Tom. He is from Germany. He is a student.</strong></p><p>Finally, introduce yourself without reading. You may invent your details.</p></div></div>"
  },
  "a1-intro-speaking": {
    "questions": {
      "0": [
        {
          "text": "Hello! Nice to meet you.",
          "role": "narrator"
        }
      ],
      "1": [
        {
          "text": "Hello. I am Tom.",
          "role": "male"
        }
      ],
      "2": [
        {
          "text": "Hi! I'm Tom.",
          "role": "male"
        }
      ],
      "3": [
        {
          "text": "What's your name?",
          "role": "narrator"
        }
      ],
      "4": [
        {
          "text": "What's your name?",
          "role": "narrator"
        }
      ],
      "5": [
        {
          "text": "Where are you from?",
          "role": "narrator"
        }
      ],
      "6": [
        {
          "text": "Where are you from?",
          "role": "narrator"
        }
      ],
      "8": [
        {
          "text": "You're a student.",
          "role": "narrator"
        }
      ],
      "11": [
        {
          "text": "Are you Tom?",
          "role": "narrator"
        }
      ],
      "12": [
        {
          "text": "Are you Tom?",
          "role": "narrator"
        }
      ],
      "14": [
        {
          "text": "How do you spell it?",
          "role": "narrator"
        }
      ],
      "16": [
        {
          "text": "Can you repeat that, please?",
          "role": "narrator"
        }
      ],
      "17": [
        {
          "text": "I am Tom. I am from Germany. I am a student.",
          "role": "male"
        }
      ]
    },
    "material": "<style>.intro-scope{color:#172033}.intro-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 24px}.intro-word{border:1px solid #e6e3f1;border-radius:14px;background:#faf9ff;padding:14px;min-width:0}.intro-word strong{display:block;color:#3730a3;font-size:17px}.intro-word small{display:block;margin:4px 0;color:#475569}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:8px 11px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-callout{background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;padding:14px 18px;margin:16px 0}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-tom{width:min(190px,42%);height:auto;object-fit:contain;float:right;margin:0 0 12px 18px;border-radius:14px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-rule{overflow:hidden}.intro-scope h3{margin:22px 0 10px}.intro-scope ul{padding-left:22px}.intro-scope p{margin:8px 0}@media(max-width:700px){.intro-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:420px){.intro-grid{grid-template-columns:1fr}.intro-tom{float:none;width:130px;margin:8px 0}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Use short, clear sentences to meet someone, exchange simple information and introduce another person. Work through the tasks aloud. Recording is optional; the lesson records practice completion, not a pronunciation score.</p><div class=\"intro-callout\"><strong>Speaking routine</strong><p>Listen → repeat → change one detail → speak without looking. At the end, record a 30–60 second introduction or practise with a partner.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div><h3>Useful sentence patterns</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>I am / I&#39;m</strong><small>I&#39;m Tom.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I&#39;m Tom.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>You are / You&#39;re</strong><small>You&#39;re a student.</small><button type=\"button\" class=\"intro-audio\" data-text=\"You&#39;re a student.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>He is / He&#39;s</strong><small>He&#39;s from Germany.</small><button type=\"button\" class=\"intro-audio\" data-text=\"He&#39;s from Germany.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>She is / She&#39;s</strong><small>She&#39;s from Uzbekistan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"She&#39;s from Uzbekistan.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>It is / It&#39;s</strong><small>It&#39;s Monday.</small><button type=\"button\" class=\"intro-audio\" data-text=\"It&#39;s Monday.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Is he …?</strong><small>Is he Tom?</small><button type=\"button\" class=\"intro-audio\" data-text=\"Is he Tom?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Are you …?</strong><small>Are you a student?</small><button type=\"button\" class=\"intro-audio\" data-text=\"Are you a student?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Listen and speak with Tom</h3><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Tom:</strong> Hello! I am Tom. <button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> Hi, Tom. I am Nasiba. <button type=\"button\" class=\"intro-audio\" data-text=\"Hi, Tom. I am Nasiba.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Nice to meet you, Nasiba. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, Nasiba.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> Nice to meet you, too. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, too.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> I am from Uzbekistan. Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"I am from Uzbekistan. Where are you from?\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> I am from Germany. <button type=\"button\" class=\"intro-audio\" data-text=\"I am from Germany.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Now you speak.</strong><p>Read both roles aloud. Say the same conversation again without reading, using your own name and country. If you have a partner, take turns.</p></div><h3>Read, understand, then retell</h3><div class=\"intro-rule\"><img class=\"intro-tom\" src=\"assets/homepage/level-a1.webp\" alt=\"FluentSteps A1 learner illustration\" loading=\"lazy\" onerror=\"this.hidden=true\"><p>Hello! I am Tom. I am from Germany. I am a student. Today is Monday.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom. I am from Germany. I am a student. Today is Monday.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Answer aloud: What is his name? Where is he from? What day is it?</p><p>Now retell: <strong>He is Tom. He is from Germany. He is a student.</strong></p><p>Finally, introduce yourself without reading. You may invent your details.</p></div><div class=\"intro-callout\"><strong>Self-check</strong><ul><li>Did I greet the listener?</li><li>Did I say a name and a country clearly?</li><li>Did I ask and answer a simple question?</li><li>Could another person understand me?</li></ul></div></div>"
  },
  "a1-intro-grammar": {
    "questions": {},
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Use the verb be to introduce yourself, talk about another person and ask simple questions. Practise each example aloud.</p><h3>1. Say who you are</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Subject</th><th scope=\"col\">Full form</th><th scope=\"col\">Short form</th></tr></thead><tbody><tr><th scope=\"row\">I</th><td>I am</td><td>I’m</td></tr><tr><th scope=\"row\">you</th><td>you are</td><td>you’re</td></tr><tr><th scope=\"row\">he</th><td>he is</td><td>he’s</td></tr><tr><th scope=\"row\">she</th><td>she is</td><td>she’s</td></tr><tr><th scope=\"row\">it</th><td>it is</td><td>it’s</td></tr></tbody></table></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Introduce yourself</h4><p>I am Tom. I’m from Germany.</p><button type=\"button\" class=\"intro-audio\" data-text=\"I am Tom. I’m from Germany.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>Introduce someone else</h4><p>She is Nasiba. She’s from Uzbekistan.</p><button type=\"button\" class=\"intro-audio\" data-text=\"She is Nasiba. She’s from Uzbekistan.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article></div><div class=\"intro-callout\"><strong>Speak</strong><p>Say your name and country using I am. Say the same sentences again with I’m.</p></div><h3>2. Say no politely</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Full form</th><th scope=\"col\">Short form</th></tr></thead><tbody><tr><th scope=\"row\">I am not Tom.</th><td>I’m not Tom.</td></tr><tr><th scope=\"row\">You are not Tom.</th><td>You aren’t Tom.</td></tr><tr><th scope=\"row\">He is not Tom.</th><td>He isn’t Tom.</td></tr><tr><th scope=\"row\">She is not from Germany.</th><td>She isn’t from Germany.</td></tr></tbody></table></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Correct a name</h4><p>I’m not Tom. I’m Nasiba.</p><button type=\"button\" class=\"intro-audio\" data-text=\"I’m not Tom. I’m Nasiba.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>Correct a country</h4><p>She isn’t from Germany. She’s from Uzbekistan.</p><button type=\"button\" class=\"intro-audio\" data-text=\"She isn’t from Germany. She’s from Uzbekistan.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article></div><h3>3. Ask and answer</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Statement</th><th scope=\"col\">Question</th><th scope=\"col\">Short answer</th></tr></thead><tbody><tr><th scope=\"row\">You are Tom.</th><td>Are you Tom?</td><td>Yes, I am. / No, I’m not.</td></tr><tr><th scope=\"row\">He is from Germany.</th><td>Is he from Germany?</td><td>Yes, he is. / No, he isn’t.</td></tr><tr><th scope=\"row\">She is Nasiba.</th><td>Is she Nasiba?</td><td>Yes, she is. / No, she isn’t.</td></tr></tbody></table></div><div class=\"intro-callout\"><strong>Question word order</strong><p>Put am, is or are before the person in yes/no questions. With what and where, say the question word first: What is your name? Where are you from?</p></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Ask for a name</h4><p>What is your name? My name is Tom.</p><button type=\"button\" class=\"intro-audio\" data-text=\"What is your name? My name is Tom.\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;text&quot;:&quot;What is your name?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;text&quot;:&quot;My name is Tom.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>Ask for a country</h4><p>Where are you from? I’m from Germany.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from? I’m from Germany.\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;text&quot;:&quot;Where are you from?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;text&quot;:&quot;I’m from Germany.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article></div><h3>4. Real conversation</h3><div class=\"intro-profile\"><p>Tom: Hello! Are you Nasiba?</p><button type=\"button\" class=\"intro-audio\" data-text=\"Tom: Hello! Are you Nasiba?\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;text&quot;:&quot;Hello! Are you Nasiba?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Nasiba: Yes, I am. Are you Tom?</p><button type=\"button\" class=\"intro-audio\" data-text=\"Nasiba: Yes, I am. Are you Tom?\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;text&quot;:&quot;Yes, I am. Are you Tom?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Tom: Yes, I am. Where are you from?</p><button type=\"button\" class=\"intro-audio\" data-text=\"Tom: Yes, I am. Where are you from?\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;text&quot;:&quot;Yes, I am. Where are you from?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Nasiba: I’m from Uzbekistan. Nice to meet you!</p><button type=\"button\" class=\"intro-audio\" data-text=\"Nasiba: I’m from Uzbekistan. Nice to meet you!\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;text&quot;:&quot;I’m from Uzbekistan. Nice to meet you!&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-callout\"><strong>Speak without reading</strong><p>Play both roles. Change the names and countries. Ask one question and answer it with a partner or on your own.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>"
  },
  "a1-intro-listening": {
    "questions": {
      "0": [
        {
          "text": "Good afternoon!",
          "role": "narrator"
        }
      ],
      "1": [
        {
          "text": "Hi. I’m Diego.",
          "role": "male"
        }
      ],
      "2": [
        {
          "text": "My name is Aisha. I’m from Spain.",
          "role": "female"
        }
      ],
      "3": [
        {
          "text": "Hello, class. Today is Wednesday.",
          "role": "narrator"
        }
      ],
      "4": [
        {
          "text": "Number seven, please.",
          "role": "narrator"
        }
      ],
      "5": [
        {
          "text": "Can you repeat that, please?",
          "role": "narrator"
        }
      ],
      "6": [
        {
          "text": "B. E. N.",
          "role": "male"
        }
      ],
      "7": [
        {
          "text": "Nice to meet you.",
          "role": "narrator"
        }
      ],
      "8": [
        {
          "text": "Are you Tom?",
          "role": "female"
        },
        {
          "text": "No, I’m not. I’m Diego.",
          "role": "male"
        }
      ],
      "9": [
        {
          "text": "Hello, I’m Nasiba.",
          "role": "female"
        },
        {
          "text": "Where are you from?",
          "role": "male"
        },
        {
          "text": "I’m from Uzbekistan.",
          "role": "female"
        }
      ],
      "10": [
        {
          "text": "What is your name?",
          "role": "male"
        },
        {
          "text": "I’m Eva.",
          "role": "female"
        },
        {
          "text": "How do you spell it?",
          "role": "male"
        },
        {
          "text": "E. V. A.",
          "role": "female"
        }
      ],
      "11": [
        {
          "text": "Good morning. Is it Monday?",
          "role": "male"
        },
        {
          "text": "No, it’s Tuesday.",
          "role": "female"
        }
      ],
      "12": [
        {
          "text": "Number nine?",
          "role": "female"
        },
        {
          "text": "No, number five.",
          "role": "male"
        }
      ],
      "13": [
        {
          "text": "Hi! My name is Ali. I’m from Czechia.",
          "role": "male"
        },
        {
          "text": "Nice to meet you, Ali.",
          "role": "female"
        }
      ],
      "14": [
        {
          "text": "I don’t understand. Can you repeat that, please?",
          "role": "male"
        },
        {
          "text": "Yes, of course.",
          "role": "female"
        }
      ],
      "15": [
        {
          "text": "Good morning! Are you Hana?",
          "role": "male"
        },
        {
          "text": "No, I’m Emma. I’m from Poland.",
          "role": "female"
        }
      ],
      "16": [
        {
          "text": "Good morning! Are you Hana?",
          "role": "male"
        },
        {
          "text": "No, I’m Emma. I’m from Poland.",
          "role": "female"
        }
      ],
      "17": [
        {
          "text": "Hello, everyone. Today is Thursday. Number six, please.",
          "role": "narrator"
        }
      ],
      "18": [
        {
          "text": "Hi. I’m Tom. I’m from Germany.",
          "role": "male"
        },
        {
          "text": "Hello, Tom. I’m Nasiba. I’m from Uzbekistan.",
          "role": "female"
        }
      ],
      "19": [
        {
          "text": "Hello! My name is Pablo. Where are you from?",
          "role": "male"
        },
        {
          "text": "I’m from Japan. Nice to meet you.",
          "role": "female"
        },
        {
          "text": "Nice to meet you, too. Goodbye!",
          "role": "male"
        }
      ]
    },
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Listen for the key information: a name, country, day or number. You do not need to understand every word.</p><div class=\"intro-callout\"><strong>Listen → find → say</strong><p>First, listen without reading. Say the key word you hear. Listen again, then check the transcript. Repeat one complete sentence aloud.</p></div><h3>Warm-up: three short messages</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>A first meeting</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! My name is Hana. I’m from Poland.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Play message</button><details><summary>Show transcript</summary><p>Hello! My name is Hana. I’m from Poland.</p></details></article><article class=\"intro-card\"><h4>A name check</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Are you Tom? No, I’m not. I’m Adam.\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;text&quot;:&quot;Are you Tom?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;text&quot;:&quot;No, I’m not. I’m Adam.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Play message</button><details><summary>Show transcript</summary><p>Are you Tom? No, I’m not. I’m Adam.</p></details></article><article class=\"intro-card\"><h4>A classroom message</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Good morning! It’s Tuesday. Listen, please.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Play message</button><details><summary>Show transcript</summary><p>Good morning! It’s Tuesday. Listen, please.</p></details></article></div><h3>What to listen for</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>A person</h4><p>My name is … / I’m …</p><p>Listen for the name. Say: Her name is … or His name is …</p></article><article class=\"intro-card\"><h4>A place</h4><p>I’m from …</p><p>Listen for the country. Say: He’s from … or She’s from …</p></article><article class=\"intro-card\"><h4>A day or number</h4><p>Today is … / Number …</p><p>Listen for the day or number and repeat it.</p></article><article class=\"intro-card\"><h4>A polite reply</h4><p>Nice to meet you. / Can you repeat that, please?</p><p>Repeat the reply, then use it in your own conversation.</p></article></div><div class=\"intro-callout\"><strong>Audio practice</strong><p>The practice exercises match male and female characters to English voices available on your device. Normal speed and slow replay are available. Voice options lets you choose and preview voices. The transcript appears after answering. If audio is unavailable, check your device or try a supported browser before starting.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>"
  },
  "a1-intro-reading": {
    "questions": {},
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><p>Read short personal profiles, classroom messages and dialogues. Find key information, understand meaning and retell what you read.</p><div class=\"intro-callout\"><strong>Read → understand → retell</strong><p>Read the text quietly first. Find a name, place, day or other detail. Read it again if you need to. Then close the text and tell someone the key information.</p></div><h3>1. Read a profile</h3><div class=\"intro-profile\"><strong>Tom’s class profile</strong><p>Hi! I’m Tom. I’m from Germany. I’m a student. Today is Monday. Nice to meet you!</p><details><summary>Check key information</summary><dl><dt>Name</dt><dd>Tom</dd><dt>Country</dt><dd>Germany</dd><dt>Day</dt><dd>Monday</dd></dl></details></div><div class=\"intro-callout\"><strong>Say it in your own words</strong><p>What is his name? Where is he from? What day is it? Retell: His name is Tom. He’s from Germany. It’s Monday.</p></div><h3>2. Read a second profile</h3><div class=\"intro-profile\"><strong>A new classmate</strong><p>Hello! My name is Nasiba. I’m from Uzbekistan. I’m a student. My name is N-A-S-I-B-A. Nice to meet you!</p><details><summary>Check key information</summary><dl><dt>Name</dt><dd>Nasiba</dd><dt>Country</dt><dd>Uzbekistan</dd><dt>Role</dt><dd>Student</dd></dl></details></div><div class=\"intro-callout\"><strong>Compare</strong><p>Who is from Germany? Who is from Uzbekistan? Say two sentences about the students.</p></div><h3>3. Read a dialogue</h3><div class=\"intro-profile\"><p>Hana: Good morning! Are you Tom?</p><p>Adam: No, I’m not. I’m Adam.</p><p>Hana: Nice to meet you, Adam. Where are you from?</p><p>Adam: I’m from Spain. Nice to meet you, too!</p></div><div class=\"intro-callout\"><strong>From reading to speaking</strong><p>Who says Good morning? Who is from Spain? Once you understand the dialogue, read both roles aloud. Say the conversation again without the text, using a different name and country.</p></div><h3>4. Useful reading habits</h3><ul><li>Look for names and capital letters.</li><li>Look for from before a country.</li><li>Use the question to find the right part of the text.</li><li>Retell one or two key facts in simple English.</li></ul><p>The 20 reading questions are scored. Your retell and personal answers are oral practice, not automatically scored.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>"
  },
  "a1-intro-writing": {
    "questions": {
      "0": [
        {
          "text": "Hello",
          "role": "narrator"
        }
      ],
      "1": [
        {
          "text": "Monday",
          "role": "narrator"
        }
      ],
      "2": [
        {
          "text": "Japan",
          "role": "narrator"
        }
      ],
      "3": [
        {
          "text": "Student",
          "role": "narrator"
        }
      ],
      "4": [
        {
          "text": "Seven",
          "role": "narrator"
        }
      ]
    },
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Write simple words, clear sentences and a short introduction. Use written English to prepare for a conversation, then speak without your notes.</p><h3>1. Listen and spell</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Hello</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Hello\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Monday</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Monday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Germany</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Germany\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Student</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Student\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Say it, look away, and write it from memory.</p></article></div><h3>2. Capital letters and punctuation</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Check</th><th scope=\"col\">Example</th></tr></thead><tbody><tr><th scope=\"row\">Capital I</th><td>I am Tom.</td></tr><tr><th scope=\"row\">Name</th><td>My name is Nasiba.</td></tr><tr><th scope=\"row\">Country</th><td>I am from Uzbekistan.</td></tr><tr><th scope=\"row\">Day</th><td>Today is Monday.</td></tr><tr><th scope=\"row\">Full stop</th><td>I am a student.</td></tr><tr><th scope=\"row\">Question mark</th><td>Where are you from?</td></tr></tbody></table></div><div class=\"intro-callout\"><strong>Writing check</strong><p>The engine checks spelling and word order in the graded tasks; it does not score capitalisation or final punctuation. Check these yourself.</p></div><h3>3. From notes to sentences</h3><div class=\"intro-profile\"><dl><dt>Name</dt><dd>Tom</dd><dt>Country</dt><dd>Germany</dd><dt>Role</dt><dd>Student</dd></dl><p><strong>Model:</strong> Hello! I’m Tom. I’m from Germany. I’m a student. Nice to meet you!</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I’m Tom. I’m from Germany. I’m a student. Nice to meet you!\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen to model</button></div><div class=\"intro-callout\"><strong>Write → read aloud → speak</strong><p>Write your own introduction using real or invented details. Read it aloud once. Look away and introduce yourself again without reading.</p></div><h3>4. Self-check</h3><div class=\"intro-card\"><label><input type=\"checkbox\"> I used a greeting and a name.</label><label><input type=\"checkbox\"> I used am, is or are correctly.</label><label><input type=\"checkbox\"> I checked spelling, capital letters and punctuation.</label><label><input type=\"checkbox\"> I read my writing aloud and spoke without reading.</label><p>This checklist is for practice and is not saved.</p></div><div class=\"intro-callout\"><strong>How the lesson is scored</strong><p>Complete 20 tasks: 15 scored spelling, grammar and word-order exercises, followed by 5 independent writing tasks. Compare your last five responses with model answers. Those tasks are not automatically graded. Your account saves the scored result once all tasks are complete, not your personal written texts.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>"
  }
};
for(const [id,p] of Object.entries(patches)){const l=window.FluentStepsLessons?.[id];if(!l)continue;l.material=p.material;for(const [i,turns] of Object.entries(p.questions)){if(l.questions[i])l.questions[i].voiceTurns=turns;}}
})();

/* Phase 20.2.2 — original, contextual communicative Unit 01 content. */
(function(){
"use strict";
const revision={
  "a1-intro-vocabulary": {
    "material": "<style>.intro-scope{color:#172033}.intro-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 24px}.intro-word{border:1px solid #e6e3f1;border-radius:14px;background:#faf9ff;padding:14px;min-width:0}.intro-word strong{display:block;color:#3730a3;font-size:17px}.intro-word small{display:block;margin:4px 0;color:#475569}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:8px 11px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-callout{background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;padding:14px 18px;margin:16px 0}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-tom{width:min(190px,42%);height:auto;object-fit:contain;float:right;margin:0 0 12px 18px;border-radius:14px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-rule{overflow:hidden}.intro-scope h3{margin:22px 0 10px}.intro-scope ul{padding-left:22px}.intro-scope p{margin:8px 0}@media(max-width:700px){.intro-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:420px){.intro-grid{grid-template-columns:1fr}.intro-tom{float:none;width:130px;margin:8px 0}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Learn a few phrases, listen to each one, and say it aloud. The goal is to greet someone and introduce yourself, not simply recognise words.</p><div class=\"intro-callout\"><strong>Listen → repeat → use it.</strong><p>After each group, close your eyes or look away and say three words or phrases from memory.</p><p>Character voices are matched to the speaker when available. Choose and preview different English voices in Voice options. Final recorded FluentSteps audio will be added later.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div><h3>Greetings and polite replies</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Hello</strong><small>A greeting at any time.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Hello\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Hi</strong><small>An informal greeting.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Hi\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Good morning</strong><small>A greeting in the morning.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good morning\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Good afternoon</strong><small>A greeting in the afternoon.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good afternoon\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Good evening</strong><small>A greeting in the evening.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good evening\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Nice to meet you</strong><small>Say this when you meet someone for the first time.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Thank you</strong><small>Say this after someone helps you.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Thank you\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Please</strong><small>Use this to make a request polite.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Please\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Goodbye</strong><small>Say this when you leave.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Goodbye\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Good night</strong><small>Say this when leaving in the late evening or going to bed.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good night\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Numbers 0–10</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Zero</strong><small>0</small><button type=\"button\" class=\"intro-audio\" data-text=\"Zero\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>One</strong><small>1</small><button type=\"button\" class=\"intro-audio\" data-text=\"One\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Two</strong><small>2</small><button type=\"button\" class=\"intro-audio\" data-text=\"Two\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Three</strong><small>3</small><button type=\"button\" class=\"intro-audio\" data-text=\"Three\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Four</strong><small>4</small><button type=\"button\" class=\"intro-audio\" data-text=\"Four\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Five</strong><small>5</small><button type=\"button\" class=\"intro-audio\" data-text=\"Five\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Six</strong><small>6</small><button type=\"button\" class=\"intro-audio\" data-text=\"Six\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Seven</strong><small>7</small><button type=\"button\" class=\"intro-audio\" data-text=\"Seven\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Eight</strong><small>8</small><button type=\"button\" class=\"intro-audio\" data-text=\"Eight\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Nine</strong><small>9</small><button type=\"button\" class=\"intro-audio\" data-text=\"Nine\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Ten</strong><small>10</small><button type=\"button\" class=\"intro-audio\" data-text=\"Ten\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Alphabet: spell your name</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>A</strong><button type=\"button\" class=\"intro-audio\" data-text=\"A\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>B</strong><button type=\"button\" class=\"intro-audio\" data-text=\"B\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>C</strong><button type=\"button\" class=\"intro-audio\" data-text=\"C\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>D</strong><button type=\"button\" class=\"intro-audio\" data-text=\"D\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>E</strong><button type=\"button\" class=\"intro-audio\" data-text=\"E\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>F</strong><button type=\"button\" class=\"intro-audio\" data-text=\"F\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>G</strong><button type=\"button\" class=\"intro-audio\" data-text=\"G\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>H</strong><button type=\"button\" class=\"intro-audio\" data-text=\"H\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>I</strong><button type=\"button\" class=\"intro-audio\" data-text=\"I\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>J</strong><button type=\"button\" class=\"intro-audio\" data-text=\"J\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>K</strong><button type=\"button\" class=\"intro-audio\" data-text=\"K\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>L</strong><button type=\"button\" class=\"intro-audio\" data-text=\"L\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>M</strong><button type=\"button\" class=\"intro-audio\" data-text=\"M\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>N</strong><button type=\"button\" class=\"intro-audio\" data-text=\"N\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>O</strong><button type=\"button\" class=\"intro-audio\" data-text=\"O\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>P</strong><button type=\"button\" class=\"intro-audio\" data-text=\"P\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Q</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Q\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>R</strong><button type=\"button\" class=\"intro-audio\" data-text=\"R\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>S</strong><button type=\"button\" class=\"intro-audio\" data-text=\"S\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>T</strong><button type=\"button\" class=\"intro-audio\" data-text=\"T\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>U</strong><button type=\"button\" class=\"intro-audio\" data-text=\"U\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>V</strong><button type=\"button\" class=\"intro-audio\" data-text=\"V\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>W</strong><button type=\"button\" class=\"intro-audio\" data-text=\"W\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>X</strong><button type=\"button\" class=\"intro-audio\" data-text=\"X\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Y</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Y\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Z</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Z\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Days of the week</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Monday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Monday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Tuesday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Tuesday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Wednesday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Wednesday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Thursday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Thursday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Friday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Friday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Saturday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Saturday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Sunday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Sunday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Countries</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Germany</strong><small>Tom is from Germany.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Germany\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Uzbekistan</strong><small>I am from Uzbekistan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Uzbekistan\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Czechia</strong><small>I am from Czechia.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Czechia\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Spain</strong><small>She is from Spain.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Spain\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Poland</strong><small>He is from Poland.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Poland\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Japan</strong><small>She is from Japan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Japan\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Useful classroom phrases</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>What&#39;s your name?</strong><small>Ask for a name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"What&#39;s your name?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>I&#39;m Tom.</strong><small>Say your name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I&#39;m Tom.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Where are you from?</strong><small>Ask about a country.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Can you repeat that, please?</strong><small>Ask someone to say it again.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Can you repeat that, please?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>How do you spell it?</strong><small>Ask for the letters in a name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"How do you spell it?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>I don&#39;t understand.</strong><small>Say that you need help.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I don&#39;t understand.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Listen, please.</strong><small>A classroom instruction.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Listen, please.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Pronunciation and spelling</strong><p>Listen to your name or say it slowly. Practise with Tom: T – O – M. Emphasise the stressed part of familiar words: GOOD morning, THANK you. Clear communication is the goal, not imitation of a particular accent.</p><button type=\"button\" class=\"intro-audio\" data-text=\"T. O. M.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Hear the letters</button></div><h3>Meet a classmate</h3><p>Tom and Nasiba are waiting outside their English classroom. Listen to the whole exchange first, then practise each line.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Hi! Are you in this class?&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;Yes, I am.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Great! I’m Tom.&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;Hi, Tom. I’m Nasiba.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Nice to meet you.&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;You too.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Where are you from?&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;Uzbekistan. And you?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Germany.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen to conversation</button><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Tom:</strong> Hi! Are you in this class? <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Hi! Are you in this class?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> Yes, I am. <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;Yes, I am.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Great! I’m Tom. <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Great! I’m Tom.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> Hi, Tom. I’m Nasiba. <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;Hi, Tom. I’m Nasiba.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Nice to meet you. <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Nice to meet you.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> You too. <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;You too.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Where are you from? <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Where are you from?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Nasiba:</strong> Uzbekistan. And you? <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;Uzbekistan. And you?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Germany. <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Germany.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Useful expressions</strong><p>“You too” is a natural short reply to “Nice to meet you.” “And you?” asks the same question back.</p></div><div class=\"intro-callout\"><strong>Your turn</strong><p>Play both roles. Now replace the names and countries with your own or invented details. Say the same conversation without reading.</p></div><h3>A message to the class</h3><div class=\"intro-profile\"><strong>Tom</strong><p>Hi, everyone! I’m Tom. I’m from Germany, but I’m in London now. I’m new to the class. Nice to meet you all!</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Hi, everyone! I’m Tom. I’m from Germany, but I’m in London now. I’m new to the class. Nice to meet you all!&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen to Tom</button></div><div class=\"intro-callout\"><strong>Read, understand, then retell</strong><p>Where is Tom from? Where is he now? Tell someone two facts about Tom. Then introduce yourself.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>"
  },
  "a1-intro-grammar": {
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Use the verb be to introduce yourself, talk about another person and ask simple questions. Practise each example aloud.</p><h3>1. Say who you are</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Subject</th><th scope=\"col\">Full form</th><th scope=\"col\">Short form</th></tr></thead><tbody><tr><th scope=\"row\">I</th><td>I am</td><td>I’m</td></tr><tr><th scope=\"row\">you</th><td>you are</td><td>you’re</td></tr><tr><th scope=\"row\">he</th><td>he is</td><td>he’s</td></tr><tr><th scope=\"row\">she</th><td>she is</td><td>she’s</td></tr><tr><th scope=\"row\">it</th><td>it is</td><td>it’s</td></tr></tbody></table></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Introduce yourself</h4><p>I am Tom. I’m from Germany.</p><button type=\"button\" class=\"intro-audio\" data-text=\"I am Tom. I’m from Germany.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>Introduce someone else</h4><p>She is Nasiba. She’s from Uzbekistan.</p><button type=\"button\" class=\"intro-audio\" data-text=\"She is Nasiba. She’s from Uzbekistan.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article></div><div class=\"intro-callout\"><strong>Speak</strong><p>Say your name and country using I am. Say the same sentences again with I’m.</p></div><h3>2. Say no politely</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Full form</th><th scope=\"col\">Short form</th></tr></thead><tbody><tr><th scope=\"row\">I am not Tom.</th><td>I’m not Tom.</td></tr><tr><th scope=\"row\">You are not Tom.</th><td>You aren’t Tom.</td></tr><tr><th scope=\"row\">He is not Tom.</th><td>He isn’t Tom.</td></tr><tr><th scope=\"row\">She is not from Germany.</th><td>She isn’t from Germany.</td></tr></tbody></table></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Correct a name</h4><p>I’m not Tom. I’m Nasiba.</p><button type=\"button\" class=\"intro-audio\" data-text=\"I’m not Tom. I’m Nasiba.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>Correct a country</h4><p>She isn’t from Germany. She’s from Uzbekistan.</p><button type=\"button\" class=\"intro-audio\" data-text=\"She isn’t from Germany. She’s from Uzbekistan.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article></div><h3>3. Ask and answer</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Statement</th><th scope=\"col\">Question</th><th scope=\"col\">Short answer</th></tr></thead><tbody><tr><th scope=\"row\">You are Tom.</th><td>Are you Tom?</td><td>Yes, I am. / No, I’m not.</td></tr><tr><th scope=\"row\">He is from Germany.</th><td>Is he from Germany?</td><td>Yes, he is. / No, he isn’t.</td></tr><tr><th scope=\"row\">She is Nasiba.</th><td>Is she Nasiba?</td><td>Yes, she is. / No, she isn’t.</td></tr></tbody></table></div><div class=\"intro-callout\"><strong>Question word order</strong><p>Put am, is or are before the person in yes/no questions. With what and where, say the question word first: What is your name? Where are you from?</p></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Ask for a name</h4><p>What is your name? My name is Tom.</p><button type=\"button\" class=\"intro-audio\" data-text=\"What is your name? My name is Tom.\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;text&quot;:&quot;What is your name?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;text&quot;:&quot;My name is Tom.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>Ask for a country</h4><p>Where are you from? I’m from Germany.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from? I’m from Germany.\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;text&quot;:&quot;Where are you from?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;text&quot;:&quot;I’m from Germany.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article></div><h3>4. Real conversation</h3><p>Tom meets his teacher before class. Listen and notice the short answers and questions.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Anna&quot;,&quot;text&quot;:&quot;Excuse me. Are you Tom?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Yes, I am. Are you the teacher?&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Anna&quot;,&quot;text&quot;:&quot;Yes, I am. I’m Anna. Where are you from?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;I’m from Germany.&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Anna&quot;,&quot;text&quot;:&quot;Great. Nice to meet you.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Nice to meet you, too.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen to conversation</button><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Anna:</strong> Excuse me. Are you Tom? <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Anna&quot;,&quot;text&quot;:&quot;Excuse me. Are you Tom?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Yes, I am. Are you the teacher? <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Yes, I am. Are you the teacher?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Anna:</strong> Yes, I am. I’m Anna. Where are you from? <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Anna&quot;,&quot;text&quot;:&quot;Yes, I am. I’m Anna. Where are you from?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> I’m from Germany. <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;I’m from Germany.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Anna:</strong> Great. Nice to meet you. <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Anna&quot;,&quot;text&quot;:&quot;Great. Nice to meet you.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Nice to meet you, too. <button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Nice to meet you, too.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Notice and practise</strong><p>Find “Are you …?” and “Where are you from?” in the conversation. Practise with a partner. Change the name and country, and use a negative short answer in one exchange.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>"
  },
  "a1-intro-writing": {
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Write simple words, clear sentences and a short introduction. Use written English to prepare for a conversation, then speak without your notes.</p><h3>1. Listen and spell</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Hello</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Hello\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Monday</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Monday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Germany</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Germany\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Student</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Student\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Say it, look away, and write it from memory.</p></article></div><h3>2. Capital letters and punctuation</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Check</th><th scope=\"col\">Example</th></tr></thead><tbody><tr><th scope=\"row\">Capital I</th><td>I am Tom.</td></tr><tr><th scope=\"row\">Name</th><td>My name is Nasiba.</td></tr><tr><th scope=\"row\">Country</th><td>I am from Uzbekistan.</td></tr><tr><th scope=\"row\">Day</th><td>Today is Monday.</td></tr><tr><th scope=\"row\">Full stop</th><td>I am a student.</td></tr><tr><th scope=\"row\">Question mark</th><td>Where are you from?</td></tr></tbody></table></div><div class=\"intro-callout\"><strong>Writing check</strong><p>The engine checks spelling and word order in the graded tasks; it does not score capitalisation or final punctuation. Check these yourself.</p></div><h3>3. From notes to sentences</h3><div class=\"intro-profile\"><dl><dt>Name</dt><dd>Tom</dd><dt>Country</dt><dd>Germany</dd><dt>Role</dt><dd>Student</dd></dl><p><strong>Model:</strong> Hi, everyone! I’m Tom. I’m from Germany. This is my first English class. Nice to meet you!</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hi, everyone! I’m Tom. I’m from Germany. This is my first English class. Nice to meet you!\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen to model</button></div><div class=\"intro-callout\"><strong>Write → read aloud → speak</strong><p>Write your own introduction using real or invented details. Read it aloud once. Look away and introduce yourself again without reading.</p></div><h3>4. Self-check</h3><div class=\"intro-card\"><label><input type=\"checkbox\"> I used a greeting and a name.</label><label><input type=\"checkbox\"> I used am, is or are correctly.</label><label><input type=\"checkbox\"> I checked spelling, capital letters and punctuation.</label><label><input type=\"checkbox\"> I read my writing aloud and spoke without reading.</label><p>This checklist is for practice and is not saved.</p></div><div class=\"intro-callout\"><strong>How the lesson is scored</strong><p>Complete 20 tasks: 15 scored spelling, grammar and word-order exercises, followed by 5 independent writing tasks. Compare your last five responses with model answers. Those tasks are not automatically graded. Your account saves the scored result once all tasks are complete, not your personal written texts.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>"
  },
  "a1-intro-listening": {
    "description": "Follow four first-day conversations. Listen for the main idea, replay for details, complete a registration card and retell what happened.",
    "materialTitle": "Listen for meaning",
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:28px 0 12px}.intro-scope h4{margin:0 0 8px;color:#4338ca}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f7f8ff;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-chat{margin:8px 0;border-radius:13px;background:#f2effe;padding:12px 15px;border:1px solid #e8e4fa}.intro-chat strong{display:block;color:#4338ca;font-size:13px;margin-bottom:4px}.intro-steps{display:grid;gap:8px}.intro-steps li{padding-left:3px}.intro-scene-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.intro-scene{border:1px solid #e4e1f1;border-radius:12px;padding:12px}.intro-scene strong{color:#4338ca;display:block;margin-bottom:5px}@media(max-width:600px){.intro-grid,.intro-scene-grid{grid-template-columns:1fr}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Follow a first day at English class, from registration to saying goodbye. Listen for useful information, not every word.</p><h3>The four situations</h3><div class=\"intro-scene-grid\"><div class=\"intro-scene\"><strong>At reception</strong>Give your name and spell it.</div><div class=\"intro-scene\"><strong>Meeting a classmate</strong>Say hello and exchange names and countries.</div><div class=\"intro-scene\"><strong>In the classroom</strong>Ask for a repeat when you do not understand.</div><div class=\"intro-scene\"><strong>After class</strong>Check the next class and say goodbye.</div></div><div class=\"intro-callout\"><strong>How to listen</strong><ol class=\"intro-steps\"><li>Listen once. What is happening?</li><li>Listen again. Find the name, country, day, number or other detail.</li><li>Answer the questions. Use slow replay if needed.</li><li>After each group, read the transcript and retell what happened.</li></ol></div><h3>Try a short conversation</h3><p>Listen first. Are the speakers meeting for the first time, or saying goodbye?</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Adam&quot;,&quot;text&quot;:&quot;Hello. Are you in this class?&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Hana&quot;,&quot;text&quot;:&quot;Yes, I am. I’m Hana.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Adam&quot;,&quot;text&quot;:&quot;I’m Adam. Nice to meet you.&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Hana&quot;,&quot;text&quot;:&quot;You too.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Play warm-up</button><details><summary>Check the meaning and transcript</summary><p>They are meeting for the first time.</p><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Adam:</strong> Hello. Are you in this class?</div><div class=\"intro-turn\"><strong>Hana:</strong> Yes, I am. I’m Hana.</div><div class=\"intro-turn\"><strong>Adam:</strong> I’m Adam. Nice to meet you.</div><div class=\"intro-turn\"><strong>Hana:</strong> You too.</div></div><p>Say both names aloud. Then play the roles using your own names.</p></details><h3>Useful classroom expressions</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Are you here for the English class?</h4><p>A welcome question at reception.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Alex (reception)&quot;,&quot;text&quot;:&quot;Are you here for the English class?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>How do you spell it?</h4><p>Use this when you need the letters in a name.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Anna&quot;,&quot;text&quot;:&quot;How do you spell it?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>Can you repeat that, please?</h4><p>Use this to ask someone to say something again.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Can you repeat that, please?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>See you then.</h4><p>A natural goodbye when you know when you will meet again.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;See you then.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article></div><div class=\"intro-callout\"><strong>Get ready</strong><p>Complete five questions for each conversation. You can listen again for each detail. The full transcript appears only after the fifth question of each group. The browser uses its available English voices; you can preview the character voices in Voice options.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>",
    "questions": [
      {
        "type": "listening",
        "question": "Where is Nasiba?",
        "instructions": "Part 1 of 4 · At reception — Listen once for the main idea.",
        "dialogue": [
          "Good morning. Are you here for the English class?",
          "Yes, I am.",
          "What’s your name?",
          "Nasiba.",
          "Sorry, how do you spell it?",
          "N. A. S. I. B. A.",
          "Thank you. Where are you from?",
          "Uzbekistan.",
          "Your class is on Monday, in room four.",
          "Thanks!"
        ],
        "voiceTurns": [
          {
            "text": "Good morning. Are you here for the English class?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Yes, I am.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "What’s your name?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Nasiba.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Sorry, how do you spell it?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "N. A. S. I. B. A.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Thank you. Where are you from?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Uzbekistan.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Your class is on Monday, in room four.",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Thanks!",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-1",
        "transcriptAfterAnswer": false,
        "options": [
          "At a language school",
          "At home",
          "At a café",
          "At a shop"
        ],
        "answer": "At a language school",
        "explanation": "She is joining an English class."
      },
      {
        "type": "listening",
        "question": "Complete the registration card: What is the student’s name?",
        "instructions": "Part 1 of 4 · At reception — Replay the same conversation and listen for the detail.",
        "dialogue": [
          "Good morning. Are you here for the English class?",
          "Yes, I am.",
          "What’s your name?",
          "Nasiba.",
          "Sorry, how do you spell it?",
          "N. A. S. I. B. A.",
          "Thank you. Where are you from?",
          "Uzbekistan.",
          "Your class is on Monday, in room four.",
          "Thanks!"
        ],
        "voiceTurns": [
          {
            "text": "Good morning. Are you here for the English class?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Yes, I am.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "What’s your name?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Nasiba.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Sorry, how do you spell it?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "N. A. S. I. B. A.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Thank you. Where are you from?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Uzbekistan.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Your class is on Monday, in room four.",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Thanks!",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-1",
        "transcriptAfterAnswer": false,
        "inputMode": "text",
        "answer": [
          "Nasiba",
          "N-A-S-I-B-A",
          "N A S I B A"
        ],
        "explanation": "The student says her name and spells it. Check the letters.",
        "passage": "English class registration\nName: ______\nCountry: ______\nDay: ______\nRoom: ______",
        "passageFormat": "lines"
      },
      {
        "type": "listening",
        "question": "Which country is on Nasiba’s registration card?",
        "instructions": "Part 1 of 4 · At reception — Replay the same conversation and listen for the detail.",
        "dialogue": [
          "Good morning. Are you here for the English class?",
          "Yes, I am.",
          "What’s your name?",
          "Nasiba.",
          "Sorry, how do you spell it?",
          "N. A. S. I. B. A.",
          "Thank you. Where are you from?",
          "Uzbekistan.",
          "Your class is on Monday, in room four.",
          "Thanks!"
        ],
        "voiceTurns": [
          {
            "text": "Good morning. Are you here for the English class?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Yes, I am.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "What’s your name?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Nasiba.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Sorry, how do you spell it?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "N. A. S. I. B. A.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Thank you. Where are you from?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Uzbekistan.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Your class is on Monday, in room four.",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Thanks!",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-1",
        "transcriptAfterAnswer": false,
        "options": [
          "Germany",
          "Uzbekistan",
          "Poland",
          "Spain"
        ],
        "answer": "Uzbekistan",
        "explanation": "Listen for the country after “Where are you from?”",
        "passage": "English class registration\nName: ______\nCountry: ______\nDay: ______\nRoom: ______",
        "passageFormat": "lines"
      },
      {
        "type": "listening",
        "question": "Complete the card: Which day is her class?",
        "instructions": "Part 1 of 4 · At reception — Replay the same conversation and listen for the detail.",
        "dialogue": [
          "Good morning. Are you here for the English class?",
          "Yes, I am.",
          "What’s your name?",
          "Nasiba.",
          "Sorry, how do you spell it?",
          "N. A. S. I. B. A.",
          "Thank you. Where are you from?",
          "Uzbekistan.",
          "Your class is on Monday, in room four.",
          "Thanks!"
        ],
        "voiceTurns": [
          {
            "text": "Good morning. Are you here for the English class?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Yes, I am.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "What’s your name?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Nasiba.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Sorry, how do you spell it?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "N. A. S. I. B. A.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Thank you. Where are you from?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Uzbekistan.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Your class is on Monday, in room four.",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Thanks!",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-1",
        "transcriptAfterAnswer": false,
        "inputMode": "text",
        "answer": "Monday",
        "explanation": "Days of the week begin with a capital letter.",
        "passage": "English class registration\nName: ______\nCountry: ______\nDay: ______\nRoom: ______",
        "passageFormat": "lines"
      },
      {
        "type": "listening",
        "question": "Complete the card: What is the room number?",
        "instructions": "Part 1 of 4 · At reception — Listen again for the last detail. Then retell the key facts aloud.",
        "dialogue": [
          "Good morning. Are you here for the English class?",
          "Yes, I am.",
          "What’s your name?",
          "Nasiba.",
          "Sorry, how do you spell it?",
          "N. A. S. I. B. A.",
          "Thank you. Where are you from?",
          "Uzbekistan.",
          "Your class is on Monday, in room four.",
          "Thanks!"
        ],
        "voiceTurns": [
          {
            "text": "Good morning. Are you here for the English class?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Yes, I am.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "What’s your name?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Nasiba.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Sorry, how do you spell it?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "N. A. S. I. B. A.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Thank you. Where are you from?",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Uzbekistan.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Your class is on Monday, in room four.",
            "role": "male",
            "speaker": "Alex (reception)"
          },
          {
            "text": "Thanks!",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-1",
        "transcriptAfterAnswer": true,
        "inputMode": "text",
        "answer": [
          "4",
          "four"
        ],
        "explanation": "Retell Nasiba’s name, country, day and room number without looking at your answers.",
        "passage": "English class registration\nName: ______\nCountry: ______\nDay: ______\nRoom: ______",
        "passageFormat": "lines"
      },
      {
        "type": "listening",
        "question": "What are the two people doing?",
        "instructions": "Part 2 of 4 · Meeting a classmate — Listen once for the main idea.",
        "dialogue": [
          "Hi. Is this your first class?",
          "Yes, it is.",
          "Me too. I’m Tom.",
          "I’m Nasiba. Nice to meet you.",
          "Nice to meet you, too. Where are you from?",
          "Uzbekistan. And you?",
          "I’m from Germany.",
          "Oh, nice. Let’s go in."
        ],
        "voiceTurns": [
          {
            "text": "Hi. Is this your first class?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Yes, it is.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Me too. I’m Tom.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "I’m Nasiba. Nice to meet you.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Nice to meet you, too. Where are you from?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Uzbekistan. And you?",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "I’m from Germany.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Oh, nice. Let’s go in.",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-2",
        "transcriptAfterAnswer": false,
        "options": [
          "Meeting for the first time",
          "Saying goodbye after class",
          "Talking to their teacher",
          "Spelling a name at reception"
        ],
        "answer": "Meeting for the first time",
        "explanation": "Listen for introductions and the reply to a greeting."
      },
      {
        "type": "listening",
        "question": "What is the male student’s name?",
        "instructions": "Part 2 of 4 · Meeting a classmate — Replay the same conversation and listen for the detail.",
        "dialogue": [
          "Hi. Is this your first class?",
          "Yes, it is.",
          "Me too. I’m Tom.",
          "I’m Nasiba. Nice to meet you.",
          "Nice to meet you, too. Where are you from?",
          "Uzbekistan. And you?",
          "I’m from Germany.",
          "Oh, nice. Let’s go in."
        ],
        "voiceTurns": [
          {
            "text": "Hi. Is this your first class?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Yes, it is.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Me too. I’m Tom.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "I’m Nasiba. Nice to meet you.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Nice to meet you, too. Where are you from?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Uzbekistan. And you?",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "I’m from Germany.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Oh, nice. Let’s go in.",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-2",
        "transcriptAfterAnswer": false,
        "options": [
          "Adam",
          "Pablo",
          "Tom",
          "Diego"
        ],
        "answer": "Tom",
        "explanation": "He introduces himself after “Me too.”"
      },
      {
        "type": "listening",
        "question": "Where is the male student from?",
        "instructions": "Part 2 of 4 · Meeting a classmate — Replay the same conversation and listen for the detail.",
        "dialogue": [
          "Hi. Is this your first class?",
          "Yes, it is.",
          "Me too. I’m Tom.",
          "I’m Nasiba. Nice to meet you.",
          "Nice to meet you, too. Where are you from?",
          "Uzbekistan. And you?",
          "I’m from Germany.",
          "Oh, nice. Let’s go in."
        ],
        "voiceTurns": [
          {
            "text": "Hi. Is this your first class?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Yes, it is.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Me too. I’m Tom.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "I’m Nasiba. Nice to meet you.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Nice to meet you, too. Where are you from?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Uzbekistan. And you?",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "I’m from Germany.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Oh, nice. Let’s go in.",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-2",
        "transcriptAfterAnswer": false,
        "options": [
          "Germany",
          "Japan",
          "Spain",
          "Czechia"
        ],
        "answer": "Germany",
        "explanation": "Listen at the end of the introduction."
      },
      {
        "type": "listening",
        "question": "What does “And you?” ask in this conversation?",
        "instructions": "Part 2 of 4 · Meeting a classmate — Replay the same conversation and listen for the detail.",
        "dialogue": [
          "Hi. Is this your first class?",
          "Yes, it is.",
          "Me too. I’m Tom.",
          "I’m Nasiba. Nice to meet you.",
          "Nice to meet you, too. Where are you from?",
          "Uzbekistan. And you?",
          "I’m from Germany.",
          "Oh, nice. Let’s go in."
        ],
        "voiceTurns": [
          {
            "text": "Hi. Is this your first class?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Yes, it is.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Me too. I’m Tom.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "I’m Nasiba. Nice to meet you.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Nice to meet you, too. Where are you from?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Uzbekistan. And you?",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "I’m from Germany.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Oh, nice. Let’s go in.",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-2",
        "transcriptAfterAnswer": false,
        "options": [
          "What’s your name?",
          "Where are you from?",
          "What day is it?",
          "How do you spell it?"
        ],
        "answer": "Where are you from?",
        "explanation": "The speaker asks the previous question back."
      },
      {
        "type": "listening",
        "question": "What do they decide to do at the end?",
        "instructions": "Part 2 of 4 · Meeting a classmate — Listen again for the last detail. Then retell the key facts aloud.",
        "dialogue": [
          "Hi. Is this your first class?",
          "Yes, it is.",
          "Me too. I’m Tom.",
          "I’m Nasiba. Nice to meet you.",
          "Nice to meet you, too. Where are you from?",
          "Uzbekistan. And you?",
          "I’m from Germany.",
          "Oh, nice. Let’s go in."
        ],
        "voiceTurns": [
          {
            "text": "Hi. Is this your first class?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Yes, it is.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Me too. I’m Tom.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "I’m Nasiba. Nice to meet you.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Nice to meet you, too. Where are you from?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Uzbekistan. And you?",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "I’m from Germany.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Oh, nice. Let’s go in.",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-2",
        "transcriptAfterAnswer": true,
        "options": [
          "Go into the classroom",
          "Go home",
          "Go to a café",
          "Leave the school"
        ],
        "answer": "Go into the classroom",
        "explanation": "Retell the meeting, then have the same kind of conversation using your own details."
      },
      {
        "type": "listening",
        "question": "Who is speaking to the students?",
        "instructions": "Part 3 of 4 · In the classroom — Listen once for the main idea.",
        "dialogue": [
          "Good morning, everyone. I’m Anna, your teacher.",
          "Open your books at page six, please.",
          "Sorry, can you repeat that, please?",
          "Page six.",
          "Six, not seven?",
          "Yes, that’s right.",
          "OK. Thank you.",
          "What’s your name?",
          "I’m Tom.",
          "Nice to meet you, Tom."
        ],
        "voiceTurns": [
          {
            "text": "Good morning, everyone. I’m Anna, your teacher.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Open your books at page six, please.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Sorry, can you repeat that, please?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Page six.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Six, not seven?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Yes, that’s right.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "OK. Thank you.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "What’s your name?",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "I’m Tom.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Nice to meet you, Tom.",
            "role": "female",
            "speaker": "Anna"
          }
        ],
        "audioGroup": "a1-intro-listening-part-3",
        "transcriptAfterAnswer": false,
        "options": [
          "The receptionist",
          "The teacher",
          "A new student",
          "A friend outside class"
        ],
        "answer": "The teacher",
        "explanation": "The speaker introduces herself to the whole class."
      },
      {
        "type": "listening",
        "question": "What is the teacher’s name?",
        "instructions": "Part 3 of 4 · In the classroom — Replay the same conversation and listen for the detail.",
        "dialogue": [
          "Good morning, everyone. I’m Anna, your teacher.",
          "Open your books at page six, please.",
          "Sorry, can you repeat that, please?",
          "Page six.",
          "Six, not seven?",
          "Yes, that’s right.",
          "OK. Thank you.",
          "What’s your name?",
          "I’m Tom.",
          "Nice to meet you, Tom."
        ],
        "voiceTurns": [
          {
            "text": "Good morning, everyone. I’m Anna, your teacher.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Open your books at page six, please.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Sorry, can you repeat that, please?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Page six.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Six, not seven?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Yes, that’s right.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "OK. Thank you.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "What’s your name?",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "I’m Tom.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Nice to meet you, Tom.",
            "role": "female",
            "speaker": "Anna"
          }
        ],
        "audioGroup": "a1-intro-listening-part-3",
        "transcriptAfterAnswer": false,
        "options": [
          "Anna",
          "Nasiba",
          "Eva",
          "Hana"
        ],
        "answer": "Anna",
        "explanation": "Listen for the teacher’s introduction."
      },
      {
        "type": "listening",
        "question": "Why does the student say “Can you repeat that, please?”",
        "instructions": "Part 3 of 4 · In the classroom — Replay the same conversation and listen for the detail.",
        "dialogue": [
          "Good morning, everyone. I’m Anna, your teacher.",
          "Open your books at page six, please.",
          "Sorry, can you repeat that, please?",
          "Page six.",
          "Six, not seven?",
          "Yes, that’s right.",
          "OK. Thank you.",
          "What’s your name?",
          "I’m Tom.",
          "Nice to meet you, Tom."
        ],
        "voiceTurns": [
          {
            "text": "Good morning, everyone. I’m Anna, your teacher.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Open your books at page six, please.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Sorry, can you repeat that, please?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Page six.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Six, not seven?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Yes, that’s right.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "OK. Thank you.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "What’s your name?",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "I’m Tom.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Nice to meet you, Tom.",
            "role": "female",
            "speaker": "Anna"
          }
        ],
        "audioGroup": "a1-intro-listening-part-3",
        "transcriptAfterAnswer": false,
        "options": [
          "He wants to hear the instruction again.",
          "He wants to leave.",
          "He wants to say his country.",
          "He wants to spell his name."
        ],
        "answer": "He wants to hear the instruction again.",
        "explanation": "This phrase helps when you need to hear something again."
      },
      {
        "type": "listening",
        "question": "Which page should the students open?",
        "instructions": "Part 3 of 4 · In the classroom — Replay the same conversation and listen for the detail.",
        "dialogue": [
          "Good morning, everyone. I’m Anna, your teacher.",
          "Open your books at page six, please.",
          "Sorry, can you repeat that, please?",
          "Page six.",
          "Six, not seven?",
          "Yes, that’s right.",
          "OK. Thank you.",
          "What’s your name?",
          "I’m Tom.",
          "Nice to meet you, Tom."
        ],
        "voiceTurns": [
          {
            "text": "Good morning, everyone. I’m Anna, your teacher.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Open your books at page six, please.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Sorry, can you repeat that, please?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Page six.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Six, not seven?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Yes, that’s right.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "OK. Thank you.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "What’s your name?",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "I’m Tom.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Nice to meet you, Tom.",
            "role": "female",
            "speaker": "Anna"
          }
        ],
        "audioGroup": "a1-intro-listening-part-3",
        "transcriptAfterAnswer": false,
        "inputMode": "text",
        "answer": [
          "6",
          "six"
        ],
        "explanation": "The teacher corrects the student’s guess."
      },
      {
        "type": "listening",
        "question": "What is the student’s name?",
        "instructions": "Part 3 of 4 · In the classroom — Listen again for the last detail. Then retell the key facts aloud.",
        "dialogue": [
          "Good morning, everyone. I’m Anna, your teacher.",
          "Open your books at page six, please.",
          "Sorry, can you repeat that, please?",
          "Page six.",
          "Six, not seven?",
          "Yes, that’s right.",
          "OK. Thank you.",
          "What’s your name?",
          "I’m Tom.",
          "Nice to meet you, Tom."
        ],
        "voiceTurns": [
          {
            "text": "Good morning, everyone. I’m Anna, your teacher.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Open your books at page six, please.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Sorry, can you repeat that, please?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Page six.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "Six, not seven?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Yes, that’s right.",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "OK. Thank you.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "What’s your name?",
            "role": "female",
            "speaker": "Anna"
          },
          {
            "text": "I’m Tom.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Nice to meet you, Tom.",
            "role": "female",
            "speaker": "Anna"
          }
        ],
        "audioGroup": "a1-intro-listening-part-3",
        "transcriptAfterAnswer": true,
        "options": [
          "Adam",
          "Tom",
          "Pablo",
          "Diego"
        ],
        "answer": "Tom",
        "explanation": "Practice asking for clarification: “Sorry, can you repeat that, please?” Then say “OK, thank you.”"
      },
      {
        "type": "listening",
        "question": "When does this conversation happen?",
        "instructions": "Part 4 of 4 · After class — Listen once for the main idea.",
        "dialogue": [
          "Bye, Nasiba. See you on Friday?",
          "Friday? No, our next class is Wednesday.",
          "Oh, Wednesday. What time?",
          "At six.",
          "Great. See you then.",
          "Bye, Tom!"
        ],
        "voiceTurns": [
          {
            "text": "Bye, Nasiba. See you on Friday?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Friday? No, our next class is Wednesday.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Oh, Wednesday. What time?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "At six.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Great. See you then.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Bye, Tom!",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-4",
        "transcriptAfterAnswer": false,
        "options": [
          "Before the first class",
          "After class",
          "At reception",
          "During the lesson"
        ],
        "answer": "After class",
        "explanation": "The two students are saying goodbye."
      },
      {
        "type": "listening",
        "question": "Which day does Tom first suggest?",
        "instructions": "Part 4 of 4 · After class — Replay the same conversation and listen for the detail.",
        "dialogue": [
          "Bye, Nasiba. See you on Friday?",
          "Friday? No, our next class is Wednesday.",
          "Oh, Wednesday. What time?",
          "At six.",
          "Great. See you then.",
          "Bye, Tom!"
        ],
        "voiceTurns": [
          {
            "text": "Bye, Nasiba. See you on Friday?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Friday? No, our next class is Wednesday.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Oh, Wednesday. What time?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "At six.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Great. See you then.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Bye, Tom!",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-4",
        "transcriptAfterAnswer": false,
        "options": [
          "Tuesday",
          "Wednesday",
          "Friday",
          "Sunday"
        ],
        "answer": "Friday",
        "explanation": "Listen to the day Tom mentions first."
      },
      {
        "type": "listening",
        "question": "Which day is the next class?",
        "instructions": "Part 4 of 4 · After class — Replay the same conversation and listen for the detail.",
        "dialogue": [
          "Bye, Nasiba. See you on Friday?",
          "Friday? No, our next class is Wednesday.",
          "Oh, Wednesday. What time?",
          "At six.",
          "Great. See you then.",
          "Bye, Tom!"
        ],
        "voiceTurns": [
          {
            "text": "Bye, Nasiba. See you on Friday?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Friday? No, our next class is Wednesday.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Oh, Wednesday. What time?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "At six.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Great. See you then.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Bye, Tom!",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-4",
        "transcriptAfterAnswer": false,
        "inputMode": "text",
        "answer": "Wednesday",
        "explanation": "Listen for Nasiba’s correction."
      },
      {
        "type": "listening",
        "question": "What time is the next class?",
        "instructions": "Part 4 of 4 · After class — Replay the same conversation and listen for the detail.",
        "dialogue": [
          "Bye, Nasiba. See you on Friday?",
          "Friday? No, our next class is Wednesday.",
          "Oh, Wednesday. What time?",
          "At six.",
          "Great. See you then.",
          "Bye, Tom!"
        ],
        "voiceTurns": [
          {
            "text": "Bye, Nasiba. See you on Friday?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Friday? No, our next class is Wednesday.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Oh, Wednesday. What time?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "At six.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Great. See you then.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Bye, Tom!",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-4",
        "transcriptAfterAnswer": false,
        "inputMode": "text",
        "answer": [
          "6",
          "six",
          "6:00",
          "at six"
        ],
        "explanation": "Use “at” with a time."
      },
      {
        "type": "listening",
        "question": "Which phrase means “Goodbye until the next class”?",
        "instructions": "Part 4 of 4 · After class — Listen again for the last detail. Then retell the key facts aloud.",
        "dialogue": [
          "Bye, Nasiba. See you on Friday?",
          "Friday? No, our next class is Wednesday.",
          "Oh, Wednesday. What time?",
          "At six.",
          "Great. See you then.",
          "Bye, Tom!"
        ],
        "voiceTurns": [
          {
            "text": "Bye, Nasiba. See you on Friday?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Friday? No, our next class is Wednesday.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Oh, Wednesday. What time?",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "At six.",
            "role": "female",
            "speaker": "Nasiba"
          },
          {
            "text": "Great. See you then.",
            "role": "male",
            "speaker": "Tom"
          },
          {
            "text": "Bye, Tom!",
            "role": "female",
            "speaker": "Nasiba"
          }
        ],
        "audioGroup": "a1-intro-listening-part-4",
        "transcriptAfterAnswer": true,
        "options": [
          "What’s your name?",
          "Can you repeat that?",
          "See you then.",
          "I’m from Germany."
        ],
        "answer": "See you then.",
        "explanation": "Retell when the next class is. Then arrange a different day and time with a partner."
      }
    ]
  },
  "a1-intro-reading": {
    "description": "Read an email, class group chat, student card and reminder. Find key information, understand corrections and retell the messages aloud.",
    "materialTitle": "Read, understand and retell",
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:28px 0 12px}.intro-scope h4{margin:0 0 8px;color:#4338ca}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f7f8ff;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-chat{margin:8px 0;border-radius:13px;background:#f2effe;padding:12px 15px;border:1px solid #e8e4fa}.intro-chat strong{display:block;color:#4338ca;font-size:13px;margin-bottom:4px}.intro-steps{display:grid;gap:8px}.intro-steps li{padding-left:3px}.intro-scene-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.intro-scene{border:1px solid #e4e1f1;border-radius:12px;padding:12px}.intro-scene strong{color:#4338ca;display:block;margin-bottom:5px}@media(max-width:600px){.intro-grid,.intro-scene-grid{grid-template-columns:1fr}}</style><div class=\"intro-scope\"><p>Read information you might see in a real English course: a welcome email, a group chat, a student card and a class reminder.</p><div class=\"intro-callout\"><strong>Three steps</strong><ol class=\"intro-steps\"><li>Read quickly. What kind of message is it? Why is it written?</li><li>Read again. Find the names, places, days and numbers.</li><li>Look away. Tell someone the important information in your own words.</li></ol></div><h3>Try it: meet your classmates</h3><div class=\"intro-chat\"><strong>Tom</strong>Hi, everyone! I’m Tom. I’m from Germany, but I’m in London now. I’m new to the class. Nice to meet you all!</div><div class=\"intro-chat\"><strong>Nasiba</strong>Hello! My name is Nasiba. I’m from Uzbekistan. My English class is on Monday. See you there!</div><p>Find the answers: Who is from Germany? Where is Tom now? When is Nasiba’s English class?</p><details><summary>Check your answers</summary><p>Tom is from Germany. He is in London now. Nasiba’s English class is on Monday.</p></details><div class=\"intro-callout\"><strong>Make it personal</strong><p>Write one or two short sentences about yourself, using real or invented details. Read them aloud once. Then put the text away and introduce yourself to a classmate.</p></div><h3>What you will read</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Email</h4><p>Read the subject, greeting and key class details.</p></article><article class=\"intro-card\"><h4>Group chat</h4><p>Notice who is speaking and who answers.</p></article><article class=\"intro-card\"><h4>Student card</h4><p>Use the labels to find information quickly.</p></article><article class=\"intro-card\"><h4>Class reminder</h4><p>Look for a changed day or time, not just the first one mentioned.</p></article></div><p>There are four short texts with five scored questions for each. The retelling and personal responses are speaking practice, not automatically scored.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>",
    "questions": [
      {
        "type": "multiple-choice",
        "question": "Why does Anna write this email?",
        "instructions": "Part 1 of 4 · A welcome email — Read quickly for the main idea.",
        "passage": "From: Anna\nSubject: Welcome to the English class\n\nHi, everyone!\nI’m Anna, your English teacher. Our first class is on Monday at six. We are in room four. Bring a pen, please.\nSee you on Monday!\nAnna",
        "passageFormat": "lines",
        "options": [
          "To welcome the class",
          "To order food",
          "To say the class is finished",
          "To ask for someone’s country"
        ],
        "answer": "To welcome the class",
        "explanation": "The subject and first sentence tell you the purpose."
      },
      {
        "type": "multiple-choice",
        "question": "Who is Anna?",
        "instructions": "Part 1 of 4 · A welcome email — Read again for specific information.",
        "passage": "From: Anna\nSubject: Welcome to the English class\n\nHi, everyone!\nI’m Anna, your English teacher. Our first class is on Monday at six. We are in room four. Bring a pen, please.\nSee you on Monday!\nAnna",
        "passageFormat": "lines",
        "options": [
          "A student",
          "An English teacher",
          "A friend from Germany",
          "A receptionist"
        ],
        "answer": "An English teacher",
        "explanation": "Find the sentence about Anna’s role."
      },
      {
        "type": "multiple-choice",
        "question": "On which day is the first class?",
        "instructions": "Part 1 of 4 · A welcome email — Read again for specific information.",
        "passage": "From: Anna\nSubject: Welcome to the English class\n\nHi, everyone!\nI’m Anna, your English teacher. Our first class is on Monday at six. We are in room four. Bring a pen, please.\nSee you on Monday!\nAnna",
        "passageFormat": "lines",
        "options": [
          "Monday",
          "Wednesday",
          "Friday",
          "Saturday"
        ],
        "answer": "Monday",
        "explanation": "Look for the day after “on”."
      },
      {
        "type": "multiple-choice",
        "question": "What time is the class?",
        "instructions": "Part 1 of 4 · A welcome email — Read again for specific information.",
        "passage": "From: Anna\nSubject: Welcome to the English class\n\nHi, everyone!\nI’m Anna, your English teacher. Our first class is on Monday at six. We are in room four. Bring a pen, please.\nSee you on Monday!\nAnna",
        "passageFormat": "lines",
        "options": [
          "Five",
          "Six",
          "Seven",
          "Nine"
        ],
        "answer": "Six",
        "explanation": "Look for the time after “at”."
      },
      {
        "type": "multiple-choice",
        "question": "Which room should the students go to?",
        "instructions": "Part 1 of 4 · A welcome email — Read the final details, then retell the message aloud.",
        "passage": "From: Anna\nSubject: Welcome to the English class\n\nHi, everyone!\nI’m Anna, your English teacher. Our first class is on Monday at six. We are in room four. Bring a pen, please.\nSee you on Monday!\nAnna",
        "passageFormat": "lines",
        "options": [
          "Room 2",
          "Room 4",
          "Room 6",
          "Room 7"
        ],
        "answer": "Room 4",
        "explanation": "Tell a friend the day, time and room number in one or two short sentences."
      },
      {
        "type": "multiple-choice",
        "question": "What are the students doing in this group chat?",
        "instructions": "Part 2 of 4 · A class group chat — Read quickly for the main idea.",
        "passage": "English class — Group chat\n\nTom: Hi, everyone! I’m Tom. I’m from Germany, but I’m in London now. This is my first English class.\nNasiba: Hello, Tom! I’m Nasiba, from Uzbekistan. It’s my first class, too.\nTom: Nice to meet you, Nasiba. See you in class!\nNasiba: You too!",
        "passageFormat": "lines",
        "options": [
          "Introducing themselves",
          "Changing the class time",
          "Asking for directions",
          "Saying the course is finished"
        ],
        "answer": "Introducing themselves",
        "explanation": "Read the first messages for the topic."
      },
      {
        "type": "multiple-choice",
        "question": "Who is from Germany?",
        "instructions": "Part 2 of 4 · A class group chat — Read again for specific information.",
        "passage": "English class — Group chat\n\nTom: Hi, everyone! I’m Tom. I’m from Germany, but I’m in London now. This is my first English class.\nNasiba: Hello, Tom! I’m Nasiba, from Uzbekistan. It’s my first class, too.\nTom: Nice to meet you, Nasiba. See you in class!\nNasiba: You too!",
        "passageFormat": "lines",
        "options": [
          "Tom",
          "Nasiba",
          "Anna",
          "Diego"
        ],
        "answer": "Tom",
        "explanation": "Find the name next to the first introduction."
      },
      {
        "type": "multiple-choice",
        "question": "Where is Tom now?",
        "instructions": "Part 2 of 4 · A class group chat — Read again for specific information.",
        "passage": "English class — Group chat\n\nTom: Hi, everyone! I’m Tom. I’m from Germany, but I’m in London now. This is my first English class.\nNasiba: Hello, Tom! I’m Nasiba, from Uzbekistan. It’s my first class, too.\nTom: Nice to meet you, Nasiba. See you in class!\nNasiba: You too!",
        "passageFormat": "lines",
        "options": [
          "London",
          "Germany",
          "Spain",
          "Uzbekistan"
        ],
        "answer": "London",
        "explanation": "The word “but” contrasts where he is from and where he is now."
      },
      {
        "type": "multiple-choice",
        "question": "Who is from Uzbekistan?",
        "instructions": "Part 2 of 4 · A class group chat — Read again for specific information.",
        "passage": "English class — Group chat\n\nTom: Hi, everyone! I’m Tom. I’m from Germany, but I’m in London now. This is my first English class.\nNasiba: Hello, Tom! I’m Nasiba, from Uzbekistan. It’s my first class, too.\nTom: Nice to meet you, Nasiba. See you in class!\nNasiba: You too!",
        "passageFormat": "lines",
        "options": [
          "Tom",
          "Nasiba",
          "Anna",
          "Diego"
        ],
        "answer": "Nasiba",
        "explanation": "Read Nasiba’s first message."
      },
      {
        "type": "multiple-choice",
        "question": "Is this the first class for both Tom and Nasiba?",
        "instructions": "Part 2 of 4 · A class group chat — Read the final details, then retell the message aloud.",
        "passage": "English class — Group chat\n\nTom: Hi, everyone! I’m Tom. I’m from Germany, but I’m in London now. This is my first English class.\nNasiba: Hello, Tom! I’m Nasiba, from Uzbekistan. It’s my first class, too.\nTom: Nice to meet you, Nasiba. See you in class!\nNasiba: You too!",
        "passageFormat": "lines",
        "options": [
          "Yes, it is.",
          "No, only Tom is new.",
          "No, only Nasiba is new.",
          "The chat does not say."
        ],
        "answer": "Yes, it is.",
        "explanation": "Tell someone two things about Tom and two things about Nasiba. Then say your own introduction."
      },
      {
        "type": "multiple-choice",
        "question": "What kind of information can you find on the student card?",
        "instructions": "Part 3 of 4 · A student card and a message — Read quickly for the main idea.",
        "passage": "FLUENTSTEPS STUDENT CARD\nName: Diego\nCountry: Spain\nClass: A1\nDay: Wednesday\nRoom: 7\n\nMessage from Anna: Hi, Diego! Your class is in room seven on Wednesday. See you at six!",
        "passageFormat": "lines",
        "options": [
          "Class and student details",
          "A restaurant menu",
          "A shopping list",
          "A holiday story"
        ],
        "answer": "Class and student details",
        "explanation": "Use the labels on the card."
      },
      {
        "type": "multiple-choice",
        "question": "What is the student’s name?",
        "instructions": "Part 3 of 4 · A student card and a message — Read again for specific information.",
        "passage": "FLUENTSTEPS STUDENT CARD\nName: Diego\nCountry: Spain\nClass: A1\nDay: Wednesday\nRoom: 7\n\nMessage from Anna: Hi, Diego! Your class is in room seven on Wednesday. See you at six!",
        "passageFormat": "lines",
        "options": [
          "Tom",
          "Diego",
          "Adam",
          "Pablo"
        ],
        "answer": "Diego",
        "explanation": "Find Name on the card."
      },
      {
        "type": "multiple-choice",
        "question": "Which country is Diego from?",
        "instructions": "Part 3 of 4 · A student card and a message — Read again for specific information.",
        "passage": "FLUENTSTEPS STUDENT CARD\nName: Diego\nCountry: Spain\nClass: A1\nDay: Wednesday\nRoom: 7\n\nMessage from Anna: Hi, Diego! Your class is in room seven on Wednesday. See you at six!",
        "passageFormat": "lines",
        "options": [
          "Spain",
          "Germany",
          "Poland",
          "Japan"
        ],
        "answer": "Spain",
        "explanation": "Find Country."
      },
      {
        "type": "text-input",
        "question": "On which day is his class?",
        "instructions": "Part 3 of 4 · A student card and a message — Read again for specific information.",
        "passage": "FLUENTSTEPS STUDENT CARD\nName: Diego\nCountry: Spain\nClass: A1\nDay: Wednesday\nRoom: 7\n\nMessage from Anna: Hi, Diego! Your class is in room seven on Wednesday. See you at six!",
        "passageFormat": "lines",
        "answer": "Wednesday",
        "explanation": "Use the Day field or Anna’s message."
      },
      {
        "type": "text-input",
        "question": "Which room is correct?",
        "instructions": "Part 3 of 4 · A student card and a message — Read the final details, then retell the message aloud.",
        "passage": "FLUENTSTEPS STUDENT CARD\nName: Diego\nCountry: Spain\nClass: A1\nDay: Wednesday\nRoom: 7\n\nMessage from Anna: Hi, Diego! Your class is in room seven on Wednesday. See you at six!",
        "passageFormat": "lines",
        "answer": [
          "7",
          "seven",
          "room 7",
          "room seven"
        ],
        "explanation": "Say the student’s name, country, class day and room number aloud."
      },
      {
        "type": "multiple-choice",
        "question": "What is Tom checking in this conversation?",
        "instructions": "Part 4 of 4 · A message after class — Read quickly for the main idea.",
        "passage": "Tom: Hi, Nasiba. Is our next class on Friday?\nNasiba: Hi! No, it’s on Wednesday, at six.\nTom: Thanks! Is it in room four?\nNasiba: Yes, room four. See you then!\nTom: Great. Bye!",
        "passageFormat": "lines",
        "options": [
          "The next English class",
          "Nasiba’s name",
          "His country",
          "The teacher’s name"
        ],
        "answer": "The next English class",
        "explanation": "Read the first message for the purpose."
      },
      {
        "type": "multiple-choice",
        "question": "Which day does Tom first ask about?",
        "instructions": "Part 4 of 4 · A message after class — Read again for specific information.",
        "passage": "Tom: Hi, Nasiba. Is our next class on Friday?\nNasiba: Hi! No, it’s on Wednesday, at six.\nTom: Thanks! Is it in room four?\nNasiba: Yes, room four. See you then!\nTom: Great. Bye!",
        "passageFormat": "lines",
        "options": [
          "Monday",
          "Wednesday",
          "Friday",
          "Saturday"
        ],
        "answer": "Friday",
        "explanation": "This is his question, not the correct class day."
      },
      {
        "type": "text-input",
        "question": "Which day is actually correct?",
        "instructions": "Part 4 of 4 · A message after class — Read again for specific information.",
        "passage": "Tom: Hi, Nasiba. Is our next class on Friday?\nNasiba: Hi! No, it’s on Wednesday, at six.\nTom: Thanks! Is it in room four?\nNasiba: Yes, room four. See you then!\nTom: Great. Bye!",
        "passageFormat": "lines",
        "answer": "Wednesday",
        "explanation": "Nasiba corrects the day."
      },
      {
        "type": "text-input",
        "question": "What time is the next class?",
        "instructions": "Part 4 of 4 · A message after class — Read again for specific information.",
        "passage": "Tom: Hi, Nasiba. Is our next class on Friday?\nNasiba: Hi! No, it’s on Wednesday, at six.\nTom: Thanks! Is it in room four?\nNasiba: Yes, room four. See you then!\nTom: Great. Bye!",
        "passageFormat": "lines",
        "answer": [
          "six",
          "6",
          "6:00",
          "at six"
        ],
        "explanation": "Read Nasiba’s first reply."
      },
      {
        "type": "multiple-choice",
        "question": "What does Nasiba say to finish her message?",
        "instructions": "Part 4 of 4 · A message after class — Read the final details, then retell the message aloud.",
        "passage": "Tom: Hi, Nasiba. Is our next class on Friday?\nNasiba: Hi! No, it’s on Wednesday, at six.\nTom: Thanks! Is it in room four?\nNasiba: Yes, room four. See you then!\nTom: Great. Bye!",
        "passageFormat": "lines",
        "options": [
          "See you then!",
          "What is your name?",
          "Good morning!",
          "Can you repeat that?"
        ],
        "answer": "See you then!",
        "explanation": "Retell the correct day, time and room. Send or say a short reminder to a classmate."
      }
    ]
  },
  "a1-intro-speaking": {
    "description": "Practise realistic first-day conversations: give your name, meet a classmate, ask for clarification and arrange the next class.",
    "materialTitle": "Speak in real situations",
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:28px 0 12px}.intro-scope h4{margin:0 0 8px;color:#4338ca}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f7f8ff;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-chat{margin:8px 0;border-radius:13px;background:#f2effe;padding:12px 15px;border:1px solid #e8e4fa}.intro-chat strong{display:block;color:#4338ca;font-size:13px;margin-bottom:4px}.intro-steps{display:grid;gap:8px}.intro-steps li{padding-left:3px}.intro-scene-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.intro-scene{border:1px solid #e4e1f1;border-radius:12px;padding:12px}.intro-scene strong{color:#4338ca;display:block;margin-bottom:5px}@media(max-width:600px){.intro-grid,.intro-scene-grid{grid-template-columns:1fr}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Practise four conversations you can have on the first day of an English course. The aim is to communicate, not to repeat a script perfectly.</p><h3>Your four situations</h3><div class=\"intro-scene-grid\"><div class=\"intro-scene\"><strong>At reception</strong>Give your name and spell it.</div><div class=\"intro-scene\"><strong>Meeting a classmate</strong>Say hello and exchange names and countries.</div><div class=\"intro-scene\"><strong>In the classroom</strong>Ask for a repeat when you do not understand.</div><div class=\"intro-scene\"><strong>After class</strong>Check the next class and say goodbye.</div></div><h3>Listen and practise: first meeting</h3><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Hi! Are you in this class?&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;Yes, I am.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Great! I’m Tom.&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;Hi, Tom. I’m Nasiba.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Nice to meet you.&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;You too.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Where are you from?&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;Uzbekistan. And you?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Germany.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Play the whole conversation</button><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Tom:</strong> Hi! Are you in this class?</div><div class=\"intro-turn\"><strong>Nasiba:</strong> Yes, I am.</div><div class=\"intro-turn\"><strong>Tom:</strong> Great! I’m Tom.</div><div class=\"intro-turn\"><strong>Nasiba:</strong> Hi, Tom. I’m Nasiba.</div><div class=\"intro-turn\"><strong>Tom:</strong> Nice to meet you.</div><div class=\"intro-turn\"><strong>Nasiba:</strong> You too.</div><div class=\"intro-turn\"><strong>Tom:</strong> Where are you from?</div><div class=\"intro-turn\"><strong>Nasiba:</strong> Uzbekistan. And you?</div><div class=\"intro-turn\"><strong>Tom:</strong> Germany.</div></div><div class=\"intro-callout\"><strong>Change the conversation</strong><p>Choose a different name and country. Say the exchange again, using “And you?” to ask a question back. You can play both roles or speak with a partner.</p></div><h3>Useful phrases</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Starting a conversation</h4><p>Hi! / Hello!</p><p>Are you in this class?</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Hi! Are you in this class?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Hear the phrase</button></article><article class=\"intro-card\"><h4>Meeting somebody new</h4><p>Nice to meet you. — You too.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Nice to meet you.&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;You too.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Hear the exchange</button></article><article class=\"intro-card\"><h4>Keeping a conversation going</h4><p>Where are you from? — Uzbekistan. And you?</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Where are you from?&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;Uzbekistan. And you?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Hear the exchange</button></article><article class=\"intro-card\"><h4>Checking understanding</h4><p>Sorry, can you repeat that, please?</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Sorry, can you repeat that, please?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Hear the phrase</button></article></div><h3>At reception</h3><p>Listen to Adam spelling his name. Practise spelling your own or an invented name.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Hana (reception)&quot;,&quot;text&quot;:&quot;Good morning. What’s your name?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Adam&quot;,&quot;text&quot;:&quot;I’m Adam.&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Hana (reception)&quot;,&quot;text&quot;:&quot;Sorry, how do you spell it?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Adam&quot;,&quot;text&quot;:&quot;B. E. N.&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Hana (reception)&quot;,&quot;text&quot;:&quot;Thanks, Adam. Are you here for the English class?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Adam&quot;,&quot;text&quot;:&quot;Yes, I am.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen to conversation</button><details><summary>Show conversation</summary><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Hana (reception):</strong> Good morning. What’s your name?</div><div class=\"intro-turn\"><strong>Adam:</strong> I’m Adam.</div><div class=\"intro-turn\"><strong>Hana (reception):</strong> Sorry, how do you spell it?</div><div class=\"intro-turn\"><strong>Adam:</strong> B. E. N.</div><div class=\"intro-turn\"><strong>Hana (reception):</strong> Thanks, Adam. Are you here for the English class?</div><div class=\"intro-turn\"><strong>Adam:</strong> Yes, I am.</div></div></details><h3>In class</h3><p>Listen for the page number. Practise a polite question when you miss the information.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Anna&quot;,&quot;text&quot;:&quot;Good morning, everyone. I’m your teacher, Anna.&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Anna&quot;,&quot;text&quot;:&quot;Open your books at page six, please.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Sorry, can you repeat that, please?&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Anna&quot;,&quot;text&quot;:&quot;Page six.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;OK, thank you.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen to conversation</button><details><summary>Show conversation</summary><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Anna:</strong> Good morning, everyone. I’m your teacher, Anna.</div><div class=\"intro-turn\"><strong>Anna:</strong> Open your books at page six, please.</div><div class=\"intro-turn\"><strong>Tom:</strong> Sorry, can you repeat that, please?</div><div class=\"intro-turn\"><strong>Anna:</strong> Page six.</div><div class=\"intro-turn\"><strong>Tom:</strong> OK, thank you.</div></div></details><h3>After class</h3><p>Confirm the next class and close the conversation naturally.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;Bye, Tom. See you on Wednesday.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Wednesday. At six?&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;Yes, that’s right.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Great. See you then!&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen to conversation</button><details><summary>Show conversation</summary><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Nasiba:</strong> Bye, Tom. See you on Wednesday.</div><div class=\"intro-turn\"><strong>Tom:</strong> Wednesday. At six?</div><div class=\"intro-turn\"><strong>Nasiba:</strong> Yes, that’s right.</div><div class=\"intro-turn\"><strong>Tom:</strong> Great. See you then!</div></div></details><div class=\"intro-callout\"><strong>Your speaking goal</strong><p>Listen to the other person. Reply in your own words. Record yourself if you want to, compare with the model, and try again. All 20 speaking tasks record completion, not an automatic pronunciation score.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>",
    "questions": [
      {
        "type": "speaking",
        "question": "You arrive at reception. Greet the receptionist.",
        "modelAnswer": "Good morning!",
        "instructions": "Part 1 of 4 — Listen and reply naturally as yourself.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "male",
            "speaker": "Alex (reception)",
            "text": "Good morning!"
          }
        ],
        "dialogue": [
          "Good morning!"
        ]
      },
      {
        "type": "speaking",
        "question": "Give your name.",
        "modelAnswer": "I’m Nasiba.",
        "instructions": "Part 1 of 4 — Listen to the receptionist, then answer with your own or an invented name.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "male",
            "speaker": "Alex (reception)",
            "text": "What’s your name?"
          }
        ],
        "dialogue": [
          "What’s your name?"
        ]
      },
      {
        "type": "speaking",
        "question": "Spell your name.",
        "modelAnswer": "N-A-S-I-B-A.",
        "instructions": "Part 1 of 4 — Listen, then spell your own or invented name clearly.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "male",
            "speaker": "Alex (reception)",
            "text": "Sorry, how do you spell it?"
          }
        ],
        "dialogue": [
          "Sorry, how do you spell it?"
        ]
      },
      {
        "type": "speaking",
        "question": "Say where you are from.",
        "modelAnswer": "I’m from Uzbekistan.",
        "instructions": "Part 1 of 4 — Answer the receptionist with a country. You can use invented details.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "male",
            "speaker": "Alex (reception)",
            "text": "Where are you from?"
          }
        ],
        "dialogue": [
          "Where are you from?"
        ]
      },
      {
        "type": "speaking",
        "question": "Complete the registration conversation.",
        "modelAnswer": "Good morning! I’m Nasiba. N-A-S-I-B-A. I’m from Uzbekistan. Thank you!",
        "instructions": "Part 1 of 4 — Use the questions from this scene and play the student’s part. Speak for about 20–30 seconds, with pauses.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "passage": "Reception desk\nGreet → name → spelling → country → thank you",
        "passageFormat": "lines"
      },
      {
        "type": "speaking",
        "question": "A classmate asks if you are in the English class. Reply and introduce yourself.",
        "modelAnswer": "Yes, I am. I’m Nasiba.",
        "instructions": "Part 2 of 4 — Listen, then reply naturally.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "male",
            "speaker": "Tom",
            "text": "Hi! Are you in this class?"
          }
        ],
        "dialogue": [
          "Hi! Are you in this class?"
        ]
      },
      {
        "type": "speaking",
        "question": "Your classmate introduces himself. Reply and greet him.",
        "modelAnswer": "Hi, Tom. I’m Nasiba. Nice to meet you.",
        "instructions": "Part 2 of 4 — Answer as yourself or as Nasiba.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "male",
            "speaker": "Tom",
            "text": "Great! I’m Tom."
          }
        ],
        "dialogue": [
          "Great! I’m Tom."
        ]
      },
      {
        "type": "speaking",
        "question": "Reply to “Nice to meet you.”",
        "modelAnswer": "You too.",
        "instructions": "Part 2 of 4 — Give a short natural reply.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "male",
            "speaker": "Tom",
            "text": "Nice to meet you."
          }
        ],
        "dialogue": [
          "Nice to meet you."
        ]
      },
      {
        "type": "speaking",
        "question": "Tell your country and ask the same question back.",
        "modelAnswer": "Uzbekistan. And you?",
        "instructions": "Part 2 of 4 — Answer, then use “And you?” to keep the conversation going.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "male",
            "speaker": "Tom",
            "text": "Where are you from?"
          }
        ],
        "dialogue": [
          "Where are you from?"
        ]
      },
      {
        "type": "speaking",
        "question": "Have a first-meeting conversation.",
        "modelAnswer": "Hi! Are you in this class? Yes, I am. I’m Tom. Nice to meet you. Where are you from? Germany. And you?",
        "instructions": "Part 2 of 4 — Play both roles, or work with a partner. Use new names and countries; do not memorise the example.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "passage": "First meeting\nSay hello → exchange names → ask countries → nice to meet you",
        "passageFormat": "lines"
      },
      {
        "type": "speaking",
        "question": "Greet Anna, your teacher.",
        "modelAnswer": "Good morning!",
        "instructions": "Part 3 of 4 — Listen and answer politely.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "female",
            "speaker": "Anna",
            "text": "Good morning, everyone. I’m Anna, your teacher."
          }
        ],
        "dialogue": [
          "Good morning, everyone. I’m Anna, your teacher."
        ]
      },
      {
        "type": "speaking",
        "question": "You did not hear the instruction. Ask for a repeat.",
        "modelAnswer": "Sorry, can you repeat that, please?",
        "instructions": "Part 3 of 4 — Listen, imagine you did not hear the page number, and ask again.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "female",
            "speaker": "Anna",
            "text": "Open your books at page six, please."
          }
        ],
        "dialogue": [
          "Open your books at page six, please."
        ]
      },
      {
        "type": "speaking",
        "question": "Confirm what you heard.",
        "modelAnswer": "Page six?",
        "instructions": "Part 3 of 4 — Say the page number as a short checking question.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "female",
            "speaker": "Anna",
            "text": "Page six."
          }
        ],
        "dialogue": [
          "Page six."
        ]
      },
      {
        "type": "speaking",
        "question": "You understand now. Respond politely.",
        "modelAnswer": "OK. Thank you.",
        "instructions": "Part 3 of 4 — Listen, then reply.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "female",
            "speaker": "Anna",
            "text": "Yes, that’s right."
          }
        ],
        "dialogue": [
          "Yes, that’s right."
        ]
      },
      {
        "type": "speaking",
        "question": "Read the new student’s card. Introduce the person to the teacher.",
        "modelAnswer": "This is Diego. He’s from Spain. He’s in the A1 class.",
        "instructions": "Part 3 of 4 — Read the card silently, look away and say two or three facts.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "passage": "Student card\nName: Diego\nCountry: Spain\nClass: A1",
        "passageFormat": "lines"
      },
      {
        "type": "speaking",
        "question": "Ask when the next class is.",
        "modelAnswer": "When is our next class?",
        "instructions": "Part 4 of 4 — Imagine class has finished and you want to check the day.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "male",
            "speaker": "Tom",
            "text": "Our class is finished."
          }
        ],
        "dialogue": [
          "Our class is finished."
        ]
      },
      {
        "type": "speaking",
        "question": "Your classmate says the next class is on the wrong day. Correct it politely.",
        "modelAnswer": "No, it’s on Wednesday.",
        "instructions": "Part 4 of 4 — The next class is Wednesday, not Friday. Listen and gently correct Tom.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "male",
            "speaker": "Tom",
            "text": "See you on Friday?"
          }
        ],
        "dialogue": [
          "See you on Friday?"
        ]
      },
      {
        "type": "speaking",
        "question": "Ask about the time.",
        "modelAnswer": "What time?",
        "instructions": "Part 4 of 4 — Listen and ask a short question about the time.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "female",
            "speaker": "Nasiba",
            "text": "Our next class is on Wednesday."
          }
        ],
        "dialogue": [
          "Our next class is on Wednesday."
        ]
      },
      {
        "type": "speaking",
        "question": "Say goodbye after checking when you will meet again.",
        "modelAnswer": "Great. See you then!",
        "instructions": "Part 4 of 4 — Listen to Nasiba, then close the conversation naturally.",
        "explanation": "Compare with the model, then try the exchange again without reading.",
        "voiceTurns": [
          {
            "role": "female",
            "speaker": "Nasiba",
            "text": "At six."
          }
        ],
        "dialogue": [
          "At six."
        ]
      },
      {
        "type": "speaking",
        "question": "Introduce yourself and arrange to meet a classmate.",
        "modelAnswer": "Hi! I’m Tom. I’m from Germany. Nice to meet you. Is our next class on Wednesday? At six? Great. See you then!",
        "instructions": "Part 4 of 4 — Talk with a partner or play both roles. Use real or invented details, ask a question and finish politely. Aim for 30 seconds; pause when you need to.",
        "explanation": "Self-check: Did you introduce yourself clearly? Ask and answer a question? End the conversation politely? Try again with fewer notes.",
        "passage": "Say hello → introduce yourself → ask one question → confirm a day/time → say goodbye",
        "passageFormat": "lines"
      }
    ]
  }
};
for(const [id,patch] of Object.entries(revision)){const lesson=window.FluentStepsLessons?.[id];if(lesson)Object.assign(lesson,patch);}
})();

/* Phase 20.2.3 — original conversation illustrations; no change to scoring/audio. */
(function(){
"use strict";
const lesson=window.FluentStepsLessons?.["a1-intro-listening"];
if(!lesson)return;
lesson.material="<style>.intro-scope{color:#172033}.intro-scope h3{margin:28px 0 12px}.intro-scope h4{margin:0 0 8px;color:#4338ca}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f7f8ff;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-chat{margin:8px 0;border-radius:13px;background:#f2effe;padding:12px 15px;border:1px solid #e8e4fa}.intro-chat strong{display:block;color:#4338ca;font-size:13px;margin-bottom:4px}.intro-steps{display:grid;gap:8px}.intro-steps li{padding-left:3px}.intro-scene-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.intro-scene{border:1px solid #e4e1f1;border-radius:12px;padding:12px}.intro-scene strong{color:#4338ca;display:block;margin-bottom:5px}@media(max-width:600px){.intro-grid,.intro-scene-grid{grid-template-columns:1fr}}.intro-scope .intro-scene-grid{gap:16px;margin:12px 0 20px}.intro-scope .intro-scene{padding:10px;background:#fff}.intro-scene-art{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:9px;margin:0 0 11px;background:#f3effc}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Follow a first day at English class, from registration to saying goodbye. Listen for useful information, not every word.</p><h3>The four situations</h3><div class=\"intro-scene-grid\"><div class=\"intro-scene\"><img class=\"intro-scene-art\" src=\"assets/a1-intro-listening-reception.webp\" alt=\"A learner speaks with a member of staff at a reception desk.\" width=\"768\" height=\"512\" loading=\"lazy\" decoding=\"async\"><strong>At reception</strong>Give your name and spell it.</div><div class=\"intro-scene\"><img class=\"intro-scene-art\" src=\"assets/a1-intro-listening-meeting.webp\" alt=\"Two learners talk in the corridor outside a classroom.\" width=\"768\" height=\"512\" loading=\"lazy\" decoding=\"async\"><strong>Meeting a classmate</strong>Say hello and exchange names and countries.</div><div class=\"intro-scene\"><img class=\"intro-scene-art\" src=\"assets/a1-intro-listening-classroom.webp\" alt=\"A learner raises a hand while speaking with a teacher.\" width=\"768\" height=\"512\" loading=\"lazy\" decoding=\"async\"><strong>In the classroom</strong>Ask for a repeat when you do not understand.</div><div class=\"intro-scene\"><img class=\"intro-scene-art\" src=\"assets/a1-intro-listening-goodbye.webp\" alt=\"Two learners talk outside the school entrance.\" width=\"768\" height=\"512\" loading=\"lazy\" decoding=\"async\"><strong>After class</strong>Check the next class and say goodbye.</div></div><div class=\"intro-callout\"><strong>How to listen</strong><ol class=\"intro-steps\"><li>Listen once. What is happening?</li><li>Listen again. Find the name, country, day, number or other detail.</li><li>Answer the questions. Use slow replay if needed.</li><li>After each group, read the transcript and retell what happened.</li></ol></div><h3>Try a short conversation</h3><p>Listen first. Are the speakers meeting for the first time, or saying goodbye?</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Adam&quot;,&quot;text&quot;:&quot;Hello. Are you in this class?&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Hana&quot;,&quot;text&quot;:&quot;Yes, I am. I’m Hana.&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Adam&quot;,&quot;text&quot;:&quot;I’m Adam. Nice to meet you.&quot;},{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Hana&quot;,&quot;text&quot;:&quot;You too.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Play warm-up</button><details><summary>Check the meaning and transcript</summary><p>They are meeting for the first time.</p><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Adam:</strong> Hello. Are you in this class?</div><div class=\"intro-turn\"><strong>Hana:</strong> Yes, I am. I’m Hana.</div><div class=\"intro-turn\"><strong>Adam:</strong> I’m Adam. Nice to meet you.</div><div class=\"intro-turn\"><strong>Hana:</strong> You too.</div></div><p>Say both names aloud. Then play the roles using your own names.</p></details><h3>Useful classroom expressions</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Are you here for the English class?</h4><p>A welcome question at reception.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Alex (reception)&quot;,&quot;text&quot;:&quot;Are you here for the English class?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>How do you spell it?</h4><p>Use this when you need the letters in a name.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Anna&quot;,&quot;text&quot;:&quot;How do you spell it?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>Can you repeat that, please?</h4><p>Use this to ask someone to say something again.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;speaker&quot;:&quot;Tom&quot;,&quot;text&quot;:&quot;Can you repeat that, please?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>See you then.</h4><p>A natural goodbye when you know when you will meet again.</p><button type=\"button\" class=\"intro-audio\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;speaker&quot;:&quot;Nasiba&quot;,&quot;text&quot;:&quot;See you then.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article></div><div class=\"intro-callout\"><strong>Get ready</strong><p>Complete five questions for each conversation. You can listen again for each detail. The full transcript appears only after the fifth question of each group. The browser uses its available English voices; you can preview the character voices in Voice options.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>";
const scenes=[{"index":0,"image":"assets/a1-intro-listening-reception.webp","imageAlt":"A learner speaks with a member of staff at a reception desk."},{"index":5,"image":"assets/a1-intro-listening-meeting.webp","imageAlt":"Two learners talk in the corridor outside a classroom."},{"index":10,"image":"assets/a1-intro-listening-classroom.webp","imageAlt":"A learner raises a hand while speaking with a teacher."},{"index":15,"image":"assets/a1-intro-listening-goodbye.webp","imageAlt":"Two learners talk outside the school entrance."}];
for(const {index,image,imageAlt} of scenes){const q=lesson.questions[index];if(q){q.image=image;q.imageAlt=imageAlt;}}
})();

/* Phase 20.3 — original final assessment with private server answer key. */
(function(){
"use strict";
if (!window.FluentStepsLessons) return;
const id="a1-intro-assessment";
if(Object.hasOwn(window.FluentStepsLessons,id)){console.error("Refusing to overwrite assessment ID:",id);return;}
window.FluentStepsLessons[id]={
  "level": "A1",
  "unit": "UNIT 01",
  "skill": "FINAL ASSESSMENT",
  "title": "Unit Assessment — Introductions & Greetings",
  "description": "Show that you can understand and use basic English in everyday first-meeting situations.",
  "backLink": "a1-introductions.html",
  "materialTitle": "Before you begin",
  "shuffleQuestions": false,
  "assessmentMode": true,
  "assessmentVersion": "2",
  "passingPercentage": 80,
  "material": "<h3>Unit 01 assessment</h3><p>50 tasks · about 45–60 minutes. Complete all six learning modules before starting.</p><div class=\"tip-box\"><strong>Passing target: 32 out of 40 scored questions (80%).</strong><p>Complete all five speaking and five writing tasks as well. They are required practice tasks, not automatically graded for pronunciation or writing quality. Your teacher can assess spoken communication during live classroom practice.</p></div><h3>Assessment sections</h3><ol><li>Vocabulary — 10 scored questions</li><li>Grammar — 10 scored questions</li><li>Listening — 10 scored questions in two conversations</li><li>Reading — 10 scored questions in two everyday texts</li><li>Speaking — 5 guided conversation tasks</li><li>Writing — 5 independent tasks</li></ol><p>Work independently. Listen and replay if necessary. Answers and model responses are displayed after a verified submission. For speaking, say each response aloud; recording is optional. Do not refresh or leave during your assessment.</p><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details>",
  "questions": [
    {
      "type": "multiple-choice",
      "instructions": "Part 1 of 6 — Vocabulary",
      "question": "You arrive at class at nine in the morning. What do you say?",
      "options": [
        "Good morning!",
        "Good night!",
        "Goodbye!",
        "Good evening!"
      ]
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 1 of 6 — Vocabulary",
      "question": "A new classmate says “Nice to meet you.” Choose a natural reply.",
      "options": [
        "You too!",
        "Good night!",
        "Number seven.",
        "I don’t understand."
      ]
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 1 of 6 — Vocabulary",
      "question": "You want to know a classmate’s name. What do you ask?",
      "options": [
        "What’s your name?",
        "Where are you from?",
        "What day is it?",
        "Is it Monday?"
      ]
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 1 of 6 — Vocabulary",
      "question": "You heard a name but need to know the letters. What do you say?",
      "options": [
        "How do you spell it?",
        "Nice to meet you.",
        "Where are you from?",
        "See you then."
      ]
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 1 of 6 — Vocabulary",
      "question": "You did not hear the teacher clearly. Choose a polite request.",
      "options": [
        "Can you repeat that, please?",
        "I’m from Spain.",
        "I’m a student.",
        "Good night!"
      ]
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 1 of 6 — Vocabulary",
      "question": "Your friend says “Our next class is Wednesday at six.” Choose the best goodbye.",
      "options": [
        "See you then!",
        "What’s your name?",
        "Good morning!",
        "Listen, please."
      ]
    },
    {
      "type": "fill-blank",
      "instructions": "Part 1 of 6 — Vocabulary",
      "question": "Type the number word for 8."
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 1 of 6 — Vocabulary",
      "question": "Which day comes after Thursday?",
      "options": [
        "Monday",
        "Wednesday",
        "Friday",
        "Sunday"
      ]
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 1 of 6 — Vocabulary",
      "question": "You are introduced to a new classmate. What is a friendly greeting?",
      "options": [
        "Hello!",
        "Good night!",
        "Open your books!",
        "Number four."
      ]
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 1 of 6 — Vocabulary",
      "question": "Your classmate helps you find the right room. What do you say?",
      "options": [
        "Thank you!",
        "Good night!",
        "How do you spell it?",
        "I am from England."
      ]
    },
    {
      "type": "fill-blank",
      "instructions": "Part 2 of 6 — Grammar",
      "question": "I ___ from Japan."
    },
    {
      "type": "fill-blank",
      "instructions": "Part 2 of 6 — Grammar",
      "question": "Nasiba ___ a student."
    },
    {
      "type": "fill-blank",
      "instructions": "Part 2 of 6 — Grammar",
      "question": "You ___ in the English class."
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 2 of 6 — Grammar",
      "question": "Choose the correct short form: I am Tom.",
      "options": [
        "I’m Tom.",
        "I’s Tom.",
        "I’re Tom.",
        "Im is Tom."
      ]
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 2 of 6 — Grammar",
      "question": "You are not Tom. You are Adam. Choose the correct reply to “Are you Tom?”",
      "options": [
        "No, I’m not. I’m Adam.",
        "Yes, I’m.",
        "No, I isn’t.",
        "He’s Tom."
      ]
    },
    {
      "type": "fill-blank",
      "instructions": "Part 2 of 6 — Grammar",
      "question": "She ___ not from Poland."
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 2 of 6 — Grammar",
      "question": "Choose the correct question.",
      "options": [
        "Are you a student?",
        "You are student?",
        "Is you a student?",
        "Am you a student?"
      ]
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 2 of 6 — Grammar",
      "question": "Is Anna your teacher? Choose a positive short answer.",
      "options": [
        "Yes, she is.",
        "Yes, she’s.",
        "Yes, she are.",
        "No, she is."
      ]
    },
    {
      "type": "sentence-building",
      "instructions": "Part 2 of 6 — Grammar",
      "question": "Put the words in order to ask for a country.",
      "words": [
        "Where",
        "are",
        "you",
        "from?"
      ]
    },
    {
      "type": "sentence-building",
      "instructions": "Part 2 of 6 — Grammar",
      "question": "Put the words in order to ask for a name.",
      "words": [
        "What",
        "is",
        "your",
        "name?"
      ]
    },
    {
      "type": "listening",
      "instructions": "Part 3 of 6 — Listening · Listen carefully; replay if needed.",
      "question": "What is Nasiba asking about?",
      "options": [
        "Her English class",
        "Her country",
        "Her name",
        "Her teacher’s name"
      ],
      "dialogue": [
        "Excuse me. Is my English class on Wednesday?",
        "No, Nasiba. It’s on Thursday this week.",
        "All right. At six?",
        "At seven, in room two.",
        "Sorry, room two?",
        "Yes, that’s right.",
        "Great. Thank you!"
      ],
      "voiceTurns": [
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Excuse me. Is my English class on Wednesday?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "No, Nasiba. It’s on Thursday this week."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "All right. At six?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "At seven, in room two."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Sorry, room two?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "Yes, that’s right."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Great. Thank you!"
        }
      ],
      "audioGroup": "a1-intro-assessment-listening-1",
      "transcriptAfterAnswer": false,
      "image": "assets/a1-intro-listening-reception.webp",
      "imageAlt": "A student speaks with reception staff."
    },
    {
      "type": "listening",
      "instructions": "Part 3 of 6 — Listening · Listen carefully; replay if needed.",
      "question": "Which day does Nasiba suggest first?",
      "options": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Friday"
      ],
      "dialogue": [
        "Excuse me. Is my English class on Wednesday?",
        "No, Nasiba. It’s on Thursday this week.",
        "All right. At six?",
        "At seven, in room two.",
        "Sorry, room two?",
        "Yes, that’s right.",
        "Great. Thank you!"
      ],
      "voiceTurns": [
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Excuse me. Is my English class on Wednesday?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "No, Nasiba. It’s on Thursday this week."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "All right. At six?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "At seven, in room two."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Sorry, room two?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "Yes, that’s right."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Great. Thank you!"
        }
      ],
      "audioGroup": "a1-intro-assessment-listening-1",
      "transcriptAfterAnswer": false
    },
    {
      "type": "listening",
      "instructions": "Part 3 of 6 — Listening · Listen carefully; replay if needed.",
      "question": "What day is her class this week?",
      "dialogue": [
        "Excuse me. Is my English class on Wednesday?",
        "No, Nasiba. It’s on Thursday this week.",
        "All right. At six?",
        "At seven, in room two.",
        "Sorry, room two?",
        "Yes, that’s right.",
        "Great. Thank you!"
      ],
      "voiceTurns": [
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Excuse me. Is my English class on Wednesday?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "No, Nasiba. It’s on Thursday this week."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "All right. At six?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "At seven, in room two."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Sorry, room two?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "Yes, that’s right."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Great. Thank you!"
        }
      ],
      "audioGroup": "a1-intro-assessment-listening-1",
      "transcriptAfterAnswer": false,
      "inputMode": "text"
    },
    {
      "type": "listening",
      "instructions": "Part 3 of 6 — Listening · Listen carefully; replay if needed.",
      "question": "What time is the class?",
      "dialogue": [
        "Excuse me. Is my English class on Wednesday?",
        "No, Nasiba. It’s on Thursday this week.",
        "All right. At six?",
        "At seven, in room two.",
        "Sorry, room two?",
        "Yes, that’s right.",
        "Great. Thank you!"
      ],
      "voiceTurns": [
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Excuse me. Is my English class on Wednesday?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "No, Nasiba. It’s on Thursday this week."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "All right. At six?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "At seven, in room two."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Sorry, room two?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "Yes, that’s right."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Great. Thank you!"
        }
      ],
      "audioGroup": "a1-intro-assessment-listening-1",
      "transcriptAfterAnswer": false,
      "inputMode": "text"
    },
    {
      "type": "listening",
      "instructions": "Part 3 of 6 — Listening · Listen carefully; replay if needed.",
      "question": "Which room is correct?",
      "dialogue": [
        "Excuse me. Is my English class on Wednesday?",
        "No, Nasiba. It’s on Thursday this week.",
        "All right. At six?",
        "At seven, in room two.",
        "Sorry, room two?",
        "Yes, that’s right.",
        "Great. Thank you!"
      ],
      "voiceTurns": [
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Excuse me. Is my English class on Wednesday?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "No, Nasiba. It’s on Thursday this week."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "All right. At six?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "At seven, in room two."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Sorry, room two?"
        },
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "Yes, that’s right."
        },
        {
          "role": "female",
          "speaker": "Nasiba",
          "text": "Great. Thank you!"
        }
      ],
      "audioGroup": "a1-intro-assessment-listening-1",
      "transcriptAfterAnswer": true,
      "inputMode": "text"
    },
    {
      "type": "listening",
      "instructions": "Part 3 of 6 — Listening · Listen carefully; replay if needed.",
      "question": "What is happening in the conversation?",
      "options": [
        "The teacher is giving classroom instructions.",
        "The students are at reception.",
        "The students are saying goodbye.",
        "Two people are meeting at a café."
      ],
      "dialogue": [
        "Good morning, everyone. I’m Anna, your teacher.",
        "Good morning.",
        "Open your books at page nine, please.",
        "Sorry, can you repeat that? Page five?",
        "No, page nine.",
        "OK, thanks.",
        "Now work with a partner. Ask your partner’s name."
      ],
      "voiceTurns": [
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Good morning, everyone. I’m Anna, your teacher."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "Good morning."
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Open your books at page nine, please."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "Sorry, can you repeat that? Page five?"
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "No, page nine."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "OK, thanks."
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Now work with a partner. Ask your partner’s name."
        }
      ],
      "audioGroup": "a1-intro-assessment-listening-2",
      "transcriptAfterAnswer": false,
      "image": "assets/a1-intro-listening-classroom.webp",
      "imageAlt": "A learner speaks with a teacher in a classroom."
    },
    {
      "type": "listening",
      "instructions": "Part 3 of 6 — Listening · Listen carefully; replay if needed.",
      "question": "What is the teacher’s name?",
      "options": [
        "Nasiba",
        "Hana",
        "Anna",
        "Eva"
      ],
      "dialogue": [
        "Good morning, everyone. I’m Anna, your teacher.",
        "Good morning.",
        "Open your books at page nine, please.",
        "Sorry, can you repeat that? Page five?",
        "No, page nine.",
        "OK, thanks.",
        "Now work with a partner. Ask your partner’s name."
      ],
      "voiceTurns": [
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Good morning, everyone. I’m Anna, your teacher."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "Good morning."
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Open your books at page nine, please."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "Sorry, can you repeat that? Page five?"
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "No, page nine."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "OK, thanks."
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Now work with a partner. Ask your partner’s name."
        }
      ],
      "audioGroup": "a1-intro-assessment-listening-2",
      "transcriptAfterAnswer": false
    },
    {
      "type": "listening",
      "instructions": "Part 3 of 6 — Listening · Listen carefully; replay if needed.",
      "question": "Which page does Tom first think he heard?",
      "options": [
        "Five",
        "Six",
        "Seven",
        "Nine"
      ],
      "dialogue": [
        "Good morning, everyone. I’m Anna, your teacher.",
        "Good morning.",
        "Open your books at page nine, please.",
        "Sorry, can you repeat that? Page five?",
        "No, page nine.",
        "OK, thanks.",
        "Now work with a partner. Ask your partner’s name."
      ],
      "voiceTurns": [
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Good morning, everyone. I’m Anna, your teacher."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "Good morning."
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Open your books at page nine, please."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "Sorry, can you repeat that? Page five?"
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "No, page nine."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "OK, thanks."
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Now work with a partner. Ask your partner’s name."
        }
      ],
      "audioGroup": "a1-intro-assessment-listening-2",
      "transcriptAfterAnswer": false
    },
    {
      "type": "listening",
      "instructions": "Part 3 of 6 — Listening · Listen carefully; replay if needed.",
      "question": "Which page is correct?",
      "dialogue": [
        "Good morning, everyone. I’m Anna, your teacher.",
        "Good morning.",
        "Open your books at page nine, please.",
        "Sorry, can you repeat that? Page five?",
        "No, page nine.",
        "OK, thanks.",
        "Now work with a partner. Ask your partner’s name."
      ],
      "voiceTurns": [
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Good morning, everyone. I’m Anna, your teacher."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "Good morning."
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Open your books at page nine, please."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "Sorry, can you repeat that? Page five?"
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "No, page nine."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "OK, thanks."
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Now work with a partner. Ask your partner’s name."
        }
      ],
      "audioGroup": "a1-intro-assessment-listening-2",
      "transcriptAfterAnswer": false,
      "inputMode": "text"
    },
    {
      "type": "listening",
      "instructions": "Part 3 of 6 — Listening · Listen carefully; replay if needed.",
      "question": "What does Anna ask the students to do next?",
      "options": [
        "Ask their partner’s name.",
        "Say goodbye.",
        "Write their country.",
        "Go to reception."
      ],
      "dialogue": [
        "Good morning, everyone. I’m Anna, your teacher.",
        "Good morning.",
        "Open your books at page nine, please.",
        "Sorry, can you repeat that? Page five?",
        "No, page nine.",
        "OK, thanks.",
        "Now work with a partner. Ask your partner’s name."
      ],
      "voiceTurns": [
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Good morning, everyone. I’m Anna, your teacher."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "Good morning."
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Open your books at page nine, please."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "Sorry, can you repeat that? Page five?"
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "No, page nine."
        },
        {
          "role": "male",
          "speaker": "Tom",
          "text": "OK, thanks."
        },
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Now work with a partner. Ask your partner’s name."
        }
      ],
      "audioGroup": "a1-intro-assessment-listening-2",
      "transcriptAfterAnswer": true
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 4 of 6 — Reading · Read the text for meaning and details.",
      "question": "Why does Anna send the email?",
      "options": [
        "To tell students about a class change.",
        "To introduce a new student.",
        "To ask a student’s name.",
        "To say the course is finished."
      ],
      "passage": "From: Anna\nSubject: A change to our class\n\nHi, everyone!\nNo class on Monday this week. Our English class is on Tuesday at seven in room three. Bring your book, please.\nSee you then!\nAnna",
      "passageFormat": "lines"
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 4 of 6 — Reading · Read the text for meaning and details.",
      "question": "Which day is there no class?",
      "options": [
        "Monday",
        "Tuesday",
        "Thursday",
        "Friday"
      ],
      "passage": "From: Anna\nSubject: A change to our class\n\nHi, everyone!\nNo class on Monday this week. Our English class is on Tuesday at seven in room three. Bring your book, please.\nSee you then!\nAnna",
      "passageFormat": "lines"
    },
    {
      "type": "text-input",
      "instructions": "Part 4 of 6 — Reading · Read the text for meaning and details.",
      "question": "Which day is correct for this week’s class?",
      "passage": "From: Anna\nSubject: A change to our class\n\nHi, everyone!\nNo class on Monday this week. Our English class is on Tuesday at seven in room three. Bring your book, please.\nSee you then!\nAnna",
      "passageFormat": "lines"
    },
    {
      "type": "text-input",
      "instructions": "Part 4 of 6 — Reading · Read the text for meaning and details.",
      "question": "What time does the class start?",
      "passage": "From: Anna\nSubject: A change to our class\n\nHi, everyone!\nNo class on Monday this week. Our English class is on Tuesday at seven in room three. Bring your book, please.\nSee you then!\nAnna",
      "passageFormat": "lines"
    },
    {
      "type": "text-input",
      "instructions": "Part 4 of 6 — Reading · Read the text for meaning and details.",
      "question": "Which room is the class in?",
      "passage": "From: Anna\nSubject: A change to our class\n\nHi, everyone!\nNo class on Monday this week. Our English class is on Tuesday at seven in room three. Bring your book, please.\nSee you then!\nAnna",
      "passageFormat": "lines"
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 4 of 6 — Reading · Read the text for meaning and details.",
      "question": "What are Hana and Adam doing?",
      "options": [
        "Introducing themselves and checking the class day.",
        "Saying their course is finished.",
        "Talking to a receptionist about a room.",
        "Asking for a page number."
      ],
      "passage": "English class — Group chat\n\nHana: Hi, everyone! I’m Hana. I’m from Japan, but I’m in London now. I’m in the A1 English class.\nAdam: Hi, Hana! I’m Adam. I’m from Poland. I’m in the A1 class, too.\nHana: Is your class on Friday?\nAdam: No, Wednesday. And you?\nHana: Wednesday, too. See you then!",
      "passageFormat": "lines"
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 4 of 6 — Reading · Read the text for meaning and details.",
      "question": "Where is Hana from?",
      "options": [
        "Japan",
        "Poland",
        "Spain",
        "England"
      ],
      "passage": "English class — Group chat\n\nHana: Hi, everyone! I’m Hana. I’m from Japan, but I’m in London now. I’m in the A1 English class.\nAdam: Hi, Hana! I’m Adam. I’m from Poland. I’m in the A1 class, too.\nHana: Is your class on Friday?\nAdam: No, Wednesday. And you?\nHana: Wednesday, too. See you then!",
      "passageFormat": "lines"
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 4 of 6 — Reading · Read the text for meaning and details.",
      "question": "Where is Hana now?",
      "options": [
        "Manchester",
        "London",
        "Bristol",
        "Oxford"
      ],
      "passage": "English class — Group chat\n\nHana: Hi, everyone! I’m Hana. I’m from Japan, but I’m in London now. I’m in the A1 English class.\nAdam: Hi, Hana! I’m Adam. I’m from Poland. I’m in the A1 class, too.\nHana: Is your class on Friday?\nAdam: No, Wednesday. And you?\nHana: Wednesday, too. See you then!",
      "passageFormat": "lines"
    },
    {
      "type": "multiple-choice",
      "instructions": "Part 4 of 6 — Reading · Read the text for meaning and details.",
      "question": "Which country is Adam from?",
      "options": [
        "Japan",
        "England",
        "Czechia",
        "Poland"
      ],
      "passage": "English class — Group chat\n\nHana: Hi, everyone! I’m Hana. I’m from Japan, but I’m in London now. I’m in the A1 English class.\nAdam: Hi, Hana! I’m Adam. I’m from Poland. I’m in the A1 class, too.\nHana: Is your class on Friday?\nAdam: No, Wednesday. And you?\nHana: Wednesday, too. See you then!",
      "passageFormat": "lines"
    },
    {
      "type": "text-input",
      "instructions": "Part 4 of 6 — Reading · Read the text for meaning and details.",
      "question": "Which day are both students in class?",
      "passage": "English class — Group chat\n\nHana: Hi, everyone! I’m Hana. I’m from Japan, but I’m in London now. I’m in the A1 English class.\nAdam: Hi, Hana! I’m Adam. I’m from Poland. I’m in the A1 class, too.\nHana: Is your class on Friday?\nAdam: No, Wednesday. And you?\nHana: Wednesday, too. See you then!",
      "passageFormat": "lines"
    },
    {
      "type": "speaking",
      "instructions": "Part 5 of 6 — Speaking · Listen and answer using real or invented details.",
      "question": "Introduce yourself to the receptionist. Say hello, give your name and country.",
      "modelAnswer": "Good morning! I’m Nasiba. I’m from Uzbekistan.",
      "voiceTurns": [
        {
          "role": "male",
          "speaker": "Alex (reception)",
          "text": "Good morning. What’s your name? Where are you from?"
        }
      ],
      "dialogue": [
        "Good morning. What’s your name? Where are you from?"
      ]
    },
    {
      "type": "speaking",
      "instructions": "Part 5 of 6 — Speaking · Start a natural conversation rather than repeating the cue.",
      "question": "Meet a classmate. Reply politely and ask one question.",
      "modelAnswer": "Hi, Tom. I’m Nasiba. Nice to meet you, too. Where are you from?",
      "voiceTurns": [
        {
          "role": "male",
          "speaker": "Tom",
          "text": "Hi! I’m Tom. Nice to meet you."
        }
      ],
      "dialogue": [
        "Hi! I’m Tom. Nice to meet you."
      ]
    },
    {
      "type": "speaking",
      "instructions": "Part 5 of 6 — Speaking · Respond politely in your own words.",
      "question": "You did not hear your teacher. Ask her to repeat the instruction.",
      "modelAnswer": "Sorry, can you repeat that, please?",
      "voiceTurns": [
        {
          "role": "female",
          "speaker": "Anna",
          "text": "Open your books at page five, please."
        }
      ],
      "dialogue": [
        "Open your books at page five, please."
      ]
    },
    {
      "type": "speaking",
      "instructions": "Part 5 of 6 — Speaking · Look at the card briefly, then look away and speak.",
      "question": "Read the student card, then introduce the person aloud.",
      "modelAnswer": "This is Hana. She’s from Japan. She’s in the A1 class.",
      "passage": "Student card\nName: Hana\nCountry: Japan\nClass: A1",
      "passageFormat": "lines"
    },
    {
      "type": "speaking",
      "instructions": "Part 5 of 6 — Speaking · Have a mini conversation. Aim to communicate clearly; record if you wish.",
      "question": "Your classmate suggests the wrong day. Correct it and confirm the time. Finish politely.",
      "modelAnswer": "No, our next class is on Thursday at seven. See you then!",
      "voiceTurns": [
        {
          "role": "male",
          "speaker": "Tom",
          "text": "See you on Friday at six?"
        }
      ],
      "dialogue": [
        "See you on Friday at six?"
      ],
      "passage": "Next class\nThursday · 7:00",
      "passageFormat": "lines"
    },
    {
      "type": "writing",
      "instructions": "Part 6 of 6 — Writing · Write your own response. Check your spelling and word order.",
      "question": "Write a greeting and introduce yourself with your name and country.",
      "modelAnswer": "Hi! I’m Pablo. I’m from Spain.",
      "minWords": 5
    },
    {
      "type": "writing",
      "instructions": "Part 6 of 6 — Writing · Write your own response. Check your spelling and word order.",
      "question": "Write two questions for meeting a new classmate: ask their name and country.",
      "modelAnswer": "What’s your name? Where are you from?",
      "minWords": 6
    },
    {
      "type": "writing",
      "instructions": "Part 6 of 6 — Writing · Write your own response. Check your spelling and word order.",
      "question": "Write a short message reminding a classmate of the day, time and room.",
      "modelAnswer": "Our class is on Thursday at seven. Room two.",
      "minWords": 7,
      "passage": "Class reminder\nThursday · 7:00 · Room 2",
      "passageFormat": "lines"
    },
    {
      "type": "writing",
      "instructions": "Part 6 of 6 — Writing · Write your own response. Check your spelling and word order.",
      "question": "Write two or three sentences introducing the student on this card.",
      "modelAnswer": "This is Hana. She’s from Japan. She’s a student.",
      "minWords": 8,
      "passage": "Student card\nName: Hana\nCountry: Japan\nRole: Student",
      "passageFormat": "lines"
    },
    {
      "type": "writing",
      "instructions": "Part 6 of 6 — Writing · Write your own response. Check your spelling and word order.",
      "question": "Write a short first-meeting dialogue. Include a greeting, a name question, a country question and a polite reply.",
      "modelAnswer": "A: Hello! What’s your name? B: I’m Nasiba. A: Where are you from? B: Uzbekistan. Nice to meet you!",
      "minWords": 12
    }
  ]
};
})();
