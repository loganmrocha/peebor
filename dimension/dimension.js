(function () {
    "use strict";

    var output = document.getElementById("terminal-output");
    var toggleButton = document.getElementById("terminal-toggle");
    var replayButton = document.getElementById("terminal-replay");
    var status = document.getElementById("terminal-status");
    if (!output || !toggleButton || !replayButton) {
        return;
    }

    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    var MAIN_SCRIPT = [
        '> prompt: "make my site better lol"',
        "",
        "AI: On it. Same Logan-written facts and photos -- I just do the typing.",
        "writing dimension/index.html ...",
        "<!DOCTYPE html>",
        "<html lang=\"en-us\">",
        "  <header class=\"site-header\">",
        "    <nav><a href=\"dreampc.html\">Dream PC</a> ...</nav>",
        "  </header>",
        "writing dimension/dimension.css ...",
        ":root { --accent: #8b7bff; --accent-2: #37d6ff; }",
        ".hero { display: grid; grid-template-columns: 1fr 1fr; }",
        "> pinging Logan for the comprehension check ...",
        "Logan: \"Understood. Every line. Ship it.\"",
        "> applying much better UI ...",
        "done. Welcome to Dimension A(i) -- where AI writes the code",
        "and Logan still comprehends every line of it."
    ].join("\n");

    var RESPONSES = {
        responsive: [
            "",
            '> prompt: "make it responsive"',
            "AI: @media (max-width: 840px) { .hero { grid-template-columns: 1fr; } }",
            "AI: fluid type via clamp(), cards stack on small screens,",
            "AI: and the handmade photo keeps its aspect ratio. Try resizing.",
            "Logan comprehension check: passed. He has read this media query."
        ].join("\n"),
        darkmagic: [
            "",
            '> prompt: "add dark magic"',
            "AI: radial-gradient nebula deployed in dimension.css ...",
            "AI: glassy sticky header, gradient headline, subtle glow ...",
            "AI: dark magic deployed responsibly -- it fully respects",
            "AI: prefers-reduced-motion, because rule three travels well.",
            "Logan: \"I comprehend this sorcery. Continue.\""
        ].join("\n"),
        explain: [
            "",
            '> prompt: "explain every line"',
            "AI: Gladly -- comprehension is rule two in every dimension.",
            "AI: 1. The header sticks so navigation never wanders off.",
            "AI: 2. The hero pairs Logan's words with the wedding photo.",
            "AI: 3. This terminal is plain JavaScript: no network, no API",
            "AI:    keys, just pre-scripted strings typed out for theatre.",
            "AI: 4. Logan reads the diff before anything ships. Always."
        ].join("\n")
    };

    var timer = null;
    var state = "idle"; // idle | playing | paused | done
    var targetText = "";
    var charIndex = 0;
    var onDone = null;

    function setStatus(message) {
        if (status) {
            status.textContent = message;
        }
    }

    function stopTimer() {
        if (timer !== null) {
            window.clearInterval(timer);
            timer = null;
        }
    }

    function finish() {
        stopTimer();
        state = "done";
        toggleButton.textContent = "Replay";
        output.scrollTop = output.scrollHeight;
        if (onDone) {
            onDone();
        }
        onDone = null;
    }

    function tick() {
        charIndex += 3;
        if (charIndex >= targetText.length) {
            output.textContent = targetText;
            finish();
            return;
        }
        output.textContent = targetText.slice(0, charIndex);
        output.scrollTop = output.scrollHeight;
    }

    function startTimer() {
        stopTimer();
        timer = window.setInterval(tick, 12);
    }

    function playScript(text, options) {
        options = options || {};
        stopTimer();
        document.body.classList.remove("ai-upgraded");

        var base = options.append ? output.textContent : "";
        if (base && base.slice(-2) !== "\n\n") {
            base += "\n";
        }
        targetText = base + text;
        charIndex = base.length;
        onDone = options.onDone || null;

        if (reducedMotion.matches) {
            output.textContent = targetText;
            charIndex = targetText.length;
            finish();
            return;
        }

        state = "playing";
        toggleButton.textContent = "Pause";
        output.textContent = targetText.slice(0, charIndex);
        startTimer();
    }

    function playMainScript() {
        setStatus("AI is writing this page. Logan is supervising.");
        playScript(MAIN_SCRIPT, {
            onDone: function () {
                document.body.classList.add("ai-upgraded");
                setStatus("AI finished writing this page. Logan approved every line.");
            }
        });
    }

    toggleButton.addEventListener("click", function () {
        if (state === "playing") {
            stopTimer();
            state = "paused";
            toggleButton.textContent = "Resume";
            setStatus("Terminal paused. The simulated AI is holding, patiently.");
        } else if (state === "paused") {
            state = "playing";
            toggleButton.textContent = "Pause";
            startTimer();
            setStatus("Terminal resumed.");
        } else {
            playMainScript();
        }
    });

    replayButton.addEventListener("click", playMainScript);

    var chips = document.querySelectorAll(".prompt-chip[data-prompt]");
    Array.prototype.forEach.call(chips, function (chip) {
        chip.addEventListener("click", function () {
            var key = chip.getAttribute("data-prompt");
            var response = RESPONSES[key];
            if (!response) {
                return;
            }
            setStatus("Prompt sent: " + chip.textContent.trim());
            playScript(response, {
                append: true,
                onDone: function () {
                    document.body.classList.add("ai-upgraded");
                    setStatus("Extension responded. Logan approved the response.");
                }
            });
        });
    });

    playMainScript();
})();
