# AuraChat — Chat UI Assignment

## Description
A modern, responsive AI chat interface built with HTML, CSS, JavaScript, jQuery, and Bootstrap 5.
Inspired by Claude and ChatGPT with a unique design identity.

## How to Run
1. Unzip the folder
2. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge)
3. No server or build step required — it runs entirely in the browser

## File Structure
```
YourName_ChatUI/
├── index.html          ← Main HTML file
├── css/
│   └── style.css       ← All custom styles
├── js/
│   └── chat.js         ← All JavaScript functionality (jQuery)
├── screenshots/
│   ├── desktop.png
│   ├── tablet.png
│   └── mobile.png
└── README.md           ← This file
```

## Features Implemented

### Core Tasks
- ✅ Task 1 — Semantic HTML5 structure, welcome screen, input area
- ✅ Task 2 — CSS variables, message bubbles, animations, hover effects
- ✅ Task 3 — Message display, auto-resize textarea, mock AI responses, typing indicator
- ✅ Task 4 — Sidebar (260px), chat history, mobile hamburger menu, overlay

### Bonus Features (All completed)
- ✅ Dark mode toggle with smooth theme transition
- ✅ Message formatting — **bold**, *italic*, `code`, ```code blocks```
- ✅ Typing animation — AI responses typed out letter by letter
- ✅ Export chat as `.txt` file using the Blob API
- ✅ Custom scrollbar styling
- ✅ Sound effects placeholder (attach button)

## Technologies Used
- HTML5 (semantic tags)
- CSS3 (custom properties, flexbox, grid, keyframes)
- JavaScript (ES6)
- jQuery 3.7.1
- Bootstrap 5.3.3
- Font Awesome 6.5 (icons)
- Google Fonts — Syne + DM Sans

## Testing Checklist
- [x] Messages appear correctly
- [x] User / AI messages visually different
- [x] Send button disabled when input empty
- [x] Enter sends, Shift+Enter adds new line
- [x] Typing indicator shows and hides
- [x] Auto-scroll on new messages
- [x] Textarea auto-resizes
- [x] Suggestion cards clickable
- [x] Welcome screen hides after first message
- [x] Sidebar works on mobile
- [x] Responsive: 320px → 1920px
- [x] No console errors
