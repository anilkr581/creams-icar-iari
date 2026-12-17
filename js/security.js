(function () {
    "use strict";

    // 1. Disable right-click menu
    document.addEventListener("contextmenu", function (event) {
        event.preventDefault();
    });

    // 2. Block common source and developer shortcuts
    document.addEventListener("keydown", function (event) {
        const key = event.key.toLowerCase();

        const blocked =
            key === "f12" ||
            (event.ctrlKey && key === "u") ||
            (event.ctrlKey && key === "s") ||
            (event.ctrlKey && event.shiftKey &&
                ["i", "j", "c"].includes(key)) ||
            (event.metaKey && event.altKey &&
                ["i", "j", "c"].includes(key));

        if (blocked) {
            event.preventDefault();
            event.stopImmediatePropagation();
            return false;
        }
    }, true);

    // 3. Discourage image dragging
    document.addEventListener("dragstart", function (event) {
        if (event.target.tagName === "IMG") {
            event.preventDefault();
        }
    });

})();
