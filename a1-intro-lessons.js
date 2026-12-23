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
    "material": "<style>.intro-scope{color:#172033}.intro-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 24px}.intro-word{border:1px solid #e6e3f1;border-radius:14px;background:#faf9ff;padding:14px;min-width:0}.intro-word strong{display:block;color:#3730a3;font-size:17px}.intro-word small{display:block;margin:4px 0;color:#475569}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:8px 11px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-callout{background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;padding:14px 18px;margin:16px 0}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-tom{width:min(190px,42%);height:auto;object-fit:contain;float:right;margin:0 0 12px 18px;border-radius:14px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-rule{overflow:hidden}.intro-scope h3{margin:22px 0 10px}.intro-scope ul{padding-left:22px}.intro-scope p{margin:8px 0}@media(max-width:700px){.intro-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:420px){.intro-grid{grid-template-columns:1fr}.intro-tom{float:none;width:130px;margin:8px 0}}</style><div class=\"intro-scope\"><p>Learn a few phrases, listen to each one, and say it aloud. The goal is to greet someone and introduce yourself, not simply recognise words.</p><div class=\"intro-callout\"><strong>Listen → repeat → use it.</strong><p>After each group, close your eyes or look away and say three words or phrases from memory.</p><p>The audio uses your device’s English text-to-speech voice; the final recorded FluentSteps audio will be added later.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div><h3>Greetings and polite replies</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Hello</strong><small>A greeting at any time.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Hello\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Hi</strong><small>An informal greeting.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Hi\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Good morning</strong><small>A greeting in the morning.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good morning\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Good afternoon</strong><small>A greeting in the afternoon.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good afternoon\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Good evening</strong><small>A greeting in the evening.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good evening\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Nice to meet you</strong><small>Say this when you meet someone for the first time.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Thank you</strong><small>Say this after someone helps you.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Thank you\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Please</strong><small>Use this to make a request polite.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Please\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Goodbye</strong><small>Say this when you leave.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Goodbye\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Good night</strong><small>Say this when leaving in the late evening or going to bed.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good night\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><h3>Numbers 0–10</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Zero</strong><small>0</small><button type=\"button\" class=\"intro-audio\" data-text=\"Zero\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>One</strong><small>1</small><button type=\"button\" class=\"intro-audio\" data-text=\"One\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Two</strong><small>2</small><button type=\"button\" class=\"intro-audio\" data-text=\"Two\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Three</strong><small>3</small><button type=\"button\" class=\"intro-audio\" data-text=\"Three\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Four</strong><small>4</small><button type=\"button\" class=\"intro-audio\" data-text=\"Four\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Five</strong><small>5</small><button type=\"button\" class=\"intro-audio\" data-text=\"Five\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Six</strong><small>6</small><button type=\"button\" class=\"intro-audio\" data-text=\"Six\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Seven</strong><small>7</small><button type=\"button\" class=\"intro-audio\" data-text=\"Seven\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Eight</strong><small>8</small><button type=\"button\" class=\"intro-audio\" data-text=\"Eight\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Nine</strong><small>9</small><button type=\"button\" class=\"intro-audio\" data-text=\"Nine\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Ten</strong><small>10</small><button type=\"button\" class=\"intro-audio\" data-text=\"Ten\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><h3>Alphabet: spell your name</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>A</strong><button type=\"button\" class=\"intro-audio\" data-text=\"A\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>B</strong><button type=\"button\" class=\"intro-audio\" data-text=\"B\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>C</strong><button type=\"button\" class=\"intro-audio\" data-text=\"C\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>D</strong><button type=\"button\" class=\"intro-audio\" data-text=\"D\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>E</strong><button type=\"button\" class=\"intro-audio\" data-text=\"E\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>F</strong><button type=\"button\" class=\"intro-audio\" data-text=\"F\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>G</strong><button type=\"button\" class=\"intro-audio\" data-text=\"G\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>H</strong><button type=\"button\" class=\"intro-audio\" data-text=\"H\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>I</strong><button type=\"button\" class=\"intro-audio\" data-text=\"I\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>J</strong><button type=\"button\" class=\"intro-audio\" data-text=\"J\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>K</strong><button type=\"button\" class=\"intro-audio\" data-text=\"K\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>L</strong><button type=\"button\" class=\"intro-audio\" data-text=\"L\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>M</strong><button type=\"button\" class=\"intro-audio\" data-text=\"M\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>N</strong><button type=\"button\" class=\"intro-audio\" data-text=\"N\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>O</strong><button type=\"button\" class=\"intro-audio\" data-text=\"O\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>P</strong><button type=\"button\" class=\"intro-audio\" data-text=\"P\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Q</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Q\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>R</strong><button type=\"button\" class=\"intro-audio\" data-text=\"R\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>S</strong><button type=\"button\" class=\"intro-audio\" data-text=\"S\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>T</strong><button type=\"button\" class=\"intro-audio\" data-text=\"T\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>U</strong><button type=\"button\" class=\"intro-audio\" data-text=\"U\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>V</strong><button type=\"button\" class=\"intro-audio\" data-text=\"V\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>W</strong><button type=\"button\" class=\"intro-audio\" data-text=\"W\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>X</strong><button type=\"button\" class=\"intro-audio\" data-text=\"X\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Y</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Y\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Z</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Z\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><h3>Days of the week</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Monday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Monday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Tuesday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Tuesday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Wednesday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Wednesday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Thursday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Thursday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Friday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Friday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Saturday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Saturday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Sunday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Sunday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><h3>Countries</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>England</strong><small>Tom is from England.</small><button type=\"button\" class=\"intro-audio\" data-text=\"England\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Uzbekistan</strong><small>I am from Uzbekistan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Uzbekistan\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Czechia</strong><small>I am from Czechia.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Czechia\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Spain</strong><small>She is from Spain.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Spain\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Poland</strong><small>He is from Poland.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Poland\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Japan</strong><small>She is from Japan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Japan\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><h3>Useful classroom phrases</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>What&#39;s your name?</strong><small>Ask for a name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"What&#39;s your name?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>I&#39;m Tom.</strong><small>Say your name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I&#39;m Tom.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Where are you from?</strong><small>Ask about a country.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Can you repeat that, please?</strong><small>Ask someone to say it again.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Can you repeat that, please?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>How do you spell it?</strong><small>Ask for the letters in a name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"How do you spell it?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>I don&#39;t understand.</strong><small>Say that you need help.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I don&#39;t understand.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Listen, please.</strong><small>A classroom instruction.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Listen, please.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Pronunciation and spelling</strong><p>Listen to your name or say it slowly. Practise with Tom: T – O – M. Emphasise the stressed part of familiar words: GOOD morning, THANK you. Clear communication is the goal, not imitation of a particular accent.</p><button type=\"button\" class=\"intro-audio\" data-text=\"T. O. M.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Hear the letters</button></div><h3>Listen and speak with Tom</h3><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Tom:</strong> Hello! I am Tom. <button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Mina:</strong> Hi, Tom. I am Mina. <button type=\"button\" class=\"intro-audio\" data-text=\"Hi, Tom. I am Mina.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Nice to meet you, Mina. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, Mina.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Mina:</strong> Nice to meet you, too. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, too.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Mina:</strong> I am from Uzbekistan. Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"I am from Uzbekistan. Where are you from?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> I am from England. <button type=\"button\" class=\"intro-audio\" data-text=\"I am from England.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Now you speak.</strong><p>Read both roles aloud. Say the same conversation again without reading, using your own name and country. If you have a partner, take turns.</p></div><h3>Read, understand, then retell</h3><div class=\"intro-rule\"><img class=\"intro-tom\" src=\"assets/homepage/level-a1.webp\" alt=\"FluentSteps A1 learner illustration\" loading=\"lazy\" onerror=\"this.hidden=true\"><p>Hello! I am Tom. I am from England. I am a student. Today is Monday.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom. I am from England. I am a student. Today is Monday.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Answer aloud: What is his name? Where is he from? What day is it?</p><p>Now retell: <strong>He is Tom. He is from England. He is a student.</strong></p><p>Finally, introduce yourself without reading. You may invent your details.</p></div></div>",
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
        "audioText": "I am Tom. I am from England.",
        "options": [
          "England",
          "Japan",
          "Spain",
          "Poland"
        ],
        "answer": "England",
        "explanation": "Say: He is from England.",
        "instructions": "Listen, repeat what you hear, then select the answer."
      },
      {
        "type": "listening",
        "question": "Where is Mina from?",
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
        "question": "Read: Tom is from England. Today is Monday. What day is it?",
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
    "material": "<style>.intro-scope{color:#172033}.intro-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 24px}.intro-word{border:1px solid #e6e3f1;border-radius:14px;background:#faf9ff;padding:14px;min-width:0}.intro-word strong{display:block;color:#3730a3;font-size:17px}.intro-word small{display:block;margin:4px 0;color:#475569}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:8px 11px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-callout{background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;padding:14px 18px;margin:16px 0}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-tom{width:min(190px,42%);height:auto;object-fit:contain;float:right;margin:0 0 12px 18px;border-radius:14px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-rule{overflow:hidden}.intro-scope h3{margin:22px 0 10px}.intro-scope ul{padding-left:22px}.intro-scope p{margin:8px 0}@media(max-width:700px){.intro-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:420px){.intro-grid{grid-template-columns:1fr}.intro-tom{float:none;width:130px;margin:8px 0}}</style><div class=\"intro-scope\"><p>Use short, clear sentences to meet someone, exchange simple information and introduce another person. Work through the tasks aloud. Recording is optional; the lesson records practice completion, not a pronunciation score.</p><div class=\"intro-callout\"><strong>Speaking routine</strong><p>Listen → repeat → change one detail → speak without looking. At the end, record a 30–60 second introduction or practise with a partner.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div><h3>Useful sentence patterns</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>I am / I&#39;m</strong><small>I&#39;m Tom.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I&#39;m Tom.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>You are / You&#39;re</strong><small>You&#39;re a student.</small><button type=\"button\" class=\"intro-audio\" data-text=\"You&#39;re a student.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>He is / He&#39;s</strong><small>He&#39;s from England.</small><button type=\"button\" class=\"intro-audio\" data-text=\"He&#39;s from England.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>She is / She&#39;s</strong><small>She&#39;s from Uzbekistan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"She&#39;s from Uzbekistan.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>It is / It&#39;s</strong><small>It&#39;s Monday.</small><button type=\"button\" class=\"intro-audio\" data-text=\"It&#39;s Monday.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Is he …?</strong><small>Is he Tom?</small><button type=\"button\" class=\"intro-audio\" data-text=\"Is he Tom?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-word\"><strong>Are you …?</strong><small>Are you a student?</small><button type=\"button\" class=\"intro-audio\" data-text=\"Are you a student?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><h3>Listen and speak with Tom</h3><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Tom:</strong> Hello! I am Tom. <button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Mina:</strong> Hi, Tom. I am Mina. <button type=\"button\" class=\"intro-audio\" data-text=\"Hi, Tom. I am Mina.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Nice to meet you, Mina. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, Mina.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Mina:</strong> Nice to meet you, too. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, too.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Mina:</strong> I am from Uzbekistan. Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"I am from Uzbekistan. Where are you from?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> I am from England. <button type=\"button\" class=\"intro-audio\" data-text=\"I am from England.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Now you speak.</strong><p>Read both roles aloud. Say the same conversation again without reading, using your own name and country. If you have a partner, take turns.</p></div><h3>Read, understand, then retell</h3><div class=\"intro-rule\"><img class=\"intro-tom\" src=\"assets/homepage/level-a1.webp\" alt=\"FluentSteps A1 learner illustration\" loading=\"lazy\" onerror=\"this.hidden=true\"><p>Hello! I am Tom. I am from England. I am a student. Today is Monday.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom. I am from England. I am a student. Today is Monday.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Answer aloud: What is his name? Where is he from? What day is it?</p><p>Now retell: <strong>He is Tom. He is from England. He is a student.</strong></p><p>Finally, introduce yourself without reading. You may invent your details.</p></div><div class=\"intro-callout\"><strong>Self-check</strong><ul><li>Did I greet the listener?</li><li>Did I say a name and a country clearly?</li><li>Did I ask and answer a simple question?</li><li>Could another person understand me?</li></ul></div></div>",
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
        "modelAnswer": "I'm Mina.",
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
        "modelAnswer": "I'm Tom. I'm from England.",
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
        "modelAnswer": "He's Tom. He's from England.",
        "instructions": "Use he is or he’s.",
        "explanation": "Say it again without looking. Use your own details when asked."
      },
      {
        "type": "speaking",
        "question": "Introduce Mina to another student.",
        "modelAnswer": "She's Mina. She's from Uzbekistan.",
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
        "modelAnswer": "No, I'm not Tom. I'm Mina.",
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
        "modelAnswer": "He's Tom. He's from England. He's a student.",
        "instructions": "Read the lines below, look away and retell using he.",
        "explanation": "Say it again without looking. Use your own details when asked.",
        "audioText": "I am Tom. I am from England. I am a student.",
        "passage": "Hello! I am Tom. I am from England. I am a student."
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
        "modelAnswer": "Hello! I’m Tom. I’m from England. I’m a student. Nice to meet you.",
        "instructions": "Use a greeting, your name, country, one simple detail and a polite closing. Record or practise aloud. Your details may be fictional.",
        "explanation": "Self-check: Were your name and country clear? Did you speak in short complete phrases? Try again with less reading."
      }
    ]
  }
};
for(const [id,lesson] of Object.entries(newLessons)){if(Object.hasOwn(window.FluentStepsLessons,id)){console.error("Refusing to overwrite lesson ID:",id);continue;}window.FluentStepsLessons[id]=lesson;}
})();
