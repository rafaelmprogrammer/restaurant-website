# 🍽️ Seda Lounge: Restaurant Website

[![Build and deploy](https://github.com/rafaelmprogrammer/restaurant-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/rafaelmprogrammer/restaurant-website/actions/workflows/deploy.yml)
![React 19](https://img.shields.io/badge/React-19-61DAFB)
![React Router 7](https://img.shields.io/badge/React%20Router-7-CA4245)
[![License: All rights reserved](https://img.shields.io/badge/License-All%20rights%20reserved-lightgrey.svg)](LICENSE)

**Live demo:** https://rafaelmprogrammer.github.io/restaurant-website/

A responsive, bilingual (Portuguese and English) website for a restaurant, built with React as the **final project of the Front-end module at Tokio School (grade: 96/100)**. Visitors can browse the menu and specialities, see group menus and events, and book a table online.

> **Seda Lounge is a fictional restaurant.** The project was first designed around a real restaurant in Leiria; for the public portfolio version the name, logo and map location were replaced (the map now points to a generic spot in Évora), and a banner on every page says it is a demo. Reservations made on the demo are not real.

## 🎥 Demo

![Demo: home page, menu filters in Portuguese and English, specialities, events, and the booking form with validation](docs/restaurant-demo.gif)

*A short tour (personal data in the form is blurred). [Watch it in full quality (MP4)](docs/restaurant-demo.mp4).*

## 📸 Screenshots

| Home | Menu & takeaway |
|---|---|
| ![Home page with the demo banner, logo and dish gallery](docs/screenshots/1-home.jpg) | ![Menu with filters for meat, fish, vegetarian, starters and takeaway](docs/screenshots/2-menu.jpg) |
| **House specialities** | **Events** |
| ![Specialities page with three signature dishes](docs/screenshots/3-specialities.jpg) | ![Events carousel with Fado Night and Sunday Brunch](docs/screenshots/4-events.jpg) |
| **Event page** | **Reservations** |
| ![Fado Night event page](docs/screenshots/5-event-detail.jpg) | ![Booking form with guests, date and time pickers](docs/screenshots/6-reservations.jpg) |

## 🚀 Features

* **Online reservations:** date picker, time slots, form validation (required fields, 9-digit phone number) and a daily booking limit; the form is sent with Formspree.
* **Menu & takeaway, specialities, group menus and events,** each with its own page and detail views.
* **Portuguese and English** with `react-i18next`; the language can be switched from the navigation bar.
* **Cookie consent** and pages for the privacy policy, cookies policy and legal notice (GDPR).
* **Responsive layout** for mobile, tablet and desktop.
* **Location map** using a Google Maps embed (no API key needed).

## 📊 Lighthouse (PageSpeed Insights, 18 Dec 2026)

| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| **Mobile** | 98 | 100 | 100 | 100 |
| **Desktop** | 100 | 100 | 100 | 100 |

## 💻 Tech stack

| Technology | Purpose |
|---|---|
| **React 19** | User interface |
| **React Router 7** | Client-side routing |
| **React Bootstrap / Bootstrap 5** | Layout and components |
| **react-i18next** | Portuguese and English translations |
| **react-calendar**, **react-phone-input-2** | Reservation form |
| **Formspree** | Sending the reservation form |
| **GitHub Actions + GitHub Pages** | Build and publish on every push |

## ▶️ Run it locally

You need **Node.js 18 or newer**.

```bash
npm install
npm start          # http://localhost:3000/restaurant-website
npm run build      # production build in the build/ folder
```

## 📂 Project structure

```text
src/
├── assets/          # Images and logo
├── components/      # Navbar, Footer, CookieConsent, DemoBanner, MenuItem, SubHeading
├── constants/       # Central imports for images and data
├── pages/           # One folder per page (Home, Reservas, Eventos, menus, legal pages...)
├── styles/          # Global CSS: variables, layout, typography, utilities
├── i18n.js          # Portuguese and English texts
└── App.js           # Routes
```

## ✨ Improvements after grading

1. **Published online** with GitHub Pages, built automatically by GitHub Actions on every push.
2. **Fictional brand** (name, logo, map location) and a demo banner, so the site cannot be mistaken for a real restaurant.
3. **No API key in the browser:** the Google Maps JavaScript API was replaced by a simple map embed.
4. **Lighter images:** the background and gallery photos went from about 15 MB to under 1 MB in total.
5. **Clean build:** every lint warning was fixed, and the build now fails if a new one appears.

## 📄 License

**All rights reserved.** The code is public so it can be read and evaluated (for example, by recruiters), but it may not be copied, modified, reused or submitted as someone else's work without my written permission. See [LICENSE](LICENSE).

## 🙏 Credits

* **Developer:** Rafael Matos
* **Academic context:** final project of the Front-end module at Tokio School.
* **Design base:** the layout started from the free *Gericht* restaurant template (JavaScript Mastery) and was rebuilt and extended with new pages, reservations, translations and legal pages.
* **Photos:** used for study purposes only.

This is a non-commercial study project.
