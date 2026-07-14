# Isobel Coffee Works — Local Business Website

Built for **Future Interns — Full Stack Web Development Task 3 (2026)**

**Author:** Karthik G V

---

## 📌 Project Overview

This project is a professional business website developed for **Isobel Coffee Works**, a local coffee powder manufacturing and retail business located in Bengaluru, Karnataka.

The website was created to improve the business's digital presence and help customers easily discover:

- Business information
- Coffee products and services
- Contact details
- Business location
- WhatsApp support
- Customer testimonials

---


## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript

This project uses a lightweight static website architecture with no external dependencies or server requirements.

---

## 📂 Project Structure

```text
isobel-coffee-website/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
├── PITCH.md
└── README.md

## ✨ Features implemented

**Required by the task:**
- ✅ Home page with clear value proposition
- ✅ Services/menu section (with category tabs: Coffee / Breakfast / Bakes)
- ✅ About section telling the business's story
- ✅ Contact & location section

**Bonus features (also implemented):**
- ✅ Google Maps embed
- ✅ WhatsApp click-to-chat button (header, contact section, and a floating button)
- ✅ Click-to-call button
- ✅ Contact form (mailto fallback out of the box; one-line Formspree swap for real inbox delivery)
- ✅ Gallery section
- ✅ Testimonials/reviews section
- ✅ Fully responsive (mobile-first nav, stacking layouts, touch-friendly buttons)
- ✅ SEO meta tags + Open Graph tags

## 🛠️ Tech Stack

Plain **HTML / CSS / JavaScript** — no build step, no dependencies. This was a deliberate choice for this task: a real small-business owner needs something that's trivial to host anywhere (including free static hosting) with no ongoing server costs.

## 🚀 Running locally

Just open `index.html` in a browser, or serve it:
```bash
python -m http.server 8000
# visit http://localhost:8000

Netlify link -> task2-localbussiness-148dbb.netlify.app
```

## 🌐 Deployment (free options)

- **Netlify Drop** — drag the folder onto https://app.netlify.com/drop
- **GitHub Pages** — push to a repo, enable Pages on the `main` branch
- **Vercel** — import the repo, framework preset "Other"

Once deployed, use that link as your "live website demo" for the submission.

## 🔗 Connecting this to your Task 2 Mini CRM (suggestion)

The contact form here is static by design (matches this task's brief — a lean business site, not an app). If you want to show a genuinely end-to-end pipeline in your portfolio, point this form's fetch call at your Task 2 CRM's `POST /api/leads` endpoint instead of the mailto fallback — every inquiry from this café site would then land directly in that lead dashboard with `source: "cafe-website"`. That's a strong, honest story for an interview: "I built the lead-capture site and the CRM that receives its leads."

## 📤 Submission checklist (Future Interns — Task 3)

- [ ] Business chosen and owner actually spoken to
- [ ] All placeholder content replaced with real details
- [ ] `PITCH.md` filled in with real answers
- [ ] Deployed to a live URL
- [ ] Pushed to a public GitHub repository
- [ ] Screenshots/demo shared on LinkedIn, tagging Future Interns

## 📄 License

Free to use and adapt for real client work.
