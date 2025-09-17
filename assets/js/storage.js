// Local storage handling for lap times

function saveLaps() {
    localStorage.setItem('stopwatchLaps', JSON.stringify(laps));
}

function loadLaps() {
    const savedLaps = localStorage.getItem('stopwatchLaps');
    if (savedLaps) {
        laps = JSON.parse(savedLaps);
    }
}

// Save laps whenever they change
function updateLapsDisplay() {
    // Override the original function to include saving
    const originalUpdateLapsDisplay = window.updateLapsDisplay;
    window.updateLapsDisplay = function() {
        originalUpdateLapsDisplay();
        saveLaps();
    };
    // Call the original function
    originalUpdateLapsDisplay();
}

// Load laps on page load is handled in stopwatch.js
