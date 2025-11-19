# Registration Web App

A pure client-side college assignment demo showcasing an online application / registration form built with **HTML**, **CSS**, **JavaScript**, and **jQuery**. The form validates user input on the client side, stores submissions in localStorage, and displays a formatted confirmation card instantly—no server required.

## Features

- Responsive form layout with modern styling and smooth animations
- Client-side validation with inline error messages
- jQuery-powered form handling for better UX
- Instant confirmation display without page reload
- Submissions stored in browser localStorage for demo purposes

## Getting Started

1. Open `index.html` directly in any modern browser (Chrome, Firefox, Edge, Safari)
2. Fill out the registration form with your details
3. Click **Submit Application** to see the formatted response appear instantly

### Quick Launch Options

**Option 1: Double-click `index.html`**  
Simply open the file in your file explorer and double-click to launch in your default browser.

**Option 2: VS Code Live Server**  
If you have the Live Server extension installed:
- Right-click `index.html` → **Open with Live Server**

**Option 3: Python Simple HTTP Server**  
```powershell
cd d:\WEBTECHNOLOGY-TWO-ASSIGNMNETS\Registration-web-app
python -m http.server 8000
```
Then visit `http://localhost:8000`

**Option 4: Node.js HTTP Server**  
```powershell
npx http-server -p 8000
```

### Deploying to Cloud Platforms

Since this is a static HTML/CSS/JS app, you can deploy it to any of these free hosting services:

- **GitHub Pages**: Push to a repository and enable Pages in settings
- **Netlify**: Drag and drop the folder to netlify.com/drop
- **Vercel**: Import the project folder using the Vercel CLI or web dashboard
- **Surge.sh**: Run `npx surge` from the project directory
- **Cloudflare Pages**: Connect your Git repository or upload directly

## Project Layout

```
Registration-web-app/
├── index.html          # Main registration form page
├── assets/
│   ├── css/style.css  # Styling and animations
│   └── js/app.js      # jQuery validation & submission logic
└── README.md
```

## How It Works

1. **Form Validation**: JavaScript validates all fields (name, email, phone, program, intake, consent) before accepting submission
2. **Data Processing**: On successful validation, the script generates a unique application ID and timestamp
3. **Storage**: Submission data is saved to browser localStorage as a JSON array
4. **Display**: A formatted confirmation card appears with all submitted details
5. **Reset**: Form clears after successful submission, ready for the next entry

## Viewing Past Submissions

Open your browser's Developer Tools (F12) → Console, then run:
```javascript
JSON.parse(localStorage.getItem('applications'))
```

This will show all stored applications from the current browser session.

---

Built for college assignment requirements. Feel free to customize fields, styling, or validation rules to match your specific rubric.
