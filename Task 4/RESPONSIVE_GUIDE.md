# Task 4 Guide: Making Websites Mobile-Friendly with CSS Media Queries

This guide covers core concepts, syntax, and step-by-step techniques for making web pages responsive across all device viewports.

---

## 🔑 Key Responsive Design Concepts

### 1. Viewport Meta Tag
The viewport meta tag is mandatory for mobile responsiveness. Without it, mobile browsers render web pages at default desktop resolution (~980px wide) and shrink the page down to micro-text.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
- `width=device-width`: Sets the width of the page to follow the screen width of the device.
- `initial-scale=1.0`: Sets the initial zoom level when the page is first loaded.

---

### 2. What are CSS Media Queries?
Media Queries allow you to apply CSS styles conditionally based on device features, primarily screen width.

#### Syntax:
```css
/* Styles applied ONLY when viewport width is 768px or narrower */
@media (max-width: 768px) {
  .hero-title {
    font-size: 1.8rem; /* Reduce font size on mobile */
  }

  .grid-container {
    grid-template-columns: 1fr; /* Stack multi-column grid into 1 column */
  }
}
```

---

### 3. Common Responsive Breakpoints

| Target Device | CSS Media Query | Typical Adjustments |
| :--- | :--- | :--- |
| **Small Mobile Phones** | `@media (max-width: 480px)` | Full-width buttons, single column, touch padding |
| **Mobile / Tablet Portrait** | `@media (max-width: 768px)` | Stack navigation into hamburger menu, stack grids |
| **Tablet Landscape** | `@media (max-width: 1024px)` | 2-column hybrid grids, smaller hero typography |
| **Desktop / Laptop** | `min-width: 1025px` | Default multi-column layout, full horizontal menu |

---

### 4. Collapsible Mobile Navigation Menu Pattern
On desktop screens, navigation links are displayed horizontally. On mobile screens (`<= 768px`), horizontal links overflow or look cramped. 

#### Solution:
1. Hide the horizontal nav links using CSS `display: none`.
2. Display a hamburger menu button (`.hamburger-btn`).
3. When clicked, toggle an `.active` class via JavaScript to display the menu vertically as a dropdown overlay.

```css
@media (max-width: 768px) {
  .hamburger-btn {
    display: flex; /* Show hamburger button */
  }

  .nav-menu {
    display: none; /* Hide default nav menu */
    position: absolute;
    top: 100%;
    width: 100%;
    flex-direction: column;
  }

  .nav-menu.active {
    display: flex; /* Show dropdown when active */
  }
}
```

---

### 5. Flexible Images & Media
Prevent images or video elements from expanding wider than their parent container causing horizontal scrollbars:

```css
img, video, iframe {
  max-width: 100%;
  height: auto;
  display: block;
}
```

---

### 6. Preventing Horizontal Overflow in Data Tables
Large data tables naturally overflow narrow phone screens. Use an overflow wrapper:

```html
<div class="table-responsive-wrapper">
  <table class="data-table">...</table>
</div>
```

```css
.table-responsive-wrapper {
  width: 100%;
  overflow-x: auto; /* Adds smooth horizontal scroll for tables */
}
```

---

## 🛠️ Testing Mobile Responsiveness in Chrome DevTools

1. Open `index.html` in Google Chrome.
2. Press `F12` or `Ctrl + Shift + I` (Windows) / `Cmd + Option + I` (Mac) to open DevTools.
3. Click the **Device Toolbar** icon (or press `Ctrl + Shift + M`).
4. Select target devices (e.g. **iPhone 12/13/14**, **Pixel 7**, **iPad Air**) or drag the screen width handle to test media query breakpoints.
