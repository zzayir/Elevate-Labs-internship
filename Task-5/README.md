# Task 5: Deploy a Static Website Using GitHub Pages

A complete, production-ready static website and automated deployment configuration built for hosting on **GitHub Pages**.

---

## 📁 Repository Structure

```
Task 5/
├── index.html                       # Entry point page formatted for GitHub Pages
├── style.css                        # Glassmorphism dark-mode styling
├── script.js                        # Interactive Git copy helper & checklist handler
├── .github/
│   └── workflows/
│       └── deploy.yml               # Automated GitHub Actions deployment workflow
├── GITHUB_PAGES_DEPLOYMENT_GUIDE.md # Complete deployment manual & troubleshooting
└── README.md                        # Documentation overview
```

---

## 🚀 How to Deploy to GitHub Pages

### Option 1: Automated GitHub Actions (Recommended)
1. Initialize Git in this directory:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for Task 5 GitHub Pages deployment"
   ```
2. Create a public repository on GitHub named `<yourusername>.github.io`.
3. Push code to `main` branch:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<yourusername>/<yourusername>.github.io.git
   git push -u origin main
   ```
4. The included `.github/workflows/deploy.yml` workflow will automatically deploy your site live to `https://<yourusername>.github.io`!

---

## 📚 Deployment Manual
For step-by-step instructions, branch options, custom domain setup, and common troubleshooting tips, refer to [GITHUB_PAGES_DEPLOYMENT_GUIDE.md](GITHUB_PAGES_DEPLOYMENT_GUIDE.md).
