// Export lap times to CSV or JSON

function formatTimeForExport(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = ms % 1000;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
}

function exportToCSV() {
    if (laps.length === 0) return;

    let csvContent = 'Lap,Time\n';
    laps.forEach((lap, index) => {
        csvContent += `${index + 1},${formatTimeForExport(lap)}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'lap_times.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function exportToJSON() {
    if (laps.length === 0) return;

    const jsonData = laps.map((lap, index) => ({
        lap: index + 1,
        time: formatTimeForExport(lap)
    }));

    const blob = new Blob([JSON.stringify(jsonData, null, 2)], { type: 'application/json;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'lap_times.json');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Event listeners
document.getElementById('export-csv-btn').addEventListener('click', exportToCSV);
document.getElementById('export-json-btn').addEventListener('click', exportToJSON);
