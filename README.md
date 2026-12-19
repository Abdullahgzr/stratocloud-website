# StratoCloud — Cloud Hosting Website

StratoCloud is a modern, responsive 5-page cloud hosting website built using HTML5, CSS3, JavaScript, and Bootstrap 5. It was created as a first-semester web development project to showcase how a real cloud infrastructure provider presents its hosting plans, domain search tools, server status updates, and customer support. The site is hosted on GitHub and deployed live using Vercel.

**Live Website:** [https://stratocloud-website.vercel.app](https://stratocloud-website-project.vercel.app)

---

## Key Features & Pages

The website is organized into five clean, mobile-friendly pages with a shared navigation bar and footer:

- **Home (`index.html`):** Introduces StratoCloud with a clear call to action, a quick platform overview showing uptime and latency numbers, and three cards explaining key features like NVMe storage, free SSL protection, and daily backups.
- **Plans (`plans.html`):** Displays three hosting packages (**Starter**, **Pro**, and **Business**) tailored for personal sites, growing apps, and larger workloads. Includes an interactive **Monthly / Yearly toggle** built with JavaScript that automatically calculates and updates a 20% yearly discount.
- **Domains (`domains.html`):** Features a live, interactive domain search bar where visitors can type a website name and immediately see whether it is available or already taken, alongside pricing cards for popular extensions (`.com`, `.dev`, `.io`, and `.net`).
- **Status (`status.html`):** Provides a server monitoring dashboard showing real-time status badges and uptime progress bars across four global data centers (Singapore, Frankfurt, US East, and London).
- **Contact (`contact.html`):** Includes company contact details and a working support form that checks user inputs and shows an instant confirmation message when submitted.

---

## Technologies Used

- **HTML5 & CSS3:** Used to structure all five pages and apply a custom dark slate and blue color theme.
- **Bootstrap 5.3:** Provides a responsive grid layout, mobile navigation menu, cards, and clean form styling across desktop and phone screens.
- **JavaScript (ES6):** Powers the interactive pricing switch, the domain availability checker, and the contact form feedback without needing any backend server.
- **Font Awesome 6 & Custom SVG:** Adds crisp icons across the interface along with a custom cloud logo favicon in the browser tab.
- **GitHub & Vercel:** Used for version control and automatic live deployment whenever new changes are pushed.

---

## Folder Structure

```text
stratocloud-website/
├── index.html          # Main landing page
├── plans.html          # Hosting packages and billing toggle
├── domains.html        # Domain search tool and TLD pricing
├── status.html         # Global server uptime dashboard
├── contact.html        # Support form and contact information
├── css/
│   └── style.css       # Custom colors, layout rules, and dark theme styles
├── js/
│   └── script.js       # Interactive features (billing switch, domain search, form)
└── images/
    └── favicon.svg     # Custom cloud logo icon
