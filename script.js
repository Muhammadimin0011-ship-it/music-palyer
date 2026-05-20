let songs = [
    new Audio("music_1.mp3"),
    new Audio("music_2.mp3"),
    new Audio("music_3.mp3"),
    new Audio("music_4.mp3"),
    new Audio("music_5.mp3"),
    new Audio("music_6.mp3"),
];

let currentIndex = 0;
let isPlaying = false;

let playBtn = document.getElementById("play");
let playIcon = playBtn.querySelector("i");

function stopAll() {
    songs.forEach((s) => {
        s.pause();
        s.currentTime = 0;
    });
}

function updateIcon() {
    if (isPlaying) {
        playIcon.classList.remove("fa-play");
        playIcon.classList.add("fa-pause");
    } else {
        playIcon.classList.remove("fa-pause");
        playIcon.classList.add("fa-play");
    }
}

function playSong() {
    stopAll();
    songs[currentIndex].play();
    isPlaying = true;
    updateIcon();
}

function pauseSong() {
    songs[currentIndex].pause();
    isPlaying = false;
    updateIcon();
}

/* PLAY / PAUSE */
playBtn.addEventListener("click", function () {
    if (!isPlaying) {
        playSong();
    } else {
        pauseSong();
    }
});

/* NEXT */
document.getElementById("oldga").addEventListener("click", function () {
    currentIndex++;
    if (currentIndex >= songs.length) currentIndex = 0;
    playSong();
});

/* PREV */
document.getElementById("ortga").addEventListener("click", function () {
    currentIndex--;
    if (currentIndex < 0) currentIndex = songs.length - 1;
    playSong();
});