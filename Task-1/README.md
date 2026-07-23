# Task 1: Responsive Landing Page

**Student Submission** | HTML & CSS Fundamentals

---

## 🛠️ What I Did
1. **Created `index.html`**: Structured a clean landing page using semantic HTML5 tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
2. **Styled with `style.css`**: Used CSS Variables, **Flexbox** for navigation and layout alignment, **CSS Grid** for responsive feature cards, and **Media Queries** for mobile responsiveness.
3. **Added `script.js`**: Created a simple mobile hamburger menu toggle.
4. **Tested Responsiveness**: Verified that the page resizes smoothly across mobile (375px), tablet (768px), and desktop views.

---

## 📝 Interview Questions & Answers

1. **What is semantic HTML?**
   - Using meaningful tags (`<header>`, `<nav>`, `<main>`, `<footer>`) instead of generic `<div>` tags to improve web accessibility, SEO, and code readability.

2. **How does CSS Flexbox differ from Grid?**
   - **Flexbox** is 1-dimensional (arranging items in a single row or column). **Grid** is 2-dimensional (managing rows and columns at the same time).

3. **What are media queries?**
   - CSS `@media` rules that apply specific styling based on device screen sizes or breakpoints (e.g., `@media (max-width: 768px)`).

4. **How do you make a website responsive?**
   - Add the viewport meta tag, use relative units (`rem`, `%`), set `max-width: 100%` on media, leverage Flexbox/Grid, and write media queries.

5. **Explain the box model.**
   - Every CSS element has 4 layers (from inside out): **Content** $\rightarrow$ **Padding** $\rightarrow$ **Border** $\rightarrow$ **Margin**. Using `box-sizing: border-box` keeps padding and border inside the set width.

6. **What is the difference between classes and IDs in CSS?**
   - **Classes (`.class`)**: Reusable on multiple elements. **IDs (`#id`)**: Unique to a single element per page with higher specificity.

7. **How can you optimize CSS for performance?**
   - Minify CSS files, avoid deep selector nesting, use CSS variables, and animate GPU-accelerated properties (`transform`, `opacity`).

8. **What is the difference between relative and absolute positioning?**
   - **`position: relative`**: Offsets an element relative to its normal position in the document flow. **`position: absolute`**: Removes an element from the flow, positioning it relative to its nearest positioned ancestor.

9. **How does the z-index property work?**
   - Controls the stacking order of overlapping elements along the Z-axis (depth). Higher numbers sit on top. Requires a `position` value other than `static`.

10. **What is the difference between padding and margin?**
    - **Padding**: Inner space between content and border. **Margin**: Outer space between the element's border and surrounding elements.
