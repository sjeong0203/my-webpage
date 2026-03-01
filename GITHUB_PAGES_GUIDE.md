# SHE3volution — GitHub Pages Deployment Guide

A step-by-step guide to deploying the SHE3volution website via GitHub Pages (free hosting).

---

## What You Need

- A GitHub account (free): https://github.com
- The website files from this folder

---

## Option A: Deploy from GitHub.com (No Terminal Required)

### Step 1 — Create a GitHub Repository

1. Sign in to GitHub
2. Click the **+** icon (top right) → **New repository**
3. Name it exactly: `she3volution` (or `she3volution.com.au` if you prefer)
4. Set visibility to **Public**
5. Do NOT initialise with a README
6. Click **Create repository**

### Step 2 — Upload the Website Files

1. On the new repository page, click **uploading an existing file**
2. Drag and drop ALL files and folders:
   - `index.html`
   - `css/` (folder)
   - `js/` (folder)
3. Write a commit message: `Initial site launch`
4. Click **Commit changes**

### Step 3 — Enable GitHub Pages

1. Go to your repository → **Settings** → **Pages** (left sidebar)
2. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
3. Click **Save**
4. Wait 1–2 minutes, then visit:
   `https://[YOUR-GITHUB-USERNAME].github.io/she3volution/`

---

## Option B: Deploy via Terminal (Recommended for Updates)

### Prerequisites

- Git installed: https://git-scm.com/downloads
- Node.js not required — this is plain HTML

### Steps

```bash
# 1. Clone your repository (replace YOUR-USERNAME)
git clone https://github.com/YOUR-USERNAME/she3volution.git
cd she3volution

# 2. Copy your website files into this folder
# (copy index.html, css/, js/ into the cloned folder)

# 3. Stage and commit
git add .
git commit -m "Launch SHE3volution website"

# 4. Push to GitHub
git push origin main
```

GitHub Pages will automatically update within 1–2 minutes.

---

## Option C: Custom Domain (she3volution.com.au)

Once you have a domain registered (e.g., via Crazy Domains, VentraIP, Namecheap):

### Step 1 — Add CNAME file to repository

Create a file named `CNAME` (no extension) in the root folder containing only:

```
she3volution.com.au
```

### Step 2 — Configure DNS at your domain registrar

Add the following DNS records:

| Type  | Name | Value                         |
|-------|------|-------------------------------|
| A     | @    | 185.199.108.153               |
| A     | @    | 185.199.109.153               |
| A     | @    | 185.199.110.153               |
| A     | @    | 185.199.111.153               |
| CNAME | www  | YOUR-USERNAME.github.io       |

DNS changes take 24–48 hours to propagate.

### Step 3 — Enable custom domain in GitHub

1. Repository → **Settings** → **Pages**
2. Under **Custom domain**, enter: `she3volution.com.au`
3. Click **Save**
4. Check **Enforce HTTPS** (once DNS propagates)

---

## Setting Up the Contact Form

The contact form currently shows a success message in the browser but does not send emails. To make it functional:

### Option 1: Formspree (Free tier available)

1. Sign up at https://formspree.io
2. Create a new form — copy your form ID
3. In `index.html`, change the contact form action:
   ```html
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```
4. Remove `novalidate` from the form tag
5. Remove the `e.preventDefault()` in `js/main.js` for the contact form

### Option 2: Netlify Forms (if hosting on Netlify instead)

Add `data-netlify="true"` to the form element and deploy on Netlify (netlify.com).

---

## Setting Up the Newsletter Form

### Recommended: Mailchimp (Free up to 500 contacts)

1. Create a Mailchimp account: https://mailchimp.com
2. Create an Audience (mailing list)
3. Go to **Audience** → **Signup forms** → **Embedded forms**
4. Copy the form `action` URL (looks like `https://mailchimp.us1.list-manage.com/subscribe/post?...`)
5. In `index.html`, replace `[NEWSLETTER_FORM_ACTION]` with this URL
6. Add `method="POST"` and the required Mailchimp hidden fields

### Alternative: Beehiiv, ConvertKit, Buttondown
All support embedded forms. Follow their respective embed documentation.

---

## Updating the Site

After initial deployment, to update content:

1. Edit the relevant file(s) locally
2. Commit and push:
   ```bash
   git add .
   git commit -m "Update episode list"
   git push origin main
   ```
3. GitHub Pages updates automatically within 1–2 minutes.

---

## File Structure

```
she3volution/
├── index.html          ← Main (and only) page
├── css/
│   └── style.css       ← All styles
├── js/
│   └── main.js         ← Navigation, forms, utilities
├── CNAME               ← Add this when using custom domain
├── GITHUB_PAGES_GUIDE.md
└── CONTENT_CHECKLIST.md
```

---

*Deployment guide for SHE3 Pty Ltd. Last updated March 2026.*
