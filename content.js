(function () {

let running = false;
let lastID = null;
let observer = null;

function clickButton() {

    const btn = document.querySelector(".wpd-load-more-submit");

    if (!btn) {
        stop("No more button found");
        return;
    }

    const newID = btn.getAttribute("data-lastparentid");

    if (newID === lastID) {
        stop("No new comments detected");
        return;
    }

    lastID = newID;

    const scrollPos = window.scrollY;

    btn.scrollIntoView({block: "center"});
    btn.click();

    window.scrollTo(0, scrollPos);
}

function observeComments() {

    const commentArea = document.querySelector("#wpd-threads");

    if (!commentArea) {
        setTimeout(observeComments, 500);
        return;
    }

    observer = new MutationObserver(() => {
        if (running) {
            clickButton();
        }
    });

    observer.observe(commentArea, {
        childList: true,
        subtree: true
    });
}

function start() {

    if (running) return;

    running = true;

    observeComments();

    setTimeout(clickButton, 1000);
}

function stop(reason) {

    running = false;

    if (observer) {
        observer.disconnect();
    }

    console.log("Auto comment loader stopped:", reason);
}

window.addEventListener("load", () => {
    setTimeout(start, 2000);
});

})();