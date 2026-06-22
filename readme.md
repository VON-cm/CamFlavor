# CamFlavors - Restaurant Menu Ordering System

## Project Overview
CamFlavors is a university coursework project designed to demonstrate a dynamic restaurant menu ordering system using HTML, CSS, JavaScript, jQuery, JSON, and AJAX.

The system allows users to browse Cameroonian dishes, add items to an order, and automatically calculate billing totals in real time.

---

## Features
- Dynamic menu loading using AJAX
- JSON-based data handling
- Add-to-cart ordering system
- Quantity increment for duplicate items
- Automatic bill calculation
- Responsive design (desktop, tablet, mobile)
- Interactive UI with animations
- Error handling for failed AJAX requests

---

## Technologies Used
- HTML5
- CSS3
- JavaScript
- jQuery (CDN)
- JSON
- AJAX

---

## File Structure

restaurant-menu-ordering-system/

├── index.html  
├── menu.html  
├── about.html  
├── style.css  
├── app.js  
├── menu.json  
├── README.md  
└── images/  
&nbsp;&nbsp;&nbsp;&nbsp;├── eru.jpg  
&nbsp;&nbsp;&nbsp;&nbsp;├── ndole.jpg  
&nbsp;&nbsp;&nbsp;&nbsp;├── jollof-rice.jpg  
&nbsp;&nbsp;&nbsp;&nbsp;├── achu.jpg  
&nbsp;&nbsp;&nbsp;&nbsp;├── koki.jpg  
&nbsp;&nbsp;&nbsp;&nbsp;└── pepper-soup.jpg  

---

## Installation
1. Download or clone the project folder.
2. Ensure all files are in the same directory structure.
3. Open `index.html` in any modern web browser.

---

## Running the Project
- Start from `index.html`
- Navigate to Menu page
- Add items to order
- View live bill updates

---

## AJAX Implementation Explanation
The menu page uses jQuery AJAX (`$.ajax`) to load food items from `menu.json`.
The data is parsed and dynamically rendered into the UI as interactive menu cards.

If loading fails, an error message is displayed:
"Unable to load menu items. Please try again later."

---

## Testing Checklist

✓ Menu loads from JSON  
✓ AJAX works correctly  
✓ Images display properly  
✓ Add to order button works  
✓ Quantity updates correctly  
✓ Bill calculation is accurate  
✓ Responsive on desktop  
✓ Responsive on tablet  
✓ Responsive on mobile  

---

## Author
CamFlavors Development Team (University Coursework Project)