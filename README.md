# Countdown Timer

A clean, minimal countdown timer built with React and Vite. Features a circular progress ring, custom duration input, and a polished glassmorphism UI.

## Features

- **MM:SS display** — time shown as minutes and seconds
- **Circular progress ring** — animates smoothly as time counts down
- **Custom duration** — set any duration up to 99 minutes 59 seconds
- **Start / Pause / Reset** controls
- **Finished state** — card pulses red when time runs out
- **Dark glassmorphism theme** — looks great on any background

## Tech Stack

- [React 19](https://react.dev/) — UI and state
- [Vite 7](https://vitejs.dev/) — dev server and bundler
- CSS — no UI library, all custom styles

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── App.jsx       # Timer logic and component tree
├── App.css       # Component styles (glassmorphism theme)
├── index.css     # Global reset
└── main.jsx      # React entry point
public/
└── timer.svg     # Favicon
index.html        # HTML shell
```

## License

MIT
