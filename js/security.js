
(function () {
    "use strict";

    // 1. Disable right-click
    document.addEventListener("contextmenu", function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return false;
    }, true);

    // 2. Block common keyboard shortcuts
    document.addEventListener("keydown", function (e) {

        const key = e.key.toLowerCase();

        const blocked =
            // F12
            key === "f12" ||

            // Ctrl + U / S / P
            (e.ctrlKey && ["u", "s", "p"].includes(key)) ||

            // Ctrl + Shift + I / J / C / K
            (e.ctrlKey && e.shiftKey &&
                ["i", "j", "c", "k"].includes(key)) ||

            // Mac Command + Option + I / J / C
            (e.metaKey && e.altKey &&
                ["i", "j", "c"].includes(key));

        if (blocked) {
            e.preventDefault();
            e.stopImmediatePropagation();
            return false;
        }

    }, true);

    // 3. Prevent image dragging
    document.addEventListener("dragstart", function (e) {
        if (e.target.closest("img")) {
            e.preventDefault();
            return false;
        }
    }, true);

    // 4. Prevent image selection
    document.addEventListener("selectstart", function (e) {
        if (e.target.closest("img")) {
            e.preventDefault();
            return false;
        }
    }, true);

})();
