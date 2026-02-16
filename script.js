// Player elements
const audioPlayer = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const pauseBtn = document.getElementById('pause-btn');
const forwardBtn = document.getElementById('forward-btn');
const backwardBtn = document.getElementById('backward-btn');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeControl = document.getElementById('volume-control');     
const playerSongTitle = document.getElementById('player-song-title');
const playerArtist = document.getElementById('player-artist');
const playerAlbumArt = document.getElementById('player-album-art');

let currentTrackIndex = 0;

// Sample playlist with actual audio files
const playlist = [
    { title: "Marvin's Room", artist: "Drake", src: "/Assets/marvin.mp3", cover: "/Assets/album_cover.jpg" },
    { title: "Blinding Lights", artist: "The Weeknd", src: "/Assets/blinding.mp3", cover: "/Assets/album_cover.jpg" },
    { title: "Levitating", artist: "Dua Lipa", src: "/Assets/levitating.mp3", cover: "/Assets/album_cover.jpg" },
    { title: "As It Was", artist: "Harry Styles", src: "/Assets/as it was.mp3", cover: "/Assets/album_cover.jpg" },
    { title: "E85", artist: "Don Toliver", src: "/Assets/e85.mp3", cover: "/Assets/album_cover.jpg" },
];
 
// Load initial track
function loadTrack(index) {
    const track = playlist[index];
    audioPlayer.src = track.src;
    playerSongTitle.textContent = track.title;
    playerArtist.textContent = track.artist;
    playerAlbumArt.src = track.cover;
}

// Format time (mm:ss)
function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Play song from selection
function playSongFromSelection(index) {
    currentTrackIndex = index;
    loadTrack(currentTrackIndex);
    audioPlayer.play();
    playBtn.style.display = 'none';
    pauseBtn.style.display = 'flex';
}

// Attach click listeners to song banners
function attachSongClickListeners() {
    const songBanners = document.querySelectorAll('.song-banner');
    songBanners.forEach((banner, index) => {
        banner.addEventListener('click', () => {
            playSongFromSelection(index);
        });
    });
}

// Update progress bar and time
audioPlayer.addEventListener('timeupdate', () => {
    if (audioPlayer.duration) {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressBar.value = progress;
        const gradient = `linear-gradient(to right, #1db954 0%, #1db954 ${progress}%, #404040 ${progress}%, #404040 100%)`;
        progressBar.style.background = gradient;
        const style = document.createElement('style');
        style.innerHTML = `
            #progress-bar::-webkit-slider-runnable-track {
                background: ${gradient};
            }
        `;
        document.head.appendChild(style);
        currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
        durationEl.textContent = formatTime(audioPlayer.duration);
    }
});

// Handle metadata load to set initial duration
audioPlayer.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audioPlayer.duration);
});

// Play button
playBtn.addEventListener('click', () => {
    audioPlayer.play();
    playBtn.style.display = 'none';
    pauseBtn.style.display = 'flex';
});

// Pause button
pauseBtn.addEventListener('click', () => {
    audioPlayer.pause();
    pauseBtn.style.display = 'none';
    playBtn.style.display = 'flex';
});

// Forward button (skip to next track)
forwardBtn.addEventListener('click', () => {
    currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    loadTrack(currentTrackIndex);
    audioPlayer.play();
});

// Backward button (skip to previous track)
backwardBtn.addEventListener('click', () => {
    currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    loadTrack(currentTrackIndex);
    audioPlayer.play();
});

// Progress bar seek
progressBar.addEventListener('input', (e) => {
    const seekTime = (e.target.value / 100) * audioPlayer.duration;
    audioPlayer.currentTime = seekTime;
    const progress = e.target.value;
    const gradient = `linear-gradient(to right, #1db954 0%, #1db954 ${progress}%, #404040 ${progress}%, #404040 100%)`;
    progressBar.style.background = gradient;
    const style = document.createElement('style');
    style.innerHTML = `
        #progress-bar::-webkit-slider-runnable-track {
            background: ${gradient};
        }
    `;
    document.head.appendChild(style);
});

// Volume control
volumeControl.addEventListener('input', (e) => {
    audioPlayer.volume = e.target.value / 100;
    const volumePercent = e.target.value;
    const gradient = `linear-gradient(to right, #1db954 0%, #1db954 ${volumePercent}%, #404040 ${volumePercent}%, #404040 100%)`;
    volumeControl.style.background = gradient;
    const style = document.createElement('style');
    style.innerHTML = `
        #volume-control::-webkit-slider-runnable-track {
            background: ${gradient};
        }
    `;
    document.head.appendChild(style);
});

// Main function to initialize the app
function main() {
    console.log('Spotify Web Player initialized');
    loadTrack(0);
    attachSongClickListeners();
}

// Auto-play next track when current ends
audioPlayer.addEventListener('ended', () => {
    currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    loadTrack(currentTrackIndex);
    audioPlayer.play();
});

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', main);

function handleLogoClick() {
    // Add Spotify logo click functionality here
    console.log('Spotify logo clicked');
}

function handleHomeClick() {
    // Add home logo click functionality here
    console.log('Home logo clicked');
}
