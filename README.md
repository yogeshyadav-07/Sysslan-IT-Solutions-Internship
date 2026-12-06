# 🎟️ EVENTORA — Premium Event Ticket Booking Platform

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/Responsive-Mobile%20%7C%20Tablet%20%7C%20Desktop-8b5cf6?style=for-the-badge)](#responsive-design)

> **Discover Moments. Experience Something Extraordinary.**  
> A commercial-grade, responsive Event Discovery & Ticket Booking web platform built with pure **HTML5, CSS3, and Vanilla JavaScript** as part of the **Front-End Development Internship at Sysslan IT Solutions**.

---

## 🌐 Repository & Live Links

- **GitHub Repository:** [yogeshyadav-07/Sysslan-IT-Solutions-Internship](https://github.com/yogeshyadav-07/Sysslan-IT-Solutions-Internship)
- **Live Demo (GitHub Pages):** [`https://sysslan-it-solutions-internship.vercel.app`](https://sysslan-it-solutions-internship.vercel.app)

---

## ✨ Key Features

### 🎨 UI/UX & Visual Architecture
- **Day & Night Theme Switcher:** Launches in a crisp **Day (Light) Mode** by default with an instant **Night (Dark) Mode** toggle saved persistently in `localStorage`.
- **Cinematic Hero Experience:** Full-screen autoplaying, muted, looping concert video background with high-resolution fallback photography, gradient overlays, and an interactive **Spotlight Image Slider**.
- **Glassmorphism & Micro-Interactions:** Frosted-glass cards, smooth hover elevations, scroll-reveal animations, toast notifications, and reduced-motion accessibility support.
<img width="1342" height="646" alt="image" src="https://github.com/user-attachments/assets/bf28b075-c2ac-45ae-993d-6fd8f53452f9" />

### 🔍 Event Discovery & Filtering
- **12 Curated Indian Events:** Covers **Movies, Concerts, Sports, Theatre, Festivals, and Comedy Shows** across major cities including **Mumbai, Delhi, Bengaluru, Hyderabad, Pune, and Raipur**.
- **Real-Time Search & Filtering:** Search dynamically by event title, city, or venue; filter via interactive category cards or dropdowns; and sort by price or date without page reloads.
- **Featured Events Carousel & Gallery Lightbox:** Horizontal featured event slider and a responsive photo gallery with a full-screen lightbox modal.
<img width="1364" height="641" alt="image" src="https://github.com/user-attachments/assets/9e02cffa-adaa-4e7f-a577-2bfc4c2dab98" />

### 🎫 Interactive Demo Booking System
- **Dynamic Price Calculator:** Automatically computes ticket totals (`Unit Price × Quantity`) as you select events or adjust ticket counts.
- **Client-Side Form Validation:** Validates full name, email format, 10-digit Indian mobile numbers, and ticket limits (`1–10`).
- **Persistent `localStorage` Pass History:** Generates a unique demo booking reference (`EVT-XXXXXX`), displays an instant digital pass receipt, and stores reservations inside **My Bookings**.
<img width="1334" height="634" alt="image" src="https://github.com/user-attachments/assets/c56e22ac-d5fb-4bca-9ba2-5277d10e9058" />

> **Frontend Demo Disclaimer:** This application is a standalone frontend demonstration. No real payment gateways are integrated, and no actual seats or commercial tickets are issued.

---

## 🛠️ Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Structure** | Semantic HTML5 |
| **Styling** | Custom CSS3 (CSS Variables, Grid, Flexbox, Glassmorphism, Media Queries) |
| **Interactivity** | Vanilla JavaScript (ES6+, DOM Manipulation, `localStorage`, IntersectionObserver) |
| **Typography & Icons** | Google Fonts (`Plus Jakarta Sans` & `Inter`), Font Awesome 6 |

*Zero external frontend frameworks (no React, Bootstrap, or Tailwind CSS) were used, strictly adhering to internship guidelines.*

---

## 📂 Project Folder Structure

```text
Sysslan-IT-Solutions-Internship/
│
├── index.html          # Main entry point (contains full standalone markup & assets)
├── css/
│   └── style.css       # Custom stylesheet (optional modular split)
├── js/
│   └── script.js       # Vanilla JavaScript application logic (optional modular split)
└── README.md           # Project documentation
```

---

## 🚀 Getting Started (Local Setup)

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yogeshyadav-07/Sysslan-IT-Solutions-Internship.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd Sysslan-IT-Solutions-Internship
   ```
3. **Run the project:**
   - Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari), **or**
   - Launch with the **Live Server** extension in VS Code for hot-reloading.

---

## ☁️ Deployment Guide

### Option 1: GitHub Pages
1. Push `index.html` (and any modular folders) to the `main` branch of `Sysslan-IT-Solutions-Internship`.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose `main` branch and `/ (root)` folder, then click **Save**.
5. Your site will be live within 1–2 minutes at `https://yogeshyadav-07.github.io/Sysslan-IT-Solutions-Internship/`.

### Option 2: Netlify Drop
1. Visit [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop your project folder onto the browser window for instant HTTPS hosting.

---

## 📋 Internship Task Milestones Completed

- [x] **Level 1:** Semantic page structure, sticky navigation, hero introduction, event listings, and multi-column footer.
- [x] **Level 2:** Custom typography, Day/Night theme system, consistent spacing, and glassmorphic UI cards.
- [x] **Level 3:** 12 distinct event cards with high-resolution online photography, icons, venue metadata, and pricing.
- [x] **Level 4:** Interactive modals, live search/category/sort filtering, validated booking form, dynamic price calculator, and `localStorage` persistence.
- [x] **Level 5:** Full responsiveness across mobile, tablet, and desktop viewports with keyboard accessibility (`Esc` modal closing) and smooth navigation.

---

## 👨‍💻 Author & Copyright

**Yogesh Kumar Yadav**  
*Front-End Development Intern — Sysslan IT Solutions*  
- GitHub: [@yogeshyadav-07](https://github.com/yogeshyadav-07)

&copy; 2026 **Yogesh Kumar Yadav** | EVENTORA — Sysslan IT Solutions Front-End Internship. All Rights Reserved.
