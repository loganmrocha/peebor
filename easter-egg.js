(function () {
    "use strict";

    var rules = document.getElementById("handmade-rules");
    var status = document.getElementById("handmade-status");
    if (!rules) {
        return;
    }

    var activations = 0;
    var warping = false;
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function setStatus(message) {
        if (status) {
            status.textContent = message;
        }
    }

    function warpToDimension() {
        warping = true;
        document.body.classList.add("egg-warping");
        setStatus("Rule one violated. Entering the dimension where AI writes the code.");
        window.setTimeout(function () {
            window.location.href = "dimension/index.html";
        }, reducedMotion.matches ? 150 : 950);
    }

    function activate() {
        if (warping) {
            return;
        }
        activations += 1;

        if (activations === 1) {
            rules.classList.add("egg-stage-1");
            setStatus("Rule one is flickering, as if something is rewriting zero copied lines of code.");
            window.setTimeout(function () {
                rules.classList.remove("egg-stage-1");
            }, 950);
        } else if (activations === 2) {
            document.body.classList.add("egg-stage-2");
            setStatus("The handmade dimension is glitching through. One more activation will break rule one.");
            window.setTimeout(function () {
                document.body.classList.remove("egg-stage-2");
            }, 1250);
        } else {
            warpToDimension();
        }
    }

    rules.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
            return;
        }
        activate();
    });

    rules.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
            event.preventDefault();
            activate();
        }
    });
})();
