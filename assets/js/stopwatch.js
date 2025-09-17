// Stopwatch logic

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let laps = [];

const timeDisplay = document.getElementById('time-display');
const startPauseBtn = document.getElementById('start-pause-btn');
const lapBtn = document.getElementById('lap-btn');
const resetBtn = document.getElementById('reset-btn');
const lapsList = document.getElementById('laps-list');
const clearLapsBtn = document.getElementById('clear-laps-btn');
const exportCsvBtn = document.getElementById('export-csv-btn');
const exportJsonBtn = document.getElementById('export-json-btn');
const darkModeToggle = document.getElementById('dark-mode-toggle');
const soundToggle = document.getElementById('sound-toggle');

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
}

function updateDisplay() {
    timeDisplay.textContent = formatTime(elapsedTime);
}

function startStopwatch() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        updateDisplay();
    }, 10);
    isRunning = true;
    startPauseBtn.textContent = 'Pause';
    lapBtn.disabled = false;
    resetBtn.disabled = false;
}

function pauseStopwatch() {
    clearInterval(timerInterval);
    isRunning = false;
    startPauseBtn.textContent = 'Start';
}

function resetStopwatch() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    updateDisplay();
    isRunning = false;
    startPauseBtn.textContent = 'Start';
    lapBtn.disabled = true;
    resetBtn.disabled = true;
    laps = [];
    updateLapsDisplay();
    if (soundToggle.checked) {
        playSound();
    }
}

function recordLap() {
    const lapTime = elapsedTime;
    laps.push(lapTime);
    updateLapsDisplay();
    if (soundToggle.checked) {
        playSound();
    }
}

function updateLapsDisplay() {
    lapsList.innerHTML = '';
    laps.forEach((lap, index) => {
        const li = document.createElement('li');
        li.textContent = `Lap ${index + 1}: ${formatTime(lap)}`;
        lapsList.appendChild(li);
    });
    clearLapsBtn.disabled = laps.length === 0;
    exportCsvBtn.disabled = laps.length === 0;
    exportJsonBtn.disabled = laps.length === 0;
}

function clearLaps() {
    laps = [];
    updateLapsDisplay();
}

function playSound() {
    const audio = new Audio('assets/sounds/beep.mp3');
    audio.play().catch(e => console.log('Audio play failed:', e));
}

// Event listeners
startPauseBtn.addEventListener('click', () => {
    if (isRunning) {
        pauseStopwatch();
    } else {
        startStopwatch();
    }
});

lapBtn.addEventListener('click', recordLap);
resetBtn.addEventListener('click', resetStopwatch);
clearLapsBtn.addEventListener('click', clearLaps);

// Dark mode toggle
darkModeToggle.addEventListener('change', () => {
    document.body.classList.toggle('dark-mode', darkModeToggle.checked);
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        startPauseBtn.click();
    } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        resetBtn.click();
    } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        lapBtn.click();
    }
});

// Load saved laps on page load
window.addEventListener('load', () => {
    loadLaps();
    updateLapsDisplay();
});
