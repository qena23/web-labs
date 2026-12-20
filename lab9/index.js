let drums = document.querySelectorAll(".drum");

for (let i = 0; i < drums.length; i++) {
    let button = drums[i];
    let sound = new Audio("sounds/" + button.dataset.sound + ".mp3");

    button.addEventListener("click", function () {
        sound.currentTime = 0;
        sound.play();
        button.classList.add("pressed");
        setTimeout(function () {
            button.classList.remove("pressed");
        }, 120);
    });
}

document.addEventListener("keydown", function (event) {
    if (event.ctrlKey || event.altKey || event.metaKey || event.repeat) return;

    for (let i = 0; i < drums.length; i++) {
        if (event.code === "Key" + drums[i].textContent.toUpperCase()) {
            drums[i].click();
        }
    }
});
