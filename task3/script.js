let songs = [
  { title: "SoundHelix Song 1", artist: "Demo Artist", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "SoundHelix Song 2", artist: "Demo Artist", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { title: "SoundHelix Song 3", artist: "Demo Artist", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

let currentSongIndex = 0;
let isPlaying = false;

let audio = document.getElementById("audio");
let title = document.getElementById("title");
let artist = document.getElementById("artist");
let progress = document.getElementById("progress");
let currentTimeEl = document.getElementById("current-time");
let durationEl = document.getElementById("duration");
let volume = document.getElementById("volume");
let playBtn = document.getElementById("play-btn");
let playlistEl = document.getElementById("playlist");

// Load playlist UI
songs.forEach((song, index) => {
  let li = document.createElement("li");
  li.textContent = `${song.title} - ${song.artist}`;
  li.onclick = () => { currentSongIndex = index; loadSong(); playSong(); };
  playlistEl.appendChild(li);
});

// Load Song
function loadSong() {
  let song = songs[currentSongIndex];
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
}

function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸️";
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.textContent = "▶️";
}

function playPause() {
  isPlaying ? pauseSong() : playSong();
}

function nextSong() {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong();
  playSong();
}

function prevSong() {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong();
  playSong();
}

// Progress Bar Update
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;

  let currentMin = Math.floor(audio.currentTime / 60);
  let currentSec = Math.floor(audio.currentTime % 60);
  let durationMin = Math.floor(audio.duration / 60);
  let durationSec = Math.floor(audio.duration % 60);

  if (durationMin >= 0) {
    currentTimeEl.textContent = `${currentMin}:${currentSec < 10 ? "0"+currentSec : currentSec}`;
    durationEl.textContent = `${durationMin}:${durationSec < 10 ? "0"+durationSec : durationSec}`;
  }
});

// Seek Song
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume Control
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

// Autoplay Next
audio.addEventListener("ended", nextSong);

// Initialize
loadSong();
