# Task 4: Responsive Mobile-Friendly Web Page Using CSS Media Queries

This project demonstrates how to transform a desktop web page into a mobile-friendly responsive experience using CSS Media Queries, fluid grids, flexible images, and a collapsible mobile navigation menu.

---

## 📁 Project Structure

```
Task 4/
├── index.html            # Semantic HTML5 layout with viewport meta tag
├── style.css             # Base styles, flex/grid layouts, and @media queries
├── script.js             # Mobile hamburger menu toggle & live breakpoint inspector
├── RESPONSIVE_GUIDE.md   # Complete guide on responsive media query concepts
└── README.md             # Overview & instructions
```

---

## 🎯 Key Mobile Features

1. **Viewport Meta Tag**: Configured with `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.
2. **Mobile Navigation Menu**: Collapses horizontal desktop links into a vertical dropdown menu triggered by a hamburger button on screens `<= 768px`.
3. **Stacked Grid Layouts**:
   - 3-column features grid transforms to 1 column on mobile.
   - 2-column content + sidebar layout transforms to 1 stacked column on mobile.
4. **Fluid Media**: Images use `max-width: 100%; height: auto;` to prevent layout breaking.
5. **Horizontal Scroll Table**: Data tables wrap with `overflow-x: auto` to prevent horizontal page scrolling.
6. **Live Breakpoint Widget**: Displays real-time viewport width and current active breakpoint badge in the bottom-right corner.

---

## 🌐 How to View & Test

1. Open `index.html` directly in any web browser.
2. Press `F12` to open **Chrome DevTools**.
3. Toggle the **Device Toolbar** (`Ctrl + Shift + M`).
4. Select mobile screen dimensions (e.g. 375px for mobile, 768px for tablet, 1200px for desktop) to observe media query transitions in real-time.
