# Camp Connections for GitHub Pages

Upload index.html, style.css, app.js and puzzles.js to the root of a public GitHub repository. Do not upload this README unless desired. In Settings > Pages, choose Deploy from a branch, main, /(root), Save. Visit the published URL when deployment completes. All asset paths are relative and work under a repository subpath.

## Customize
Edit puzzles.js. Each of the three arrays contains four groups. Each group has a category, four unique words, and a single digit string. Digits in yellow, green, blue, purple order form the password. Set the physical lock to the third game's code. Samples: 4729, 6381, 5047. Test on a phone before race day.

## Timing and limitations
The timer starts when the team presses Start, runs through all games and physical unlocking, and stops when the team presses Finish. State and timestamps persist in that browser's local storage, including after closing and reopening. The device clock is used; there is no central server, shared leaderboard, official verification or cross-device recovery. Clearing browser data resets progress. Use a race official to verify finishes and record times manually. Use one phone per team. All answers and codes are in public JavaScript and can be inspected; this is not secure against cheating. Changes to puzzles during an active race can break saved progress. Test before publishing and do not change puzzles during a race. To reset a test, clear this site's browser data. For a shared leaderboard or trusted server time, add a separate backend.
