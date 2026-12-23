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
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><p>Use the verb be to introduce yourself, talk about another person and ask simple questions. Practise each example aloud.</p><h3>1. Say who you are</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Subject</th><th scope=\"col\">Full form</th><th scope=\"col\">Short form</th></tr></thead><tbody><tr><th scope=\"row\">I</th><td>I am</td><td>I’m</td></tr><tr><th scope=\"row\">you</th><td>you are</td><td>you’re</td></tr><tr><th scope=\"row\">he</th><td>he is</td><td>he’s</td></tr><tr><th scope=\"row\">she</th><td>she is</td><td>she’s</td></tr><tr><th scope=\"row\">it</th><td>it is</td><td>it’s</td></tr></tbody></table></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Introduce yourself</h4><p>I am Tom. I’m from England.</p><button type=\"button\" class=\"intro-audio\" data-text=\"I am Tom. I’m from England.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></article><article class=\"intro-card\"><h4>Introduce someone else</h4><p>She is Mina. She’s from Uzbekistan.</p><button type=\"button\" class=\"intro-audio\" data-text=\"She is Mina. She’s from Uzbekistan.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></article></div><div class=\"intro-callout\"><strong>Speak</strong><p>Say your name and country using I am. Say the same sentences again with I’m.</p></div><h3>2. Say no politely</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Full form</th><th scope=\"col\">Short form</th></tr></thead><tbody><tr><th scope=\"row\">I am not Tom.</th><td>I’m not Tom.</td></tr><tr><th scope=\"row\">You are not Tom.</th><td>You aren’t Tom.</td></tr><tr><th scope=\"row\">He is not Tom.</th><td>He isn’t Tom.</td></tr><tr><th scope=\"row\">She is not from England.</th><td>She isn’t from England.</td></tr></tbody></table></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Correct a name</h4><p>I’m not Tom. I’m Mina.</p><button type=\"button\" class=\"intro-audio\" data-text=\"I’m not Tom. I’m Mina.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></article><article class=\"intro-card\"><h4>Correct a country</h4><p>She isn’t from England. She’s from Uzbekistan.</p><button type=\"button\" class=\"intro-audio\" data-text=\"She isn’t from England. She’s from Uzbekistan.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></article></div><h3>3. Ask and answer</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Statement</th><th scope=\"col\">Question</th><th scope=\"col\">Short answer</th></tr></thead><tbody><tr><th scope=\"row\">You are Tom.</th><td>Are you Tom?</td><td>Yes, I am. / No, I’m not.</td></tr><tr><th scope=\"row\">He is from England.</th><td>Is he from England?</td><td>Yes, he is. / No, he isn’t.</td></tr><tr><th scope=\"row\">She is Mina.</th><td>Is she Mina?</td><td>Yes, she is. / No, she isn’t.</td></tr></tbody></table></div><div class=\"intro-callout\"><strong>Question word order</strong><p>Put am, is or are before the person in yes/no questions. With what and where, say the question word first: What is your name? Where are you from?</p></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Ask for a name</h4><p>What is your name? My name is Tom.</p><button type=\"button\" class=\"intro-audio\" data-text=\"What is your name? My name is Tom.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></article><article class=\"intro-card\"><h4>Ask for a country</h4><p>Where are you from? I’m from England.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from? I’m from England.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></article></div><h3>4. Real conversation</h3><div class=\"intro-profile\"><p>Tom: Hello! Are you Mina?</p><button type=\"button\" class=\"intro-audio\" data-text=\"Tom: Hello! Are you Mina?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Mina: Yes, I am. Are you Tom?</p><button type=\"button\" class=\"intro-audio\" data-text=\"Mina: Yes, I am. Are you Tom?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Tom: Yes, I am. Where are you from?</p><button type=\"button\" class=\"intro-audio\" data-text=\"Tom: Yes, I am. Where are you from?\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Mina: I’m from Uzbekistan. Nice to meet you!</p><button type=\"button\" class=\"intro-audio\" data-text=\"Mina: I’m from Uzbekistan. Nice to meet you!\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button></div><div class=\"intro-callout\"><strong>Speak without reading</strong><p>Play both roles. Change the names and countries. Ask one question and answer it with a partner or on your own.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>",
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
        "question": "He ___ from England.",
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
        "question": "She ___ Mina.",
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
        "question": "Which sentence means She is not from England?",
        "options": [
          "She isn’t from England.",
          "She aren’t from England.",
          "She’m not from England.",
          "She’s from England."
        ],
        "answer": "She isn’t from England.",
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
        "question": "___ he from England?",
        "answer": "is",
        "explanation": "Say: Is he from England?",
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
        "question": "Is she Mina? Choose a negative short answer.",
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
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><p>Listen for the key information: a name, country, day or number. You do not need to understand every word.</p><div class=\"intro-callout\"><strong>Listen → find → say</strong><p>First, listen without reading. Say the key word you hear. Listen again, then check the transcript. Repeat one complete sentence aloud.</p></div><h3>Warm-up: three short messages</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>A first meeting</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! My name is Sara. I’m from Poland.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Play message</button><details><summary>Show transcript</summary><p>Hello! My name is Sara. I’m from Poland.</p></details></article><article class=\"intro-card\"><h4>A name check</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Are you Tom? No, I’m not. I’m Ben.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Play message</button><details><summary>Show transcript</summary><p>Are you Tom? No, I’m not. I’m Ben.</p></details></article><article class=\"intro-card\"><h4>A classroom message</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Good morning! It’s Tuesday. Listen, please.\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Play message</button><details><summary>Show transcript</summary><p>Good morning! It’s Tuesday. Listen, please.</p></details></article></div><h3>What to listen for</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>A person</h4><p>My name is … / I’m …</p><p>Listen for the name. Say: Her name is … or His name is …</p></article><article class=\"intro-card\"><h4>A place</h4><p>I’m from …</p><p>Listen for the country. Say: He’s from … or She’s from …</p></article><article class=\"intro-card\"><h4>A day or number</h4><p>Today is … / Number …</p><p>Listen for the day or number and repeat it.</p></article><article class=\"intro-card\"><h4>A polite reply</h4><p>Nice to meet you. / Can you repeat that, please?</p><p>Repeat the reply, then use it in your own conversation.</p></article></div><div class=\"intro-callout\"><strong>Audio practice</strong><p>The practice exercises use your browser’s English voice. Normal speed and slow replay are available. The transcript appears after answering. If audio is unavailable, check your device or try a supported browser before starting.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>",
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
        "audioText": "Hi. I’m Leo.",
        "options": [
          "Leo",
          "Tom",
          "Ben",
          "Ali"
        ],
        "answer": "Leo",
        "explanation": "Say: This is Leo.",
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
          "England"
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
        "explanation": "The name is Ben. Say the letters aloud.",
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
          "No, I’m not. I’m Leo."
        ],
        "options": [
          "No, he isn’t.",
          "Yes, he is.",
          "Yes, she is.",
          "He is Tom."
        ],
        "answer": "No, he isn’t.",
        "explanation": "The speaker says he is Leo.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "Where is Mina from?",
        "dialogue": [
          "Hello, I’m Mina.",
          "Where are you from?",
          "I’m from Uzbekistan."
        ],
        "options": [
          "Uzbekistan",
          "England",
          "Czechia",
          "Japan"
        ],
        "answer": "Uzbekistan",
        "explanation": "Retell: Mina is from Uzbekistan.",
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
          "Mina",
          "Eva",
          "Sara",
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
          "England",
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
          "Good morning! Are you Sara?",
          "No, I’m Emma. I’m from Poland."
        ],
        "options": [
          "Sara",
          "Emma",
          "Mina",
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
          "Good morning! Are you Sara?",
          "No, I’m Emma. I’m from Poland."
        ],
        "options": [
          "Japan",
          "England",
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
        "question": "Who is from England?",
        "dialogue": [
          "Hi. I’m Tom. I’m from England.",
          "Hello, Tom. I’m Mina. I’m from Uzbekistan."
        ],
        "options": [
          "Mina",
          "Tom",
          "Both students",
          "Neither student"
        ],
        "answer": "Tom",
        "explanation": "Retell: Tom is from England and Mina is from Uzbekistan.",
        "instructions": "Listen before choosing. Say your answer in a short sentence."
      },
      {
        "type": "listening",
        "question": "How does the conversation finish?",
        "dialogue": [
          "Hello! My name is Sam. Where are you from?",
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
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><p>Read short personal profiles, classroom messages and dialogues. Find key information, understand meaning and retell what you read.</p><div class=\"intro-callout\"><strong>Read → understand → retell</strong><p>Read the text quietly first. Find a name, place, day or other detail. Read it again if you need to. Then close the text and tell someone the key information.</p></div><h3>1. Read a profile</h3><div class=\"intro-profile\"><strong>Tom’s class profile</strong><p>Hi! I’m Tom. I’m from England. I’m a student. Today is Monday. Nice to meet you!</p><details><summary>Check key information</summary><dl><dt>Name</dt><dd>Tom</dd><dt>Country</dt><dd>England</dd><dt>Day</dt><dd>Monday</dd></dl></details></div><div class=\"intro-callout\"><strong>Say it in your own words</strong><p>What is his name? Where is he from? What day is it? Retell: His name is Tom. He’s from England. It’s Monday.</p></div><h3>2. Read a second profile</h3><div class=\"intro-profile\"><strong>A new classmate</strong><p>Hello! My name is Mina. I’m from Uzbekistan. I’m a student. My name is M-I-N-A. Nice to meet you!</p><details><summary>Check key information</summary><dl><dt>Name</dt><dd>Mina</dd><dt>Country</dt><dd>Uzbekistan</dd><dt>Role</dt><dd>Student</dd></dl></details></div><div class=\"intro-callout\"><strong>Compare</strong><p>Who is from England? Who is from Uzbekistan? Say two sentences about the students.</p></div><h3>3. Read a dialogue</h3><div class=\"intro-profile\"><p>Sara: Good morning! Are you Tom?</p><p>Ben: No, I’m not. I’m Ben.</p><p>Sara: Nice to meet you, Ben. Where are you from?</p><p>Ben: I’m from Spain. Nice to meet you, too!</p></div><div class=\"intro-callout\"><strong>From reading to speaking</strong><p>Who says Good morning? Who is from Spain? Once you understand the dialogue, read both roles aloud. Say the conversation again without the text, using a different name and country.</p></div><h3>4. Useful reading habits</h3><ul><li>Look for names and capital letters.</li><li>Look for from before a country.</li><li>Use the question to find the right part of the text.</li><li>Retell one or two key facts in simple English.</li></ul><p>The 20 reading questions are scored. Your retell and personal answers are oral practice, not automatically scored.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>",
    "questions": [
      {
        "type": "multiple-choice",
        "question": "What is the student’s name?",
        "options": [
          "Noor",
          "Tom",
          "Eva",
          "Mina"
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
          "England",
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
          "Leo",
          "Ben",
          "Ali",
          "Tom"
        ],
        "answer": "Leo",
        "explanation": "Say: This is Leo.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Student card\nName: Leo\nCountry: Spain\nDay: Thursday\nClass number: 4\nRole: Student"
      },
      {
        "type": "multiple-choice",
        "question": "Which country is on the card?",
        "options": [
          "Japan",
          "Poland",
          "Spain",
          "England"
        ],
        "answer": "Spain",
        "explanation": "Say: Leo is from Spain.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Student card\nName: Leo\nCountry: Spain\nDay: Thursday\nClass number: 4\nRole: Student"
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
        "passage": "Student card\nName: Leo\nCountry: Spain\nDay: Thursday\nClass number: 4\nRole: Student"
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
        "passage": "Student card\nName: Leo\nCountry: Spain\nDay: Thursday\nClass number: 4\nRole: Student"
      },
      {
        "type": "multiple-choice",
        "question": "Which introduction matches the card?",
        "options": [
          "I’m Leo. I’m from Spain.",
          "I’m Leo. I’m from Japan.",
          "I’m Tom. I’m from Spain.",
          "I’m Ben. I’m from Poland."
        ],
        "answer": "I’m Leo. I’m from Spain.",
        "explanation": "Use the card to introduce yourself as Leo. Then introduce another person with new details.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Student card\nName: Leo\nCountry: Spain\nDay: Thursday\nClass number: 4\nRole: Student"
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
        "passage": "Tom: Good morning! Are you Sara?\nEva: No, I’m not. I’m Eva.\nTom: Nice to meet you. Where are you from?\nEva: I’m from Poland. Nice to meet you, too!"
      },
      {
        "type": "multiple-choice",
        "question": "Is the new person Sara?",
        "options": [
          "Yes, she is.",
          "No, she isn’t.",
          "Yes, he is.",
          "The text does not say."
        ],
        "answer": "No, she isn’t.",
        "explanation": "She corrects Tom: I’m Eva.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Tom: Good morning! Are you Sara?\nEva: No, I’m not. I’m Eva.\nTom: Nice to meet you. Where are you from?\nEva: I’m from Poland. Nice to meet you, too!"
      },
      {
        "type": "multiple-choice",
        "question": "Where is Eva from?",
        "options": [
          "Poland",
          "Spain",
          "Japan",
          "England"
        ],
        "answer": "Poland",
        "explanation": "Say: Eva is from Poland.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Tom: Good morning! Are you Sara?\nEva: No, I’m not. I’m Eva.\nTom: Nice to meet you. Where are you from?\nEva: I’m from Poland. Nice to meet you, too!"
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
        "passage": "Tom: Good morning! Are you Sara?\nEva: No, I’m not. I’m Eva.\nTom: Nice to meet you. Where are you from?\nEva: I’m from Poland. Nice to meet you, too!"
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
        "passage": "Tom: Good morning! Are you Sara?\nEva: No, I’m not. I’m Eva.\nTom: Nice to meet you. Where are you from?\nEva: I’m from Poland. Nice to meet you, too!"
      },
      {
        "type": "multiple-choice",
        "question": "Who wrote this message?",
        "options": [
          "Sara",
          "Sam",
          "Tom",
          "Noor"
        ],
        "answer": "Sam",
        "explanation": "Say: My name is Sam.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Hello, classmates! My name is Sam. I am from Czechia. My name is S-A-M. Today is Friday. Listen, please. Can you repeat your name? Thank you!"
      },
      {
        "type": "multiple-choice",
        "question": "Where is Sam from?",
        "options": [
          "Czechia",
          "Spain",
          "England",
          "Uzbekistan"
        ],
        "answer": "Czechia",
        "explanation": "Say: Sam is from Czechia.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Hello, classmates! My name is Sam. I am from Czechia. My name is S-A-M. Today is Friday. Listen, please. Can you repeat your name? Thank you!"
      },
      {
        "type": "multiple-choice",
        "question": "How does Sam spell the name?",
        "options": [
          "S-A-M",
          "T-O-M",
          "E-V-A",
          "B-E-N"
        ],
        "answer": "S-A-M",
        "explanation": "Spell S – A – M aloud, then spell your own or invented name.",
        "instructions": "Read the text quietly. Find the answer, then say it aloud.",
        "passage": "Hello, classmates! My name is Sam. I am from Czechia. My name is S-A-M. Today is Friday. Listen, please. Can you repeat your name? Thank you!"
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
        "passage": "Hello, classmates! My name is Sam. I am from Czechia. My name is S-A-M. Today is Friday. Listen, please. Can you repeat your name? Thank you!"
      },
      {
        "type": "multiple-choice",
        "question": "What does Sam ask the class to repeat?",
        "options": [
          "The country",
          "The day",
          "Their name",
          "The class number"
        ],
        "answer": "Their name",
        "explanation": "Retell Sam’s name, country and day. Then introduce yourself without reading.",
        "instructions": "Find the final question. Answer aloud and retell the message.",
        "passage": "Hello, classmates! My name is Sam. I am from Czechia. My name is S-A-M. Today is Friday. Listen, please. Can you repeat your name? Thank you!"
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
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><p>Write simple words, clear sentences and a short introduction. Use written English to prepare for a conversation, then speak without your notes.</p><h3>1. Listen and spell</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Hello</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Hello\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Monday</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Monday\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>England</h4><button type=\"button\" class=\"intro-audio\" data-text=\"England\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Student</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Student\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen</button><p>Say it, look away, and write it from memory.</p></article></div><h3>2. Capital letters and punctuation</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Check</th><th scope=\"col\">Example</th></tr></thead><tbody><tr><th scope=\"row\">Capital I</th><td>I am Tom.</td></tr><tr><th scope=\"row\">Name</th><td>My name is Mina.</td></tr><tr><th scope=\"row\">Country</th><td>I am from Uzbekistan.</td></tr><tr><th scope=\"row\">Day</th><td>Today is Monday.</td></tr><tr><th scope=\"row\">Full stop</th><td>I am a student.</td></tr><tr><th scope=\"row\">Question mark</th><td>Where are you from?</td></tr></tbody></table></div><div class=\"intro-callout\"><strong>Writing check</strong><p>The engine checks spelling and word order in the graded tasks; it does not score capitalisation or final punctuation. Check these yourself.</p></div><h3>3. From notes to sentences</h3><div class=\"intro-profile\"><dl><dt>Name</dt><dd>Tom</dd><dt>Country</dt><dd>England</dd><dt>Role</dt><dd>Student</dd></dl><p><strong>Model:</strong> Hello! I’m Tom. I’m from England. I’m a student. Nice to meet you!</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I’m Tom. I’m from England. I’m a student. Nice to meet you!\" onclick=\"window.FluentStepsIntroSpeak(this.dataset.text)\">Listen to model</button></div><div class=\"intro-callout\"><strong>Write → read aloud → speak</strong><p>Write your own introduction using real or invented details. Read it aloud once. Look away and introduce yourself again without reading.</p></div><h3>4. Self-check</h3><div class=\"intro-card\"><label><input type=\"checkbox\"> I used a greeting and a name.</label><label><input type=\"checkbox\"> I used am, is or are correctly.</label><label><input type=\"checkbox\"> I checked spelling, capital letters and punctuation.</label><label><input type=\"checkbox\"> I read my writing aloud and spoke without reading.</label><p>This checklist is for practice and is not saved.</p></div><div class=\"intro-callout\"><strong>How the lesson is scored</strong><p>Complete 20 tasks: 15 scored spelling, grammar and word-order exercises, followed by 5 independent writing tasks. Compare your last five responses with model answers. Those tasks are not automatically graded. Your account saves the scored result once all tasks are complete, not your personal written texts.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>",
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
        "question": "I ___ from England.",
        "answer": "am",
        "explanation": "Use am with I.",
        "instructions": "Say the complete sentence aloud, then type the missing word."
      },
      {
        "type": "fill-blank",
        "question": "She ___ Mina.",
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
          "Mina?"
        ],
        "answer": "Are you Mina?",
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
        "modelAnswer": "I’m Mina. I’m from Uzbekistan.",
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
        "modelAnswer": "He is Leo. He is from Spain.",
        "minWords": 6,
        "explanation": "Use he is or he’s instead of I am, because you are introducing another person. Retell aloud.",
        "instructions": "Read the profile, say two facts, then write them.",
        "passage": "Name: Leo\nCountry: Spain\nRole: Student"
      },
      {
        "type": "writing",
        "question": "Write a short first-meeting dialogue between two people. Include a greeting, a name question and a country question.",
        "modelAnswer": "A: Hello! What is your name? B: I’m Tom. A: Where are you from? B: I’m from England. A: Nice to meet you!",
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
  for(const [role,label,sample] of [["male","Male character (e.g. Tom)","Hello! I'm Tom. Nice to meet you."],["female","Female character (e.g. Mina)","Hello! I'm Mina. Nice to meet you."],["narrator","Narrator","Listen and repeat, please."]]){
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
          "text": "I am Tom. I am from England.",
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
    "material": "<style>.intro-scope{color:#172033}.intro-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 24px}.intro-word{border:1px solid #e6e3f1;border-radius:14px;background:#faf9ff;padding:14px;min-width:0}.intro-word strong{display:block;color:#3730a3;font-size:17px}.intro-word small{display:block;margin:4px 0;color:#475569}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:8px 11px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-callout{background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;padding:14px 18px;margin:16px 0}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-tom{width:min(190px,42%);height:auto;object-fit:contain;float:right;margin:0 0 12px 18px;border-radius:14px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-rule{overflow:hidden}.intro-scope h3{margin:22px 0 10px}.intro-scope ul{padding-left:22px}.intro-scope p{margin:8px 0}@media(max-width:700px){.intro-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:420px){.intro-grid{grid-template-columns:1fr}.intro-tom{float:none;width:130px;margin:8px 0}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Learn a few phrases, listen to each one, and say it aloud. The goal is to greet someone and introduce yourself, not simply recognise words.</p><div class=\"intro-callout\"><strong>Listen → repeat → use it.</strong><p>After each group, close your eyes or look away and say three words or phrases from memory.</p><p>Character voices are matched to the speaker when available. Choose and preview different English voices in Voice options. Final recorded FluentSteps audio will be added later.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div><h3>Greetings and polite replies</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Hello</strong><small>A greeting at any time.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Hello\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Hi</strong><small>An informal greeting.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Hi\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Good morning</strong><small>A greeting in the morning.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good morning\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Good afternoon</strong><small>A greeting in the afternoon.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good afternoon\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Good evening</strong><small>A greeting in the evening.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good evening\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Nice to meet you</strong><small>Say this when you meet someone for the first time.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Thank you</strong><small>Say this after someone helps you.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Thank you\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Please</strong><small>Use this to make a request polite.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Please\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Goodbye</strong><small>Say this when you leave.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Goodbye\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Good night</strong><small>Say this when leaving in the late evening or going to bed.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Good night\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Numbers 0–10</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Zero</strong><small>0</small><button type=\"button\" class=\"intro-audio\" data-text=\"Zero\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>One</strong><small>1</small><button type=\"button\" class=\"intro-audio\" data-text=\"One\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Two</strong><small>2</small><button type=\"button\" class=\"intro-audio\" data-text=\"Two\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Three</strong><small>3</small><button type=\"button\" class=\"intro-audio\" data-text=\"Three\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Four</strong><small>4</small><button type=\"button\" class=\"intro-audio\" data-text=\"Four\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Five</strong><small>5</small><button type=\"button\" class=\"intro-audio\" data-text=\"Five\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Six</strong><small>6</small><button type=\"button\" class=\"intro-audio\" data-text=\"Six\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Seven</strong><small>7</small><button type=\"button\" class=\"intro-audio\" data-text=\"Seven\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Eight</strong><small>8</small><button type=\"button\" class=\"intro-audio\" data-text=\"Eight\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Nine</strong><small>9</small><button type=\"button\" class=\"intro-audio\" data-text=\"Nine\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Ten</strong><small>10</small><button type=\"button\" class=\"intro-audio\" data-text=\"Ten\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Alphabet: spell your name</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>A</strong><button type=\"button\" class=\"intro-audio\" data-text=\"A\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>B</strong><button type=\"button\" class=\"intro-audio\" data-text=\"B\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>C</strong><button type=\"button\" class=\"intro-audio\" data-text=\"C\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>D</strong><button type=\"button\" class=\"intro-audio\" data-text=\"D\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>E</strong><button type=\"button\" class=\"intro-audio\" data-text=\"E\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>F</strong><button type=\"button\" class=\"intro-audio\" data-text=\"F\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>G</strong><button type=\"button\" class=\"intro-audio\" data-text=\"G\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>H</strong><button type=\"button\" class=\"intro-audio\" data-text=\"H\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>I</strong><button type=\"button\" class=\"intro-audio\" data-text=\"I\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>J</strong><button type=\"button\" class=\"intro-audio\" data-text=\"J\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>K</strong><button type=\"button\" class=\"intro-audio\" data-text=\"K\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>L</strong><button type=\"button\" class=\"intro-audio\" data-text=\"L\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>M</strong><button type=\"button\" class=\"intro-audio\" data-text=\"M\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>N</strong><button type=\"button\" class=\"intro-audio\" data-text=\"N\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>O</strong><button type=\"button\" class=\"intro-audio\" data-text=\"O\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>P</strong><button type=\"button\" class=\"intro-audio\" data-text=\"P\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Q</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Q\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>R</strong><button type=\"button\" class=\"intro-audio\" data-text=\"R\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>S</strong><button type=\"button\" class=\"intro-audio\" data-text=\"S\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>T</strong><button type=\"button\" class=\"intro-audio\" data-text=\"T\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>U</strong><button type=\"button\" class=\"intro-audio\" data-text=\"U\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>V</strong><button type=\"button\" class=\"intro-audio\" data-text=\"V\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>W</strong><button type=\"button\" class=\"intro-audio\" data-text=\"W\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>X</strong><button type=\"button\" class=\"intro-audio\" data-text=\"X\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Y</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Y\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Z</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Z\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Days of the week</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>Monday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Monday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Tuesday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Tuesday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Wednesday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Wednesday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Thursday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Thursday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Friday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Friday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Saturday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Saturday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Sunday</strong><button type=\"button\" class=\"intro-audio\" data-text=\"Sunday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Countries</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>England</strong><small>Tom is from England.</small><button type=\"button\" class=\"intro-audio\" data-text=\"England\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Uzbekistan</strong><small>I am from Uzbekistan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Uzbekistan\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Czechia</strong><small>I am from Czechia.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Czechia\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Spain</strong><small>She is from Spain.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Spain\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Poland</strong><small>He is from Poland.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Poland\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Japan</strong><small>She is from Japan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Japan\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Useful classroom phrases</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>What&#39;s your name?</strong><small>Ask for a name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"What&#39;s your name?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>I&#39;m Tom.</strong><small>Say your name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I&#39;m Tom.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Where are you from?</strong><small>Ask about a country.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Can you repeat that, please?</strong><small>Ask someone to say it again.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Can you repeat that, please?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>How do you spell it?</strong><small>Ask for the letters in a name.</small><button type=\"button\" class=\"intro-audio\" data-text=\"How do you spell it?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>I don&#39;t understand.</strong><small>Say that you need help.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I don&#39;t understand.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Listen, please.</strong><small>A classroom instruction.</small><button type=\"button\" class=\"intro-audio\" data-text=\"Listen, please.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Pronunciation and spelling</strong><p>Listen to your name or say it slowly. Practise with Tom: T – O – M. Emphasise the stressed part of familiar words: GOOD morning, THANK you. Clear communication is the goal, not imitation of a particular accent.</p><button type=\"button\" class=\"intro-audio\" data-text=\"T. O. M.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Hear the letters</button></div><h3>Listen and speak with Tom</h3><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Tom:</strong> Hello! I am Tom. <button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Mina:</strong> Hi, Tom. I am Mina. <button type=\"button\" class=\"intro-audio\" data-text=\"Hi, Tom. I am Mina.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Nice to meet you, Mina. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, Mina.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Mina:</strong> Nice to meet you, too. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, too.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Mina:</strong> I am from Uzbekistan. Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"I am from Uzbekistan. Where are you from?\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> I am from England. <button type=\"button\" class=\"intro-audio\" data-text=\"I am from England.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Now you speak.</strong><p>Read both roles aloud. Say the same conversation again without reading, using your own name and country. If you have a partner, take turns.</p></div><h3>Read, understand, then retell</h3><div class=\"intro-rule\"><img class=\"intro-tom\" src=\"assets/homepage/level-a1.webp\" alt=\"FluentSteps A1 learner illustration\" loading=\"lazy\" onerror=\"this.hidden=true\"><p>Hello! I am Tom. I am from England. I am a student. Today is Monday.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom. I am from England. I am a student. Today is Monday.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Answer aloud: What is his name? Where is he from? What day is it?</p><p>Now retell: <strong>He is Tom. He is from England. He is a student.</strong></p><p>Finally, introduce yourself without reading. You may invent your details.</p></div></div>"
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
          "text": "I am Tom. I am from England. I am a student.",
          "role": "male"
        }
      ]
    },
    "material": "<style>.intro-scope{color:#172033}.intro-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 24px}.intro-word{border:1px solid #e6e3f1;border-radius:14px;background:#faf9ff;padding:14px;min-width:0}.intro-word strong{display:block;color:#3730a3;font-size:17px}.intro-word small{display:block;margin:4px 0;color:#475569}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:8px 11px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-callout{background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;padding:14px 18px;margin:16px 0}.intro-dialogue{display:grid;gap:8px;margin:12px 0 20px}.intro-turn{padding:10px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px}.intro-turn strong{color:#4338ca}.intro-tom{width:min(190px,42%);height:auto;object-fit:contain;float:right;margin:0 0 12px 18px;border-radius:14px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-rule{overflow:hidden}.intro-scope h3{margin:22px 0 10px}.intro-scope ul{padding-left:22px}.intro-scope p{margin:8px 0}@media(max-width:700px){.intro-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:420px){.intro-grid{grid-template-columns:1fr}.intro-tom{float:none;width:130px;margin:8px 0}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Use short, clear sentences to meet someone, exchange simple information and introduce another person. Work through the tasks aloud. Recording is optional; the lesson records practice completion, not a pronunciation score.</p><div class=\"intro-callout\"><strong>Speaking routine</strong><p>Listen → repeat → change one detail → speak without looking. At the end, record a 30–60 second introduction or practise with a partner.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div><h3>Useful sentence patterns</h3><div class=\"intro-grid\"><div class=\"intro-word\"><strong>I am / I&#39;m</strong><small>I&#39;m Tom.</small><button type=\"button\" class=\"intro-audio\" data-text=\"I&#39;m Tom.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>You are / You&#39;re</strong><small>You&#39;re a student.</small><button type=\"button\" class=\"intro-audio\" data-text=\"You&#39;re a student.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>He is / He&#39;s</strong><small>He&#39;s from England.</small><button type=\"button\" class=\"intro-audio\" data-text=\"He&#39;s from England.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>She is / She&#39;s</strong><small>She&#39;s from Uzbekistan.</small><button type=\"button\" class=\"intro-audio\" data-text=\"She&#39;s from Uzbekistan.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>It is / It&#39;s</strong><small>It&#39;s Monday.</small><button type=\"button\" class=\"intro-audio\" data-text=\"It&#39;s Monday.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Is he …?</strong><small>Is he Tom?</small><button type=\"button\" class=\"intro-audio\" data-text=\"Is he Tom?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-word\"><strong>Are you …?</strong><small>Are you a student?</small><button type=\"button\" class=\"intro-audio\" data-text=\"Are you a student?\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><h3>Listen and speak with Tom</h3><div class=\"intro-dialogue\"><div class=\"intro-turn\"><strong>Tom:</strong> Hello! I am Tom. <button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Mina:</strong> Hi, Tom. I am Mina. <button type=\"button\" class=\"intro-audio\" data-text=\"Hi, Tom. I am Mina.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Nice to meet you, Mina. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, Mina.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Mina:</strong> Nice to meet you, too. <button type=\"button\" class=\"intro-audio\" data-text=\"Nice to meet you, too.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from?\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Mina:</strong> I am from Uzbekistan. Where are you from? <button type=\"button\" class=\"intro-audio\" data-text=\"I am from Uzbekistan. Where are you from?\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-turn\"><strong>Tom:</strong> I am from England. <button type=\"button\" class=\"intro-audio\" data-text=\"I am from England.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div></div><div class=\"intro-callout\"><strong>Now you speak.</strong><p>Read both roles aloud. Say the same conversation again without reading, using your own name and country. If you have a partner, take turns.</p></div><h3>Read, understand, then retell</h3><div class=\"intro-rule\"><img class=\"intro-tom\" src=\"assets/homepage/level-a1.webp\" alt=\"FluentSteps A1 learner illustration\" loading=\"lazy\" onerror=\"this.hidden=true\"><p>Hello! I am Tom. I am from England. I am a student. Today is Monday.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I am Tom. I am from England. I am a student. Today is Monday.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Answer aloud: What is his name? Where is he from? What day is it?</p><p>Now retell: <strong>He is Tom. He is from England. He is a student.</strong></p><p>Finally, introduce yourself without reading. You may invent your details.</p></div><div class=\"intro-callout\"><strong>Self-check</strong><ul><li>Did I greet the listener?</li><li>Did I say a name and a country clearly?</li><li>Did I ask and answer a simple question?</li><li>Could another person understand me?</li></ul></div></div>"
  },
  "a1-intro-grammar": {
    "questions": {},
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Use the verb be to introduce yourself, talk about another person and ask simple questions. Practise each example aloud.</p><h3>1. Say who you are</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Subject</th><th scope=\"col\">Full form</th><th scope=\"col\">Short form</th></tr></thead><tbody><tr><th scope=\"row\">I</th><td>I am</td><td>I’m</td></tr><tr><th scope=\"row\">you</th><td>you are</td><td>you’re</td></tr><tr><th scope=\"row\">he</th><td>he is</td><td>he’s</td></tr><tr><th scope=\"row\">she</th><td>she is</td><td>she’s</td></tr><tr><th scope=\"row\">it</th><td>it is</td><td>it’s</td></tr></tbody></table></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Introduce yourself</h4><p>I am Tom. I’m from England.</p><button type=\"button\" class=\"intro-audio\" data-text=\"I am Tom. I’m from England.\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>Introduce someone else</h4><p>She is Mina. She’s from Uzbekistan.</p><button type=\"button\" class=\"intro-audio\" data-text=\"She is Mina. She’s from Uzbekistan.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article></div><div class=\"intro-callout\"><strong>Speak</strong><p>Say your name and country using I am. Say the same sentences again with I’m.</p></div><h3>2. Say no politely</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Full form</th><th scope=\"col\">Short form</th></tr></thead><tbody><tr><th scope=\"row\">I am not Tom.</th><td>I’m not Tom.</td></tr><tr><th scope=\"row\">You are not Tom.</th><td>You aren’t Tom.</td></tr><tr><th scope=\"row\">He is not Tom.</th><td>He isn’t Tom.</td></tr><tr><th scope=\"row\">She is not from England.</th><td>She isn’t from England.</td></tr></tbody></table></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Correct a name</h4><p>I’m not Tom. I’m Mina.</p><button type=\"button\" class=\"intro-audio\" data-text=\"I’m not Tom. I’m Mina.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>Correct a country</h4><p>She isn’t from England. She’s from Uzbekistan.</p><button type=\"button\" class=\"intro-audio\" data-text=\"She isn’t from England. She’s from Uzbekistan.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article></div><h3>3. Ask and answer</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Statement</th><th scope=\"col\">Question</th><th scope=\"col\">Short answer</th></tr></thead><tbody><tr><th scope=\"row\">You are Tom.</th><td>Are you Tom?</td><td>Yes, I am. / No, I’m not.</td></tr><tr><th scope=\"row\">He is from England.</th><td>Is he from England?</td><td>Yes, he is. / No, he isn’t.</td></tr><tr><th scope=\"row\">She is Mina.</th><td>Is she Mina?</td><td>Yes, she is. / No, she isn’t.</td></tr></tbody></table></div><div class=\"intro-callout\"><strong>Question word order</strong><p>Put am, is or are before the person in yes/no questions. With what and where, say the question word first: What is your name? Where are you from?</p></div><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Ask for a name</h4><p>What is your name? My name is Tom.</p><button type=\"button\" class=\"intro-audio\" data-text=\"What is your name? My name is Tom.\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;text&quot;:&quot;What is your name?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;text&quot;:&quot;My name is Tom.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article><article class=\"intro-card\"><h4>Ask for a country</h4><p>Where are you from? I’m from England.</p><button type=\"button\" class=\"intro-audio\" data-text=\"Where are you from? I’m from England.\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;text&quot;:&quot;Where are you from?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;text&quot;:&quot;I’m from England.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></article></div><h3>4. Real conversation</h3><div class=\"intro-profile\"><p>Tom: Hello! Are you Mina?</p><button type=\"button\" class=\"intro-audio\" data-text=\"Tom: Hello! Are you Mina?\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;text&quot;:&quot;Hello! Are you Mina?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Mina: Yes, I am. Are you Tom?</p><button type=\"button\" class=\"intro-audio\" data-text=\"Mina: Yes, I am. Are you Tom?\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;text&quot;:&quot;Yes, I am. Are you Tom?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Tom: Yes, I am. Where are you from?</p><button type=\"button\" class=\"intro-audio\" data-text=\"Tom: Yes, I am. Where are you from?\" data-turns=\"[{&quot;role&quot;:&quot;male&quot;,&quot;text&quot;:&quot;Yes, I am. Where are you from?&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Mina: I’m from Uzbekistan. Nice to meet you!</p><button type=\"button\" class=\"intro-audio\" data-text=\"Mina: I’m from Uzbekistan. Nice to meet you!\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;text&quot;:&quot;I’m from Uzbekistan. Nice to meet you!&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button></div><div class=\"intro-callout\"><strong>Speak without reading</strong><p>Play both roles. Change the names and countries. Ask one question and answer it with a partner or on your own.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>"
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
          "text": "Hi. I’m Leo.",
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
          "text": "No, I’m not. I’m Leo.",
          "role": "male"
        }
      ],
      "9": [
        {
          "text": "Hello, I’m Mina.",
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
          "text": "Good morning! Are you Sara?",
          "role": "male"
        },
        {
          "text": "No, I’m Emma. I’m from Poland.",
          "role": "female"
        }
      ],
      "16": [
        {
          "text": "Good morning! Are you Sara?",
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
          "text": "Hi. I’m Tom. I’m from England.",
          "role": "male"
        },
        {
          "text": "Hello, Tom. I’m Mina. I’m from Uzbekistan.",
          "role": "female"
        }
      ],
      "19": [
        {
          "text": "Hello! My name is Sam. Where are you from?",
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
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Listen for the key information: a name, country, day or number. You do not need to understand every word.</p><div class=\"intro-callout\"><strong>Listen → find → say</strong><p>First, listen without reading. Say the key word you hear. Listen again, then check the transcript. Repeat one complete sentence aloud.</p></div><h3>Warm-up: three short messages</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>A first meeting</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! My name is Sara. I’m from Poland.\" data-role=\"female\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Play message</button><details><summary>Show transcript</summary><p>Hello! My name is Sara. I’m from Poland.</p></details></article><article class=\"intro-card\"><h4>A name check</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Are you Tom? No, I’m not. I’m Ben.\" data-turns=\"[{&quot;role&quot;:&quot;female&quot;,&quot;text&quot;:&quot;Are you Tom?&quot;},{&quot;role&quot;:&quot;male&quot;,&quot;text&quot;:&quot;No, I’m not. I’m Ben.&quot;}]\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Play message</button><details><summary>Show transcript</summary><p>Are you Tom? No, I’m not. I’m Ben.</p></details></article><article class=\"intro-card\"><h4>A classroom message</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Good morning! It’s Tuesday. Listen, please.\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Play message</button><details><summary>Show transcript</summary><p>Good morning! It’s Tuesday. Listen, please.</p></details></article></div><h3>What to listen for</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>A person</h4><p>My name is … / I’m …</p><p>Listen for the name. Say: Her name is … or His name is …</p></article><article class=\"intro-card\"><h4>A place</h4><p>I’m from …</p><p>Listen for the country. Say: He’s from … or She’s from …</p></article><article class=\"intro-card\"><h4>A day or number</h4><p>Today is … / Number …</p><p>Listen for the day or number and repeat it.</p></article><article class=\"intro-card\"><h4>A polite reply</h4><p>Nice to meet you. / Can you repeat that, please?</p><p>Repeat the reply, then use it in your own conversation.</p></article></div><div class=\"intro-callout\"><strong>Audio practice</strong><p>The practice exercises match male and female characters to English voices available on your device. Normal speed and slow replay are available. Voice options lets you choose and preview voices. The transcript appears after answering. If audio is unavailable, check your device or try a supported browser before starting.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>"
  },
  "a1-intro-reading": {
    "questions": {},
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><p>Read short personal profiles, classroom messages and dialogues. Find key information, understand meaning and retell what you read.</p><div class=\"intro-callout\"><strong>Read → understand → retell</strong><p>Read the text quietly first. Find a name, place, day or other detail. Read it again if you need to. Then close the text and tell someone the key information.</p></div><h3>1. Read a profile</h3><div class=\"intro-profile\"><strong>Tom’s class profile</strong><p>Hi! I’m Tom. I’m from England. I’m a student. Today is Monday. Nice to meet you!</p><details><summary>Check key information</summary><dl><dt>Name</dt><dd>Tom</dd><dt>Country</dt><dd>England</dd><dt>Day</dt><dd>Monday</dd></dl></details></div><div class=\"intro-callout\"><strong>Say it in your own words</strong><p>What is his name? Where is he from? What day is it? Retell: His name is Tom. He’s from England. It’s Monday.</p></div><h3>2. Read a second profile</h3><div class=\"intro-profile\"><strong>A new classmate</strong><p>Hello! My name is Mina. I’m from Uzbekistan. I’m a student. My name is M-I-N-A. Nice to meet you!</p><details><summary>Check key information</summary><dl><dt>Name</dt><dd>Mina</dd><dt>Country</dt><dd>Uzbekistan</dd><dt>Role</dt><dd>Student</dd></dl></details></div><div class=\"intro-callout\"><strong>Compare</strong><p>Who is from England? Who is from Uzbekistan? Say two sentences about the students.</p></div><h3>3. Read a dialogue</h3><div class=\"intro-profile\"><p>Sara: Good morning! Are you Tom?</p><p>Ben: No, I’m not. I’m Ben.</p><p>Sara: Nice to meet you, Ben. Where are you from?</p><p>Ben: I’m from Spain. Nice to meet you, too!</p></div><div class=\"intro-callout\"><strong>From reading to speaking</strong><p>Who says Good morning? Who is from Spain? Once you understand the dialogue, read both roles aloud. Say the conversation again without the text, using a different name and country.</p></div><h3>4. Useful reading habits</h3><ul><li>Look for names and capital letters.</li><li>Look for from before a country.</li><li>Use the question to find the right part of the text.</li><li>Retell one or two key facts in simple English.</li></ul><p>The 20 reading questions are scored. Your retell and personal answers are oral practice, not automatically scored.</p><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>"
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
    "material": "<style>.intro-scope{color:#172033}.intro-scope h3{margin:24px 0 10px}.intro-scope p{margin:8px 0;line-height:1.55}.intro-scope ul{padding-left:22px}.intro-callout{padding:14px 18px;background:#eef2ff;border-left:4px solid #6366f1;border-radius:12px;margin:16px 0}.intro-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:12px 0 20px}.intro-card{padding:16px;background:#f8f7ff;border:1px solid #e4e1f1;border-radius:14px;min-width:0}.intro-card h4{margin:0 0 8px;color:#4338ca}.intro-card strong{color:#4338ca}.intro-audio{font:inherit;font-weight:650;font-size:13px;border:1px solid #ddd6fe;border-radius:9px;background:#eef2ff;color:#4338ca;padding:9px 13px;cursor:pointer;margin:8px 4px 0 0}.intro-audio:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}.intro-status{font-size:13px;color:#475569;min-height:1em}.intro-table{overflow-x:auto;margin:12px 0}.intro-table table{border-collapse:collapse;width:100%;text-align:left}.intro-table th,.intro-table td{border-bottom:1px solid #e2e8f0;padding:10px 12px}.intro-table th{color:#4338ca;background:#f5f3ff}.intro-profile{border:1px solid #dcd7f1;border-radius:14px;background:white;padding:16px;margin:12px 0}.intro-profile dt{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#64748b;font-weight:700}.intro-profile dd{margin:4px 0 12px;font-size:16px;font-weight:600}.intro-scope details{margin-top:12px}.intro-scope summary{cursor:pointer;color:#4338ca;font-weight:650}.intro-scope label{display:block;margin:10px 0}.intro-scope input[type=checkbox]{margin-right:8px}@media(max-width:600px){.intro-grid{grid-template-columns:1fr}.intro-table th,.intro-table td{padding:8px;font-size:14px}}</style><div class=\"intro-scope\"><details style=\"margin:12px 0;color:#4338ca\" ontoggle=\"if(this.open)window.FluentStepsIntroAudio.mountSettings(this)\"><summary style=\"cursor:pointer;font-weight:600\">Voice options</summary></details><p>Write simple words, clear sentences and a short introduction. Use written English to prepare for a conversation, then speak without your notes.</p><h3>1. Listen and spell</h3><div class=\"intro-grid\"><article class=\"intro-card\"><h4>Hello</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Hello\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Monday</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Monday\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>England</h4><button type=\"button\" class=\"intro-audio\" data-text=\"England\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Say it, look away, and write it from memory.</p></article><article class=\"intro-card\"><h4>Student</h4><button type=\"button\" class=\"intro-audio\" data-text=\"Student\" data-role=\"narrator\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen</button><p>Say it, look away, and write it from memory.</p></article></div><h3>2. Capital letters and punctuation</h3><div class=\"intro-table\"><table><thead><tr><th scope=\"col\">Check</th><th scope=\"col\">Example</th></tr></thead><tbody><tr><th scope=\"row\">Capital I</th><td>I am Tom.</td></tr><tr><th scope=\"row\">Name</th><td>My name is Mina.</td></tr><tr><th scope=\"row\">Country</th><td>I am from Uzbekistan.</td></tr><tr><th scope=\"row\">Day</th><td>Today is Monday.</td></tr><tr><th scope=\"row\">Full stop</th><td>I am a student.</td></tr><tr><th scope=\"row\">Question mark</th><td>Where are you from?</td></tr></tbody></table></div><div class=\"intro-callout\"><strong>Writing check</strong><p>The engine checks spelling and word order in the graded tasks; it does not score capitalisation or final punctuation. Check these yourself.</p></div><h3>3. From notes to sentences</h3><div class=\"intro-profile\"><dl><dt>Name</dt><dd>Tom</dd><dt>Country</dt><dd>England</dd><dt>Role</dt><dd>Student</dd></dl><p><strong>Model:</strong> Hello! I’m Tom. I’m from England. I’m a student. Nice to meet you!</p><button type=\"button\" class=\"intro-audio\" data-text=\"Hello! I’m Tom. I’m from England. I’m a student. Nice to meet you!\" data-role=\"male\" onclick=\"window.FluentStepsIntroAudio.playMaterial(this)\">Listen to model</button></div><div class=\"intro-callout\"><strong>Write → read aloud → speak</strong><p>Write your own introduction using real or invented details. Read it aloud once. Look away and introduce yourself again without reading.</p></div><h3>4. Self-check</h3><div class=\"intro-card\"><label><input type=\"checkbox\"> I used a greeting and a name.</label><label><input type=\"checkbox\"> I used am, is or are correctly.</label><label><input type=\"checkbox\"> I checked spelling, capital letters and punctuation.</label><label><input type=\"checkbox\"> I read my writing aloud and spoke without reading.</label><p>This checklist is for practice and is not saved.</p></div><div class=\"intro-callout\"><strong>How the lesson is scored</strong><p>Complete 20 tasks: 15 scored spelling, grammar and word-order exercises, followed by 5 independent writing tasks. Compare your last five responses with model answers. Those tasks are not automatically graded. Your account saves the scored result once all tasks are complete, not your personal written texts.</p></div><div class=\"intro-status\" role=\"status\" aria-live=\"polite\"></div></div>"
  }
};
for(const [id,p] of Object.entries(patches)){const l=window.FluentStepsLessons?.[id];if(!l)continue;l.material=p.material;for(const [i,turns] of Object.entries(p.questions)){if(l.questions[i])l.questions[i].voiceTurns=turns;}}
})();
