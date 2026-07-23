# 🚀 Task 1: Simple Responsive Landing Page

**Student Name:** Student / Developer Submission  
**Submission Date:** July 23, 2026  
**Task:** Task 1 - HTML & CSS Responsive Landing Page  

---

## 📌 Project Summary

For this task, I built a clean, modern, and fully responsive landing page called **Elevate Labs**. The main goal was to create a structured web layout from scratch using standard **HTML5** and **CSS3** without using external CSS frameworks like Tailwind or Bootstrap.

### 🛠️ Features I Implemented:
- **Header & Navigation Bar:** Built using **Flexbox**. Features a brand logo, navigation links, a call-to-action button, and a collapsible hamburger menu for mobile viewports (powered by JavaScript).
- **Hero Section:** Features a high-impact headline with custom CSS gradient text, a description, dual CTA buttons, key performance statistics, and a code window preview.
- **Features Section:** Uses **CSS Grid** (`repeat(auto-fit, minmax(300px, 1fr))`) to display 3 feature cards that automatically reflow on small screens.
- **Call-to-Action (CTA) Section:** Designed with a vibrant gradient background and direct call to action.
- **Footer:** Organized with **Flexbox**, providing navigation link groups, project concepts, and social media icons with smooth hover animations.

---

## 📁 Project Files

- `index.html` — The core HTML5 structure using semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
- `style.css` — Custom CSS file with design tokens (variables), Flexbox, CSS Grid, animations, and Media Queries.
- `script.js` — Minimal JavaScript to handle opening and closing the mobile navigation menu.
- `README.md` — Project notes and my answers to all 10 interview questions.

---

## 🖥️ How to Run & Test My Code

1. **Open with Live Server (VS Code Extension):**
   - Open this folder in VS Code.
   - Right-click `index.html` and click **"Open with Live Server"**.
   - It will open in your default browser at `http://127.0.0.1:5500` (or `http://localhost:8000`).

2. **Testing Responsiveness:**
   - Press `F12` in Google Chrome to open Developer Tools.
   - Click the **Toggle Device Toolbar** icon (`Ctrl + Shift + M`).
   - Test desktop (>1024px), tablet (768px), and mobile (375px) screens to verify that the navbar collapses into a hamburger menu and grid items stack neatly.

---

## 📝 Answers to Technical Interview Questions

### Q1: What is semantic HTML?
**My Answer:**  
Semantic HTML means using HTML tags that convey meaning about the content inside them, rather than just choosing tags based on how they look. Instead of wrapping everything in generic `<div>` elements, we use meaningful tags like `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`.  
**Why it's important:** It improves web accessibility for screen readers, helps search engines crawl and index pages (SEO), and makes the codebase clean and easy to read.

---

### Q2: How does CSS Flexbox differ from Grid?
**My Answer:**  
- **Flexbox (1D Layout):** Flexbox works in one dimension at a time (either in a row OR a column). It is ideal for aligning items inside components, navigation bars, and centering buttons.
- **CSS Grid (2D Layout):** CSS Grid works in two dimensions simultaneously (rows AND columns at the same time). It is designed for larger page layouts, card grids, and image galleries (like the feature cards section in this project).

---

### Q3: What are media queries?
**My Answer:**  
Media queries are a feature in CSS3 (`@media`) that allow us to apply styling rules only when certain conditions are met, such as screen width or orientation. In my `style.css` file, I used media queries like `@media (max-width: 768px)` to collapse the desktop navigation bar into a mobile hamburger menu and stack the hero section elements vertically.

---

### Q4: How do you make a website responsive?
**My Answer:**  
To make a website fully responsive across all devices, I use these techniques:
1. **Viewport Meta Tag:** Add `<meta name="viewport" content="width=device-width, initial-scale=1.0">` to `index.html`.
2. **Fluid Units:** Use relative units like `rem`, `%`, `vw`, and `clamp()` instead of fixed pixels (`px`).
3. **Responsive Images:** Set `max-width: 100%` on images and graphic containers.
4. **CSS Flexbox & Grid:** Use dynamic layout systems like `grid-template-columns: repeat(auto-fit, minmax(...))`.
5. **Media Queries:** Add CSS breakpoints to change layouts for mobile, tablet, and desktop screens.

---

### Q5: Explain the box model.
**My Answer:**  
In CSS, every HTML element is treated as a rectangular box. The Box Model consists of 4 layers from the inside out:
1. **Content:** The text, image, or media inside the element.
2. **Padding:** The space inside the element, surrounding the content.
3. **Border:** The line surrounding the padding and content.
4. **Margin:** The space outside the border, separating the element from neighboring elements.  
*(Note: Using `box-sizing: border-box;` ensures padding and borders are included within the element's total width and height).*

---

### Q6: What is the difference between classes and IDs in CSS?
**My Answer:**  
- **Class (`.classname`):** Used when you want to apply the same CSS styling to multiple elements across a webpage. You can reuse a class name as many times as you like.
- **ID (`#idname`):** Used to identify a single, unique element on a page (an ID can only be used once per page). IDs have higher CSS specificity than classes and are often targeted by JavaScript and page section anchor links (`#hero`).

---

### Q7: How can you optimize CSS for performance?
**My Answer:**  
1. Minify CSS files to reduce file size for faster browser downloading.
2. Avoid deeply nested CSS selectors and overly complex selector chains.
3. Use CSS custom properties (`var(--accent-primary)`) to keep code DRY and maintainable.
4. Animate GPU-accelerated properties (`transform` and `opacity`) for smooth 60fps animations.
5. Remove unused CSS rules and inline critical CSS when necessary.

---

### Q8: What is the difference between relative and absolute positioning?
**My Answer:**  
- **`position: relative`:** Positions an element relative to its original position in the standard document flow. It stays in its normal place, but can be moved using `top`, `bottom`, `left`, or `right`.
- **`position: absolute`:** Removes the element from the standard document flow. It is positioned relative to its nearest ancestor element that has a `position` other than `static` (such as `relative` or `absolute`).

---

### Q9: How does the z-index property work?
**My Answer:**  
The `z-index` property controls the stacking order of elements that overlap along the Z-axis (depth). Elements with a higher `z-index` value appear on top of elements with lower numbers. `z-index` only works on elements that have a `position` value specified (`relative`, `absolute`, `fixed`, `sticky`) or are flex/grid items.

---

### Q10: What is the difference between padding and margin?
**My Answer:**  
- **Padding:** Clear space **inside** an element's border. Adding padding increases the element's internal clickable area and extends its background color.
- **Margin:** Clear space **outside** an element's border. Margin pushes adjacent elements away from one another without altering the element's internal content size.
