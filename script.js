let songs = [
    "songs/Bahaa Sultan - Sahby Ya Sahby (Lyric Video)  بهاء سلطان - صحبي يا صحبي.mp3",
    "songs/Hussain Aljassmi - Alb Ayel  2026  حسين الجسمي - قلب عيل.mp3",
    "songs/Mohamed Mounir - Bab El Jamal  محمد منير - باب الجمال.mp3",
    "songs/Ter Bena.mp3"
];

let images = [
    "images/photo1.jfif",
    "images/photo2.jfif",
    "images/photo4.jfif",   
    "images/photo3.jfif"
];

let titles = [
    "صحبي يا صحبي",
    "قلب عيل",
    "باب الجمال",
    "طير بينا",
];
let artists = [
    "بهاء سلطان",
    "حسين الجسمي",
    "محمد منير",
    "فكهاني , محمد فوزي"
];

const artist = document.getElementById("artist")

let currentSong = 0;

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const playBtn = document.getElementById("playBtn");
const volume = document.getElementById("volume");

volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

function loadSong() {
    audio.src = songs[currentSong];
    cover.src = images[currentSong];
    title.innerHTML = titles[currentSong];
    artist.innerHTML=artists[currentSong];
}

function playPause() {
    if (audio.paused) {
        audio.play();
        playBtn.innerHTML = "⏸️";
    } else {
        audio.pause();
        playBtn.innerHTML = "▶️";
    }
}

function nextSong() {
    currentSong++;
    if (currentSong >= songs.length) {
        currentSong = 0;
    }
    loadSong();
    audio.play();
    playBtn.innerHTML = "⏸️";
}

function prevSong() {
    currentSong--;
    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }
    loadSong();
    audio.play();
    playBtn.innerHTML = "⏸️";
}

loadSong();
const progress = document.getElementById("progress");
const time = document.getElementById("time");

function formatTime(seconds) {
    let minutes = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);

    if (secs < 10) secs = "0" + secs;
    if (minutes < 10) minutes = "0" + minutes;

    return minutes + ":" + secs;
}

audio.addEventListener("loadedmetadata", () => {
    progress.max = audio.duration;
    time.innerHTML = "00:00 / " + formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    progress.value = audio.currentTime;
    time.innerHTML =
        formatTime(audio.currentTime) +
        " / " +
        formatTime(audio.duration || 0);
});
function playSong(index){
    currentSong = index;
    loadSong();
    audio.play();
    playBtn.innerHTML = "⏸️";
}

progress.addEventListener("input", () => {
    audio.currentTime = progress.value;
});
audio.addEventListener("ended", () => {
    nextSong();
});
