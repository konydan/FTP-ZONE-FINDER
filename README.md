# Weekly Summary Application

This repository contains simple React components for cyclists and coaches. `FTPCalculator` helps athletes calculate FTP and training zones, while `WeeklySummaryApp` lets coaches collect weekly summaries from trainees, view their upcoming schedule and automatically generate basic feedback.

## Files

- **FTP - CODE** – React component named `FTPCalculator` for calculating FTP values and zones.
- **WeeklySummaryApp.js** – New React component for entering weekly summaries, schedules and generating simple feedback based on key words.

## Usage

These components can be included in a React application. Import the component you need and render it in your app:

```jsx
import FTPCalculator from './FTP - CODE';
import WeeklySummaryApp from './WeeklySummaryApp';

function App() {
  return (
    <div>
      <FTPCalculator />
      <WeeklySummaryApp />
    </div>
  );
}
```

The feedback generator uses a few keywords to provide basic tips. Feel free to expand its logic or connect it to a backend for persistent data storage.
