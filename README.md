# Web Development Laboratory (RU-100-01-00002-V2) — Set B

**Rungta International Skills University, Bhilai**  
School of Computer Science and Engineering  
Course: Web Development: HTML, CSS, and JavaScript

**Student Name:** Mohammad Afridi  
**ERP ID:** RU-26-02799  
**Program / Branch:** CSE (Cybersecurity)

## Folder Structure

```text
Mohammad-Afridi_RU-26-02799_CSE-Cybersecurity/
├── index.html                  # Hub linking to all 5 practicals
├── practical1.html             # Unit 1: Simple Travel Information Webpage (HTML5)
├── practical2.html             # Unit 2: Online Event Registration Page (HTML5 Form)
├── practical3/                 # Unit 3: Responsive College Course Page
│   ├── index.html
│   └── style.css               # External stylesheet (Grid, Flexbox, :hover, @media)
├── practical4/                 # Unit 4: Interactive Simple Calculator
│   ├── index.html
│   ├── style.css
│   └── script.js               # Separate functions, addEventListener(), DOM updates
└── practical5/                 # Unit 5: College Event Website (GitHub Pages)
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── hero-banner.jpg
        └── hackathon.jpg
```

## Practicals Summary

1. **Practical 1 – Unit 1: HTML Fundamentals** (`practical1.html`): Pure HTML5 webpage about *Jaipur – The Pink City* using semantic structure, page title, headings (`h1`–`h3`), two paragraphs, an unordered list of three places, `<br>`, `<hr>`, text formatting tags, and an HTML comment.
2. **Practical 2 – Unit 2: HTML5 Web Page Development** (`practical2.html`): Online event registration form for *TechNova 2026* with participant name, email, phone number, date of birth, event-category radio buttons, terms & conditions checkbox, Submit/Reset buttons, labels, and built-in validation.
3. **Practical 3 – Unit 3: CSS** (`practical3/index.html`, `practical3/style.css`): Responsive college course page featuring three course sections arranged with CSS Grid, styled via external CSS with hover pseudo-classes and tablet/mobile media queries.
4. **Practical 4 – Unit 4: JavaScript Fundamentals** (`practical4/index.html`, `practical4/style.css`, `practical4/script.js`): Interactive simple calculator with separate functions (`addNumbers`, `subtractNumbers`, `multiplyNumbers`, `divideNumbers`), division-by-zero checks, `addEventListener()`, and DOM output rendering.
5. **Practical 5 – Unit 5: Web Hosting and Deployment** (`practical5/`): *TechNova 2026* college event website with event name, date, venue, two-day schedule table, and contact details arranged into `css/` and `images/` folders for GitHub Pages deployment.

## How to Publish on GitHub & Enable GitHub Pages

1. Create a new **public** repository on GitHub (for example, `Web-Development-HTML-CSS-and-JavaScript-_Project`).
2. Push this local repository to GitHub:
   ```bash
   git remote add origin https://github.com/Nitishyadav9124/Web-Development-HTML-CSS-and-JavaScript-_Project.git
   git branch -M main
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. Wait ~1 minute and open the published URL:
   - Hub page: `https://nitishyadav9124.github.io/Web-Development-HTML-CSS-and-JavaScript-_Project/`
   - Practical 5 site: `https://nitishyadav9124.github.io/Web-Development-HTML-CSS-and-JavaScript-_Project/practical5/`
7. Share the respective public GitHub file links and the live GitHub Pages URL with your subject teacher.
