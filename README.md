# Stillpoint

Stillpoint is a focus timer with 25-minute work sessions, 5-minute breaks, and a task list. Tasks and the System, Light, or Dark theme choice stay in the current browser. The countdown does not persist after a refresh.

Use Node.js 22.13 or later and npm. There are no required environment variables or external services.

| Command                | Purpose                                                    |
| ---------------------- | ---------------------------------------------------------- |
| `npm ci`               | Install development tools from the lockfile                |
| `npm run dev`          | Serve the source files on port 3000                        |
| `npm run build`        | Copy the webpage into `dist/`                              |
| `npm start`            | Serve the built webpage on port 3000 (`PORT` overrides it) |
| `npm test`             | Run the unit tests                                         |
| `npm run lint`         | Check JavaScript                                           |
| `npm run format:check` | Check formatting                                           |

The Preview tab builds into a separate directory and does not require installing development tools.
