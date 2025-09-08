Sconst audioPlayer = document.getElementById('audioPlayer');
const playPauseButton = document.getElementById('playPauseButton');
const nextButton = document.getElementById('nextButton');
const prevButtonButton = document.getElementById('prevButton');
const trackNameElement = document.getElementById('trackName');



const audioFiles = [
    {name:'EEGA Nene Ne Video Song', src:'Music/EEGA  Nene Nani Ne Video Song.mp3'},
    {name:'Love Mocktail - Neene Yendigu', src:'Music/Love Mocktail - Neene Yendigu (Video Song)  Krishna, Milana  Raghu Dixit  Raghavendra Kamath.mp3'},
    {name:'Olave Olave - Lyrical  SSE (Side B)g', src:'Music/Olave Olave - Lyrical  SSE (Side B)  Rakshit Shetty, Rukmini  Charan RajHemanth MRao.mp3'},
    {name:'Ranjha  Official Video  Shershaah g', src:'Music/Ranjha  Official Video  Shershaah  SidharthKiara  B Praak  Jasleen Royal  Romy  Anvita Dutt.mp3'},
];



let currentTrack = 0;
let isPlaying = false;

function updateTrackName() {
      trackNameElement.textContent = audioFiles [currentTrack].name;
}

//function to toggle play\pause
function togglePlayPause() {
if (isPlaying) {
     audioPlayer.pause();
     isPlaying = false;
     playPauseButton.textContent = '\u25B6';//playicon

    }
else{
    audioPlayer.play();
     isPlaying=true;
     playPauseButton.textContent = '\u275A\u275A';

     }
}
playPauseButton.addEventListener('click', () => { 
    togglePlayPause();
});

nextButton.addEventListener('click', () => {
        currentTrack= (currentTrack + 1)%audioFiles.length;
        audioPlayer.src = audioFiles[currentTrack].src;
        updateTrackName(); 
        if(isPlaying){
          audioPlayer.play(); 
        }
});


prevButton.addEventListener('click', () => {
    currentTrack = (currentTrack- 1 + audioFiles.length) % audioFiles.length;
    audioPlayer.src = audioFiles[currentTrack].src;
    updateTrackName();
    if(isPlaying) {
       audioPlayer.play(); 
    }
});

updateTrackName();