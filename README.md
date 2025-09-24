# Stopwatch Web Application

Take a look at Live Website : https://stop-watch-web-application-9tsl.vercel.app/

An interactive, user-friendly stopwatch web application that allows users to start, pause, reset, and record lap times. The application provides accurate time tracking and displays recorded intervals for better usability.

## Features

### Core Features
- **Start / Pause / Reset**: Basic stopwatch functionalities.
- **Lap Time Tracking**: Ability to record multiple laps with timestamped results.
- **Real-Time Display**: Time updates every millisecond/second dynamically.
- **Clear Lap History**: Option to delete/reset lap records.

### Advanced Features
- **Dark Mode / Light Mode Toggle**: Improves usability in different lighting environments.
- **Save Lap Times (Local Storage)**: Users can save stopwatch sessions even after refreshing.
- **Export Lap Times (CSV/JSON)**: Allows downloading lap history.
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices.
- **Keyboard Shortcuts**:
  - Press **Spacebar** to start/pause.
  - Press **R** to reset.
  - Press **L** to record a lap.
- **Sound Notifications**: Optional beep sound when laps are recorded or stopwatch is reset.
- **Animated Transitions**: Smooth button animations and time transitions.

## Project Structure

```
Stopwatch-WebApp/
│
├── index.html             # Main page with stopwatch UI
│
├── /assets
│   ├── /css
│   │   ├── style.css      # Core styling (buttons, layout, stopwatch display)
│   │   ├── theme.css      # Dark/Light mode styles
│   │
│   ├── /js
│   │   ├── stopwatch.js   # Stopwatch logic (start, pause, reset, lap tracking)
│   │   ├── storage.js     # Save/load lap times from local storage
│   │   └── export.js      # Export lap times (CSV/JSON)
│   │
│   ├── /sounds
│   │   └── beep.mp3       # Sound for notifications (optional)
│   │
│   ├── /images
│   │   └── stopwatch-icon.png   # Icon/logo
│
├── /components
│   ├── header.html        # Navbar / Title section
│   └── footer.html        # Footer section
│
└── README.md              # Documentation (features, setup, usage)
```

## Setup and Usage

1. Clone or download the project files.
2. Open `index.html` in a web browser.
3. Use the buttons to control the stopwatch or keyboard shortcuts.
4. Toggle dark mode and sound notifications as needed.
5. Export lap times if desired.

## Technologies Used

- HTML5
- CSS3 (with CSS Variables for theming)
- JavaScript (ES6+)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled

## Contributing

Feel free to fork the project and submit pull requests for improvements or bug fixes.

## License

This project is open source and available under the [MIT License](LICENSE).

