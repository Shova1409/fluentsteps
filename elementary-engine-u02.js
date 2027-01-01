/* =========================================
   FluentSteps — Interactive Lesson Engine
   Version 3.0 — Reading-to-speaking matching practice
   ========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    const params = new URLSearchParams(window.location.search);
    const lessonId = params.get("id") || "elementary-unit02-homework01";

    let lesson;
    const isAssessment = () => lesson?.assessmentMode === true || lessonId.endsWith("-assessment");
    let questions = [];
    let currentIndex = 0;
    let score = 0;
    let answered = false;
    let selectedAnswer = "";
    let answerHistory = [];
    let sentenceWords = [];
    let mediaRecorder = null;
    let recordingStream = null;
    let recordingUrl = null;
    let recordingSession = 0;

    let speechRun = 0;
    let studentId = null;
    let resultsShown = false;
    let savingProgress = false;
    let checkingEligibility = false;
    let attemptId = null;
    let submissionPending = false;

    /* =====================================
       UTILITIES
       ===================================== */

    function normalize(value) {
        return String(value ?? "")
            .toLowerCase()
            .trim()
            .replace(/[’‘]/g, "'")
            .replace(/[.!?]+$/, "")
            .replace(/\s+/g, " ");
    }

    function shuffle(items) {

        const result = [...items];

        for (let i = result.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [result[i], result[j]] =
                [result[j], result[i]];

        }

        return result;

    }

    function createElement(tag, className, text) {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;

    }

    function createButton(text, className, action) {

        const button = createElement(
            "button",
            className,
            text
        );

        button.type = "button";
        button.addEventListener("click", action);

        return button;

    }

    function showSection(sectionId) {

        [
            "loading",
            "learning-material",
            "quiz",
            "results",
            "error-message"
        ].forEach(id => {

            $(id).hidden = id !== sectionId;

        });

    }

    function showError(message, locked = false) {
        const panel = $("error-message");
        const heading = panel.querySelector("h1,h2,h3");
        if (heading) heading.textContent = locked ? "Assessment locked" : "Lesson unavailable";
        if (isAssessment() && lesson) {
            const link = panel.querySelector("a");
            if (link) { link.href = lesson.backLink || "elementary-unit02.html"; link.textContent = "Return to unit"; }
        }

        $("error-description").textContent = message;
        showSection("error-message");

    }

    function scrollToTop() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    /* =====================================
       AUTHENTICATION
       ===================================== */

    async function initialiseApplication() {

        showSection("loading");

        try {

            if (!window.supabaseClient) {

                throw new Error(
                    "Supabase client is not available."
                );

            }

            const { data, error } =
                await window.supabaseClient.auth.getUser();

            if (error || !data?.user) {

                window.location.replace("login.html");
                return;

            }

            studentId = data.user.id;

            loadLesson();

        } catch (error) {

            console.error(
                "Application initialisation failed.",
                error
            );

            showError(
                "Unable to connect to FluentSteps. Please refresh the page and try again."
            );

        }

    }

    /* =====================================
       LESSON LOADING
       ===================================== */

    function loadLesson() {

        const database = window.FluentStepsLessons;

        if (!database || !database[lessonId]) {

            showError(
                "This lesson is not available yet."
            );

            return;

        }

        lesson = database[lessonId];

        if (!Array.isArray(lesson.questions) ||
            lesson.questions.length === 0) {

            showError(
                "This lesson does not contain any exercises."
            );

            return;

        }

        document.title =
            `${lesson.title} | FluentSteps`;

        $("lesson-title").textContent =
            lesson.title;

        $("lesson-description").textContent =
            lesson.description || "";

        $("lesson-label").textContent =
            `${lesson.level} · ${lesson.unit} · ${lesson.skill}`;

        $("back-link").href =
            lesson.backLink || "elementary-unit02.html";

        $("return-to-unit").href =
            lesson.backLink || "elementary-unit02.html";

        if (lesson.material) {

            $("material-title").textContent =
                lesson.materialTitle || "Learn";

            // Only use trusted, developer-written lesson HTML.
            $("material-content").innerHTML =
                lesson.material;

            showSection("learning-material");

        } else {

            startLesson();

        }

    }

    /* =====================================
       START LESSON
       ===================================== */

    async function startLesson() {

        if (savingProgress || checkingEligibility) return;

        if (isAssessment()) {
            checkingEligibility = true;
            showSection("loading");
            try {
                const client = window.supabaseClient;
                const { data: identity, error: identityError } = await client.auth.getUser();
                if (identityError || identity?.user?.id !== studentId) {
                    window.location.replace("login.html");
                    return;
                }
                const unit = lessonId.replace(/-assessment$/, "");
                const required = ["vocabulary", "grammar", "listening", "reading", "speaking", "writing"]
                    .map(skill => `${unit}-${skill}`);
                const { data, error } = await client.from("lesson_progress")
                    .select("lesson_id").eq("user_id", studentId)
                    .eq("completed", true).in("lesson_id", required);
                if (error || !Array.isArray(data)) throw new Error("Eligibility check failed");
                const { data: sessionData, error: sessionError } = await client.auth.getSession();
                if (sessionError || sessionData?.session?.user?.id !== studentId) {
                    window.location.replace("login.html");
                    return;
                }
                const completed = new Set(data.map(row => row.lesson_id));
                const missing = required.filter(id => !completed.has(id));
                if (missing.length) {
                    showError(`Assessment locked: ${6 - missing.length}/6 skill modules completed. Complete ${missing.map(id => id.slice(unit.length + 1)).join(", ")} before starting the final assessment.`, true);
                    return;
                }
            } catch (error) {
                console.error("Assessment eligibility check failed", error);
                showError("Unable to verify assessment eligibility. Please refresh and try again. Your saved progress has not been changed.");
                return;
            } finally {
                checkingEligibility = false;
            }
        }

        attemptId = isAssessment() ? crypto.randomUUID() : null;
        submissionPending = false;
        stopRecording();

        questions = !isAssessment() && lesson.shuffleQuestions
            ? shuffle(lesson.questions)
            : [...lesson.questions];

        currentIndex = 0;
        score = 0;
        answered = false;
        selectedAnswer = "";
        answerHistory = [];
        sentenceWords = [];
        resultsShown = false;

        $("restart-lesson").disabled = false;

        showSection("quiz");
        renderQuestion();
        scrollToTop();

    }

    /* =====================================
       DISPLAY QUESTION
       ===================================== */

    function renderQuestion() {
        $("question-media").querySelectorAll("audio").forEach(a=>{a.pause();}); $("question-content").querySelectorAll("audio").forEach(a=>{a.pause();});

        stopRecording();

        if (currentIndex >= questions.length) {

            showResults();
            return;

        }

        const question = questions[currentIndex];

        answered = false;
        selectedAnswer = "";
        sentenceWords = [];

        $("question-counter").textContent =
            `Question ${currentIndex + 1} of ${questions.length}`;

        $("score").textContent = isAssessment() ? `Completed: ${answerHistory.length}/${questions.length}` : questions.every(q => q.type === "speaking" || q.type === "writing")
            ? `Tasks completed: ${answerHistory.length}/${questions.length}`
            : `Score: ${score}`;

        $("progress-bar").style.width =
            `${currentIndex / questions.length * 100}%`;

        $("question-text").textContent =
            question.question || "";

        $("exercise-instructions").textContent =
            question.instructions || "";

        $("question-media").replaceChildren();
        $("question-content").replaceChildren();
        $("answer-area").replaceChildren();

        $("feedback").textContent = "";
        $("feedback").className = "";

        $("next-question").disabled = true;

        $("next-question").textContent =
            currentIndex === questions.length - 1
                ? (isAssessment() ? "Submit assessment →" : "See results →")
                : "Next question →";

        $("check-answer").hidden = true;
        $("check-answer").disabled = false;
        $("check-answer").textContent = isAssessment() ? "Submit answer" : "Check answer";

        renderMedia(question);

        if (question.passage) {

            const passage = createElement(
                "div",
                "reading-passage",
                question.passage
            );
            if (question.passageFormat === "lines") passage.style.whiteSpace = "pre-line";
            if (question.passageTitle) {
                const details = createElement("details", "reading-article-toggle");
                details.open = question.passageOpen === true;
                details.append(createElement("summary", "", "Read article: " + question.passageTitle), passage);
                if (question.passageAudio) {
                    const caption = createElement("p", "audio-feedback", "Listen to the article");
                    const player = document.createElement("audio");
                    player.src = question.passageAudio; player.controls = true; player.preload = "none";
                    player.setAttribute("aria-label", "Listen to the article");
                    const normal = createButton("Normal", "audio-button", () => {player.playbackRate=1;player.play().catch(()=>{caption.textContent="The article recording is unavailable. Please contact your teacher.";});});
                    const slow = createButton("Slow (0.85×)", "audio-button", () => {player.playbackRate=.85;player.play().catch(()=>{caption.textContent="The article recording is unavailable. Please contact your teacher.";});});
                    player.addEventListener("error", () => {caption.textContent="The article recording is unavailable. Please contact your teacher.";});
                    details.append(caption,player,normal,slow);
                }
                $("question-content").appendChild(details);
            } else $("question-content").appendChild(passage);

        }

        switch (question.type) {

            case "multiple-choice":
            case "picture":
            case "true-false":
                renderMultipleChoice(question);
                break;

            case "listening":
                if (question.inputMode === "text") renderTextInput(question);
                else renderMultipleChoice(question);
                break;

            case "fill-blank":
            case "text-input":
                renderTextInput(question);
                break;

            case "matching":
                renderMatching(question);
                break;

            case "sentence-building":
                renderSentenceBuilding(question);
                break;

            case "writing":
                renderWriting(question);
                break;

            case "speaking":
                renderSpeaking(question);
                break;

            default:

                showError(
                    "Unsupported exercise type: " +
                    question.type
                );

        }

    }

    /* =====================================
       IMAGES AND AUDIO
       ===================================== */

    function transcriptFor(question) {
        if (Array.isArray(question.voiceTurns) &&
            question.voiceTurns.length > 0 &&
            question.voiceTurns.every(turn => turn.speaker && turn.text)) {
            return question.voiceTurns.map(turn => turn.speaker + ": " + turn.text).join("\n");
        }
        return question.dialogue?.join("\n") || question.audioText || "";
    }

    function renderMedia(question) {

        const media = $("question-media");

        if (question.emoji) {

            media.appendChild(
                createElement(
                    "div",
                    "question-emoji",
                    question.emoji
                )
            );

        }

        if (question.image) {

            const image = document.createElement("img");

            image.src = question.image;
            image.alt =
                question.imageAlt || "Exercise picture";

            media.appendChild(image);

        }

        if (question.audioFile) {

            const audio = document.createElement("audio");

            audio.src = question.audioFile;
            audio.controls = true;
            audio.preload = "none";
            audio.setAttribute("aria-label","Recorded listening");
            const status = createElement("p","audio-feedback");
            status.setAttribute("role","status");
            audio.addEventListener("error",()=>{status.textContent="The recorded listening is unavailable. Please refresh or contact your teacher; do not guess.";});
            const slow = createButton("Slow (0.85×)", "audio-button", ()=>{audio.playbackRate=.85;audio.play().catch(()=>{status.textContent="Audio could not play. Please retry.";});});
            const normal = createButton("Normal", "audio-button", ()=>{audio.playbackRate=1;audio.play().catch(()=>{status.textContent="Audio could not play. Please retry.";});});

            media.appendChild(audio);
            media.appendChild(slow); media.appendChild(normal); media.appendChild(status);

        }

    }


    function renderMultipleChoice(question) {

        const options = question.type === "true-false"
            ? ["True", "False"]
            : shuffle(question.options || []);

        if (isAssessment()) {
            $("check-answer").hidden = false;
            $("check-answer").disabled = true;
        }
        options.forEach(option => {

            const button = createButton(
                option,
                "answer-option",
                () => {

                    if (answered) return;

                    selectedAnswer = option;

                    if (isAssessment()) {
                        $("answer-area").querySelectorAll("button").forEach(b => {
                            const selected = b.dataset.answer === option;
                            b.setAttribute("aria-pressed", String(selected));
                            b.style.outline = selected ? "2px solid #4f46e5" : "";
                        });
                        $("check-answer").disabled = false;
                    } else checkAnswer();

                }
            );

            button.dataset.answer = option;
            const picture = question.optionImages?.[option];
            if (picture) {
                button.textContent = "";
                button.setAttribute("aria-label", option);
                const image = document.createElement("img");
                image.src = picture;
                image.alt = option;
                image.style.cssText = "width:100%;max-width:180px;aspect-ratio:4/3;object-fit:contain;display:block;margin:auto;border-radius:10px";
                image.onerror = () => { button.textContent = option; };
                button.appendChild(image);
            }
            $("answer-area").appendChild(button);

        });

    }

    /* =====================================
       TEXT INPUT
       ===================================== */

    function renderTextInput(question) {

        const input = document.createElement("input");

        input.type = "text";
        input.className = "text-answer";
        input.placeholder = "Type your answer here...";
        input.autocomplete = "off";
        input.spellcheck = false;

        input.setAttribute(
            "aria-label",
            "Your answer"
        );

        input.addEventListener("input", () => {

            selectedAnswer = input.value;

            $("check-answer").disabled =
                !selectedAnswer.trim();

        });

        input.addEventListener("keydown", event => {

            if (event.key === "Enter" &&
                selectedAnswer.trim() &&
                !answered) {

                checkAnswer();

            }

        });

        $("answer-area").appendChild(input);

        $("check-answer").hidden = false;
        $("check-answer").disabled = true;

    }

    /* =====================================
       SENTENCE BUILDING
       ===================================== */


    function renderMatching(question) {
        const choices = shuffle(question.matches.map(pair => pair.value));
        const values = question.matches.map(() => "");
        const grid = createElement("div", "matching-grid");
        const check = $("check-answer");
        const status = createElement("p", "matching-status", "Match every item before checking.");
        status.setAttribute("role", "status");
        question.matches.forEach((pair, index) => {
            const row = createElement("label", "matching-row");
            const label = createElement("span", "", pair.label);
            const select = createElement("select", "matching-select");
            select.setAttribute("aria-label", "Match " + pair.label);
            const placeholder = createElement("option", "", "Choose a match");
            placeholder.value = "";
            select.appendChild(placeholder);
            choices.forEach(value => {
                const option = createElement("option", "", value);
                option.value = value;
                select.appendChild(option);
            });
            select.value = "";
            select.addEventListener("change", () => {
                if (answered) return;
                values[index] = select.value;
                const complete = values.every(Boolean);
                const unique = new Set(values).size === values.length;
                selectedAnswer = complete && unique ? question.matches.map((p, i) => p.label + ": " + values[i]).join(" | ") : "";
                check.disabled = !(complete && unique);
                status.textContent = complete && !unique ? "Use each match only once." : complete ? "All items matched. Check your answer." : "Match every item before checking.";
            });
            row.append(label, select);
            grid.appendChild(row);
        });
        $("answer-area").append(grid, status);
        check.hidden = false;
        check.disabled = true;
    }

    function renderSentenceBuilding(question) {

        const sentenceArea =
            createElement("div", "sentence-area");

        const wordBank =
            createElement("div", "word-bank");

        const words = shuffle(question.words || []);

        words.forEach((word, index) => {

            const button = createButton(
                word,
                "word-button",
                () => {

                    if (answered) return;

                    sentenceWords.push({
                        word,
                        index,
                        button
                    });

                    button.disabled = true;

                    updateSentence();

                }
            );

            wordBank.appendChild(button);

        });

        function updateSentence() {

            sentenceArea.replaceChildren();

            sentenceWords.forEach((item, index) => {

                const button = createButton(
                    item.word,
                    "word-button",
                    () => {

                        if (answered) return;

                        item.button.disabled = false;

                        sentenceWords.splice(index, 1);

                        updateSentence();

                    }
                );

                sentenceArea.appendChild(button);

            });

            selectedAnswer = sentenceWords
                .map(item => item.word)
                .join(" ");

            $("check-answer").disabled =
                sentenceWords.length === 0;

        }

        const resetButton = createButton(
            "Clear sentence",
            "secondary-button",
            () => {

                if (answered) return;

                sentenceWords.forEach(item => {

                    item.button.disabled = false;

                });

                sentenceWords = [];

                updateSentence();

            }
        );

        $("answer-area").append(
            sentenceArea,
            wordBank,
            resetButton
        );

        $("check-answer").hidden = false;
        $("check-answer").disabled = true;

    }

    /* =====================================
       WRITING
       ===================================== */

    function renderWriting(question) {

        const textarea = document.createElement("textarea");

        textarea.placeholder =
            "Write your answer here...";

        textarea.setAttribute(
            "aria-label",
            "Your written answer"
        );

        const wordCounter =
            createElement("p", "", "Words: 0");

        textarea.addEventListener("input", () => {

            selectedAnswer = textarea.value;

            const wordCount = textarea.value
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .length;

            wordCounter.textContent =
                `Words: ${wordCount}`;

            $("check-answer").disabled =
                wordCount < (question.minWords || 1);

        });

        $("answer-area").append(
            textarea,
            wordCounter
        );

        $("check-answer").hidden = false;
        $("check-answer").disabled = true;
        $("check-answer").textContent =
            isAssessment() ? "Submit writing" : "Compare with model answer";

    }

    /* =====================================
       SPEAKING
       ===================================== */

    function renderSpeaking(question) {

        const instruction = createElement(
            "p",
            "",
            "Say your answer aloud. You can record yourself or practise without recording."
        );

        const recordButton = createButton(
            "🎙 Start recording",
            "record-button",
            () => toggleRecording(recordButton)
        );

        $("answer-area").append(
            instruction,
            recordButton
        );

        $("check-answer").hidden = false;
        $("check-answer").textContent =
            "I have finished speaking";

    }

    async function toggleRecording(button) {

        if (mediaRecorder &&
            mediaRecorder.state === "recording") {

            mediaRecorder.stop();
            button.textContent = "🎙 Record again";
            button.classList.remove("recording");

            return;

        }

        if (!navigator.mediaDevices?.getUserMedia ||
            !window.MediaRecorder) {

            showFeedback(
                "Voice recording is unavailable. You can still practise speaking aloud.",
                "info"
            );

            return;

        }

        const session = ++recordingSession;

        button.disabled = true;

        try {

            const stream =
                await navigator.mediaDevices.getUserMedia({
                    audio: true
                });

            if (session !== recordingSession || answered) {

                stream.getTracks().forEach(track => track.stop());
                return;

            }

            recordingStream = stream;

            const recorder =
                new MediaRecorder(stream);

            mediaRecorder = recorder;

            const chunks = [];

            recorder.ondataavailable = event => {

                if (event.data.size > 0) {
                    chunks.push(event.data);
                }

            };

            recorder.onstop = () => {

                stream.getTracks().forEach(
                    track => track.stop()
                );

                if (session !== recordingSession) return;

                const blob = new Blob(chunks, {
                    type: recorder.mimeType
                });

                if (recordingUrl) {
                    URL.revokeObjectURL(recordingUrl);
                }

                recordingUrl = URL.createObjectURL(blob);

                const oldAudio =
                    $("answer-area").querySelector("audio");

                if (oldAudio) oldAudio.remove();

                const audio =
                    document.createElement("audio");

                audio.controls = true;
                audio.src = recordingUrl;

                $("answer-area").appendChild(audio);

            };

            recorder.start();

            button.textContent = "⏹ Stop recording";
            button.classList.add("recording");

        } catch (error) {

            if (session === recordingSession) {

                stopRecording();

                showFeedback(
                    "Recording could not start. Check your microphone permissions.",
                    "info"
                );

            }

        } finally {

            if (button.isConnected && !answered) {
                button.disabled = false;
            }

        }

    }

    function stopRecording() {

        recordingSession++;

        if (mediaRecorder &&
            mediaRecorder.state !== "inactive") {

            mediaRecorder.stop();

        }

        if (recordingStream) {

            recordingStream.getTracks().forEach(
                track => track.stop()
            );

        }

        if (recordingUrl) {

            URL.revokeObjectURL(recordingUrl);
            recordingUrl = null;

        }

        mediaRecorder = null;
        recordingStream = null;

        speechRun++;
        $("question-media").querySelectorAll("audio").forEach(a=>a.pause());

    }

    /* =====================================
       ANSWER CHECKING
       ===================================== */

    function checkAnswer() {

        if (answered || resultsShown) return;

        const question = questions[currentIndex];

        if (!question) return;

        const openEnded =
            question.type === "writing" ||
            question.type === "speaking";

        if (!openEnded && !selectedAnswer.trim()) return;

        if (question.type === "writing" &&
            selectedAnswer.trim().split(/\s+/)
                .filter(Boolean).length <
                (question.minWords || 1)) return;

        if (question.type === "speaking") {

            if (mediaRecorder &&
                mediaRecorder.state === "recording") {

                mediaRecorder.stop();

            }

            selectedAnswer = "Speaking practice completed";

        }

        answered = true;

        const acceptedAnswers =
            Array.isArray(question.answer)
                ? question.answer
                : [question.answer];

        const correct = !isAssessment() && !openEnded &&
            acceptedAnswers.some(answer =>
                normalize(answer) ===
                normalize(selectedAnswer)
            );

        const expectedAnswer = openEnded
            ? question.modelAnswer || "Self-assessment"
            : acceptedAnswers.join(" / ");

        if (correct) {
            score++;
        }

        answerHistory.push({

            questionId: currentIndex + 1,
            section: question.instructions || "",
            question: question.question,
            image: question.image,
            imageAlt: question.imageAlt,
            optionImages: question.optionImages,
            passage: question.passage,
            userAnswer: selectedAnswer,
            correctAnswer: expectedAnswer,
            correct,
            openEnded,
            explanation: question.explanation || "",
            transcript: question.type === "listening" && question.transcriptAfterAnswer !== false ? transcriptFor(question) : ""

        });

        if (isAssessment()) {
            showFeedback("Response recorded. Continue to the next question.", "info");
        } else if (openEnded) {

            showFeedback(
                "Model answer: " + expectedAnswer +
                (question.explanation
                    ? " — " + question.explanation
                    : ""),
                "info"
            );

        } else if (correct) {

            showFeedback(
                "✓ Correct! " +
                (question.explanation || ""),
                "correct"
            );

        } else {

            showFeedback(
                "Not quite. Correct answer: " +
                expectedAnswer + ". " +
                (question.explanation || ""),
                "incorrect"
            );

        }

        $("answer-area")
            .querySelectorAll("button")
            .forEach(button => {

                button.disabled = true;

                if (!isAssessment() && button.classList.contains(
                    "answer-option"
                )) {

                    const isCorrect = acceptedAnswers.some(
                        answer =>
                            normalize(answer) ===
                            normalize(button.dataset.answer ?? button.textContent)
                    );

                    if (isCorrect) {

                        button.classList.add("correct");

                    } else if (
                        normalize(button.dataset.answer ?? button.textContent) ===
                        normalize(selectedAnswer)
                    ) {

                        button.classList.add("incorrect");

                    }

                }

            });

        $("answer-area")
            .querySelectorAll("input, textarea, select")
            .forEach(input => input.disabled = true);

        if (!isAssessment() && question.type === "listening" && question.transcriptAfterAnswer !== false && (question.audioText || question.dialogue)) {
            const transcript = createElement("div", "reading-passage");
            transcript.append(createElement("strong", "", "Audio transcript"),
                createElement("p", "", transcriptFor(question)));
            transcript.style.whiteSpace = "pre-line";
            $("question-content").appendChild(transcript);
        }

        $("score").textContent = isAssessment() ? `Completed: ${answerHistory.length}/${questions.length}` : questions.every(q => q.type === "speaking" || q.type === "writing")
            ? `Tasks completed: ${answerHistory.length}/${questions.length}`
            : `Score: ${score}`;

        $("progress-bar").style.width =
            `${(currentIndex + 1) / questions.length * 100}%`;

        $("check-answer").disabled = true;
        $("next-question").disabled = false;

    }

    function showFeedback(message, type) {

        $("feedback").textContent = message;
        $("feedback").className = type;

    }

    /* =====================================
       RESULTS
       ===================================== */

    async function showResults() {
        if (resultsShown) return;
        resultsShown = true;
        stopRecording();
        if (isAssessment()) {
            await submitAssessment();
            return;
        }
        displayResults();
    }

    function displayResults(verified = null, savedProgress = null) {

        const gradedQuestions =
            answerHistory.filter(
                item => !item.openEnded
            ).length;

        const practiceQuestions =
            answerHistory.filter(
                item => item.openEnded
            ).length;

        const percentage = gradedQuestions > 0
            ? (isAssessment() ? score / gradedQuestions * 100 : Math.round(score / gradedQuestions * 100))
            : null;

        let message;
        let passed = false;

        if (isAssessment()) {
            const threshold = lesson.passingPercentage || 80;
            const complete = gradedQuestions === 40 && practiceQuestions === 10;
            passed = complete && score * 100 >= threshold * gradedQuestions;
            message = passed ? "Assessment passed! Congratulations!" : "Assessment not passed. Review your answers and try again.";
        } else if (percentage === null) {

            message = "Well done! You completed your practice.";

        } else if (percentage === 100) {

            message = "Excellent! Perfect score!";

        } else if (percentage >= 80) {

            message = "Great work! Keep it up!";

        } else if (percentage >= 60) {

            message = "Good progress! Review your mistakes.";

        } else {

            message = "Keep practising. Every step counts!";

        }

        $("result-message").textContent = message;

        $("final-score").textContent =
            gradedQuestions > 0
                ? `${score} / ${gradedQuestions}`
                : "✓";

        $("result-percentage").textContent =
            percentage === null
                ? `${practiceQuestions} practice tasks completed`
                : `${isAssessment() ? Number(percentage.toFixed(2)) : percentage}%` +
                    (practiceQuestions > 0
                        ? ` · ${practiceQuestions} practice tasks completed`
                        : "");

        renderReview();
        if (isAssessment()) {
            const color = passed ? "#15803d" : "#b91c1c";
            const result = $("results");
            const heading = Array.from(result.querySelectorAll("h1,h2,h3")).find(el => ["Lesson completed!", "Assessment passed!", "Assessment not passed", "Submission not confirmed"].includes(el.textContent.trim()));
            if (heading) {
                heading.textContent = passed ? "Assessment passed!" : "Assessment not passed";
                heading.style.color = color;
            }
            // Locate the existing trophy without relying on an unknown CSS class.
            const trophy = Array.from(result.querySelectorAll("*" )).find(el => el.childElementCount === 0 && ["🏆", "🎯"].includes(el.textContent.trim()));
            if (trophy) {
                trophy.textContent = passed ? "🏆" : "🎯";
                trophy.style.backgroundColor = passed ? "#dcfce7" : "#fee2e2";
            }
            ["result-message", "final-score", "result-percentage"].forEach(id => {
                $(id).style.color = color;
            });
            $("restart-lesson").textContent = "Retake assessment";
            $("return-to-unit").textContent = "Return to unit";
            const summary = createElement("div", "reading-passage");
            summary.appendChild(createElement("h3", "", "Assessment breakdown"));
            ["Vocabulary", "Grammar", "Listening", "Reading", "Speaking", "Writing"].forEach((name, i) => {
                const items = answerHistory.filter(a => a.section.startsWith(`Part ${i+1} of 6`));
                const count = items.filter(a => a.correct).length;
                const row = createElement("p", "", `${name}: ${i < 4 ? `${count}/${items.length} correct` : `${items.length}/5 tasks completed (self-assessed)`}`);
                row.style.color = (i < 4 ? items.length > 0 && count * 100 >= 80 * items.length : items.length === 5) ? "#15803d" : "#b91c1c";
                row.style.fontWeight = "600";
                summary.appendChild(row);
            });
            $("answer-review").prepend(summary);
        }

        showSection("results");

        scrollToTop();

        if (verified) {
            $("result-message").textContent += " — Verified result saved to your account.";
            if (!passed && savedProgress?.passed === true) {
                const note = createElement("p", "", "Your previously earned passing status is preserved.");
                note.style.color = "#15803d";
                $("answer-review").prepend(note);
            }
        } else if (!isAssessment()) {
            saveProgress(percentage, gradedQuestions, practiceQuestions);
        }

    }

    /* =====================================
       ANSWER REVIEW
       ===================================== */

    function renderReview() {

        const review = $("answer-review");

        review.replaceChildren();

        review.appendChild(
            createElement("h3", "", "Answer review")
        );

        const reviewedPassages = new Set();
        answerHistory.forEach((item, index) => {

            const status = item.openEnded
                ? ""
                : item.correct
                    ? "correct"
                    : "incorrect";

            const card = createElement(
                "div",
                `review-item ${status}`
            );

            const title = createElement(
                "strong",
                "",
                `${index + 1}. ${item.question || "Exercise"}`
            );

            const userAnswer = createElement(
                "p",
                "",
                `Your answer: ${item.userAnswer || "—"}`
            );

            const correctAnswer = createElement(
                "p",
                "",
                `${item.openEnded ? "Model answer" : "Correct answer"}: ${item.correctAnswer}`
            );

            card.appendChild(title);
            function addReviewImage(src, alt) {
                if (!src) return;
                const img = document.createElement("img");
                img.src = src;
                img.alt = alt || "Exercise picture";
                img.loading = "lazy";
                img.style.cssText = "display:block;width:100%;max-width:220px;height:auto;border-radius:10px;margin:12px 0";
                card.appendChild(img);
            }
            addReviewImage(item.image, item.imageAlt);
            if (item.passage && !reviewedPassages.has(item.passage)) {
                reviewedPassages.add(item.passage);
                const article = createElement("details", "reading-article-toggle");
                const passage = createElement("div", "reading-passage", item.passage);
                passage.style.whiteSpace = "pre-line";
                article.append(createElement("summary", "", "Review reading text"), passage);
                card.appendChild(article);
            }
            card.appendChild(userAnswer);
            addReviewImage(item.optionImages?.[item.userAnswer], item.userAnswer);
            card.appendChild(correctAnswer);
            if (!item.openEnded && item.correctAnswer !== item.userAnswer) {
                addReviewImage(item.optionImages?.[item.correctAnswer], item.correctAnswer);
            }

            if (item.explanation) {

                card.appendChild(
                    createElement(
                        "p",
                        "",
                        item.explanation
                    )
                );

            }

            if (item.transcript) card.appendChild(createElement("p", "", "Transcript: " + item.transcript));
            review.appendChild(card);

        });

    }

    /* =====================================
       SAVE STUDENT PROGRESS TO SUPABASE
       ===================================== */

    async function submitAssessment() {
        if (savingProgress) return;
        submissionPending = true;
        savingProgress = true;
        $("restart-lesson").disabled = true;
        $("result-message").textContent = "Submitting your assessment for server grading…";
        $("final-score").textContent = "—";
        $("result-percentage").textContent = "Awaiting verified result";
        $("answer-review").replaceChildren();
        const heading = Array.from($("results").querySelectorAll("h1,h2,h3")).find(el => ["Lesson completed!", "Assessment passed!", "Assessment not passed", "Submission not confirmed"].includes(el.textContent.trim()));
        if (heading) { heading.textContent = "Lesson completed!"; heading.style.color = ""; }
        ["result-message", "final-score", "result-percentage"].forEach(id => $(id).style.color = "");
        showSection("results");
        scrollToTop();
        try {
            if (answerHistory.length !== 50 || questions.length !== 50) throw new Error("Incomplete assessment");
            const client = window.supabaseClient;
            const { data: u, error: ue } = await client.auth.getUser();
            if (ue || u?.user?.id !== studentId) throw new Error("Student session changed");
            const { data: sd, error: se } = await client.auth.getSession();
            const session = sd?.session;
            if (se || !session?.access_token || session.user?.id !== studentId) throw new Error("Invalid session");
            const { data, error } = await client.functions.invoke("save-progress", {
                headers: { Authorization: `Bearer ${session.access_token}` },
                body: { lessonId, assessmentType: "assessment", assessmentVersion: lesson.assessmentVersion || "1", attemptId,
                    responses: answerHistory.map(a => ({ questionId: a.questionId, answer: a.userAnswer })) }
            });
            if (error) throw error;
            const r = data?.result;
            if (data?.assessmentType !== "assessment" || !data.progress || !r ||
                !Number.isInteger(r.score) || r.score < 0 || r.score > 40 ||
                r.totalQuestions !== 40 || r.practiceTasks !== 10 ||
                r.percentage !== r.score * 2.5 || r.attemptPassed !== (r.score >= 32) ||
                !Array.isArray(r.review) || r.review.length !== 40) throw new Error("Invalid verified result");
            const review = new Map(r.review.map(a => [a.questionId, a]));
            if (review.size !== 40 || answerHistory.filter(a => !a.openEnded).some(a => {
                const v = review.get(a.questionId);
                return !v || typeof v.correct !== "boolean" || typeof v.correctAnswer !== "string";
            })) throw new Error("Invalid answer review");
            if (r.review.filter(a => a.correct).length !== r.score) throw new Error("Inconsistent score");
            for (const a of answerHistory) {
                if (!a.openEnded) {
                    const v = review.get(a.questionId);
                    a.correct = v.correct;
                    a.correctAnswer = v.correctAnswer;
                }
            }
            score = r.score;
            submissionPending = false;
            displayResults(r, data.progress);
        } catch (error) {
            console.error("Assessment submission could not be confirmed", error);
            const status = error?.context?.status;
            let detail = "The result could not be confirmed. Check your connection and retry submission without repeating the assessment.";
            if (status === 401 || ["Student session changed", "Invalid session"].includes(error?.message)) detail = "Your session could not be verified. Sign in again and check your unit dashboard.";
            else if (status === 403) detail = "Assessment submission was refused. Check that you are signed into the correct account and have completed all six modules.";
            else if (status === 400) detail = "The server rejected the assessment submission. Please contact your teacher before retaking.";
            else if (status === 429) detail = "Too many requests. Wait before retrying submission.";
            else if (status >= 500) detail = "The assessment service is temporarily unavailable. Retry submission later.";
            const heading = Array.from($("results").querySelectorAll("h1,h2,h3")).find(el => ["Lesson completed!", "Assessment passed!", "Assessment not passed", "Submission not confirmed"].includes(el.textContent.trim()));
            if (heading) { heading.textContent = "Submission not confirmed"; heading.style.color = "#b91c1c"; }
            $("result-message").textContent = detail;
            $("final-score").textContent = "—";
            $("result-percentage").textContent = "No verified result available";
            $("answer-review").replaceChildren();
            $("restart-lesson").textContent = "Retry submission";
        } finally {
            savingProgress = false;
            $("restart-lesson").disabled = false;
        }
    }

    async function saveProgress(percentage, total, practiceTasks) {

        if (savingProgress) return;

        const resultMessage = $("result-message");
        const originalMessage = resultMessage.textContent;

        const isPractice = total === 0 && percentage === null;

        if ((isAssessment() && (total !== 40 || practiceTasks !== 10)) ||
            answerHistory.length !== questions.length ||
            (isPractice && practiceTasks !== questions.length)) {
            resultMessage.textContent = originalMessage +
                " Progress not saved: the lesson is incomplete.";
            return;
        }

        if (isAssessment()) {
            resultMessage.textContent = originalMessage + " — Test mode: assessment results are not saved yet.";
            return;
        }

        savingProgress = true;
        $("restart-lesson").disabled = true;

        const result = isPractice
            ? { lessonId, assessmentType: "practice", practiceTasks }
            : { lessonId, assessmentType: "graded", score, totalQuestions: total };

        resultMessage.textContent =
            originalMessage + " Saving your progress...";

        try {

            if (!window.supabaseClient) {

                throw new Error(
                    "Supabase client is unavailable."
                );

            }

            const { data: userData, error: userError } =
                await window.supabaseClient.auth.getUser();

            if (userError || !userData?.user) {

                throw new Error(
                    "Student session is unavailable."
                );

            }

            if (userData.user.id !== studentId) {

                throw new Error(
                    "The student account has changed."
                );

            }

            const { data: sessionData, error: sessionError } =
                await window.supabaseClient.auth.getSession();

            const session = sessionData?.session;

            if (sessionError ||
                !session?.access_token ||
                session.user?.id !== studentId) {

                throw new Error(
                    "Student session could not be verified."
                );

            }

            const { data, error } =
                await window.supabaseClient.functions.invoke(
                    "save-progress",
                    {

                        headers: {

                            Authorization:
                                `Bearer ${session.access_token}`

                        },

                        body: result

                    }
                );

            if (error) throw error;

            if (!data?.progress || data.assessmentType !== result.assessmentType) {

                throw new Error(
                    "Progress save could not be confirmed."
                );

            }

            resultMessage.textContent =
                originalMessage + (isPractice
                ? " ✓ Practice completion saved to your account."
                : " ✓ Progress saved to your account.");

        } catch (error) {

            console.error(
                "Cloud progress save failed.",
                error
            );

            resultMessage.textContent =
                originalMessage +
                " ⚠ Progress could not be confirmed as saved. Please check your connection.";

        } finally {

            savingProgress = false;

            $("restart-lesson").disabled = false;

        }

    }

    /* =====================================
       EVENT LISTENERS
       ===================================== */

    $("start-practice").addEventListener(
        "click",
        startLesson
    );

    $("check-answer").addEventListener(
        "click",
        checkAnswer
    );

    $("next-question").addEventListener(
        "click",
        () => {

            if (!answered ||
                resultsShown ||
                savingProgress) return;

            answered = false;

            $("next-question").disabled = true;

            currentIndex++;

            renderQuestion();

        }
    );

    $("restart-lesson").addEventListener(
        "click",
        () => submissionPending ? submitAssessment() : startLesson()
    );

    window.addEventListener(
        "pagehide",
        stopRecording
    );

    window.addEventListener(
        "beforeunload",
        event => {

            if (!savingProgress && !submissionPending) return;

            event.preventDefault();
            event.returnValue = "";

        }
    );

    /* =====================================
       INITIALISE APPLICATION
       ===================================== */

    initialiseApplication();

});