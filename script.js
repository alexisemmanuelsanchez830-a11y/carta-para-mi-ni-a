function openLetter() {
    const envelope = document.querySelector(".envelope");
    const music = document.getElementById("music");

    envelope.classList.toggle("open");

    music.volume = 0;
    music.play();

    let volume = 0;

    const fade = setInterval(() => {
        if (volume < 0.5) {
            volume += 0.02;
            music.volume = volume;
        } else {
            clearInterval(fade);
        }
    }, 200);
}

function nextPage() {
    const paper = document.querySelector(".paper");

    paper.classList.add("showPage2");
}