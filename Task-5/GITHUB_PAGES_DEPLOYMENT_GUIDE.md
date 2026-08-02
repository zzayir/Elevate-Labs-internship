# Task 5 Guide: Hosting & Deploying Static Websites with GitHub Pages

GitHub Pages is a free, reliable static site hosting service offered by GitHub that takes HTML, CSS, and JavaScript files directly from a repository, runs them through an optional build process, and publishes a live website.

---

## 📌 1. Repository Naming Types

There are two primary types of GitHub Pages sites:

### A. User / Organization Site
- **Repository Name**: `<your-github-username>.github.io`
- **Published URL**: `https://<your-github-username>.github.io`
- **Location**: Must be placed in the `main` branch root folder.
- **Limit**: 1 User site per GitHub account.

### B. Project Site
- **Repository Name**: `any-project-name` (e.g. `books-api-ui`)
- **Published URL**: `https://<your-github-username>.github.io/any-project-name`
- **Location**: Can be served from `main` branch, `gh-pages` branch, or `/docs` folder.

---

## 🚀 2. Step-by-Step Deployment Guide (Git CLI)

### Step 1: Initialize Local Git Repository
Open your terminal in the static site folder and run:
```bash
git init
```

### Step 2: Stage and Commit Website Files
```bash
git add .
git commit -m "Initial commit for GitHub Pages deployment"
```

### Step 3: Create GitHub Repository & Link Remote
1. Go to [github.com/new](https://github.com/new).
2. Set Repository Name to `<yourusername>.github.io` (or any project name).
3. Ensure Visibility is set to **Public** (Free GitHub Pages requires public repos).
4. Run the remote link commands:
```bash
git branch -M main
git remote add origin https://github.com/<yourusername>/<yourusername>.github.io.git
git push -u origin main
```

---

## ⚙️ 3. Enabling GitHub Pages in Settings

1. Open your repository on GitHub.
2. Click the **Settings** tab near the top right.
3. In the left sidebar, click **Pages** (under the "Code and automation" section).
4. Under **Build and deployment**:
   - **Source**: Select `Deploy from a branch`.
   - **Branch**: Select `main` and root folder `/ (root)`.
5. Click **Save**.
6. Wait 1-2 minutes for the deployment workflow to complete.
7. Your live site will be accessible at: `https://<yourusername>.github.io`

---

## 🤖 4. Automated Deployment via GitHub Actions Workflow

This repository includes an automated GitHub Actions deployment workflow at `.github/workflows/deploy.yml`.

### How it Works:
- Every time you push a new commit to the `main` branch (`git push origin main`), GitHub automatically triggers a build runner.
- The runner checks out your code and deploys it directly to GitHub Pages without manual setting adjustments.

---

## 🛠️ 5. Troubleshooting & Best Practices

| Issue | Cause | Solution |
| :--- | :--- | :--- |
| **404 Not Found** | Missing `index.html` in root directory | Ensure `index.html` is spelled in lowercase and placed in the top-level root folder. |
| **Broken CSS / Images** | Using absolute pathing (e.g. `/style.css`) | Change paths to relative (e.g. `./style.css` or `style.css`). |
| **Case Sensitivity Error** | Linux servers are case-sensitive | Ensure filenames in HTML match exact casing on disk (`image.PNG` vs `image.png`). |
| **Changes not updating** | Browser cache | Hard-refresh using `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac). |
