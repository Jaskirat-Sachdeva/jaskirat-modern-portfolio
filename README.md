# Jaskirat Modern Portfolio

A modern, responsive software engineering portfolio built with **Next.js**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **EmailJS**.

It is designed so you mainly edit one file:

```text
src/data/siteContent.ts
```

That file controls your name, intro, skills, experience, projects, certifications and links.

---

## What this includes

- Modern dark/futuristic portfolio design
- Fully responsive mobile/tablet/desktop layout
- Sticky responsive navigation with mobile menu
- Hero section
- About section
- Skills chips
- Experience timeline supporting 4+ roles
- Projects grid supporting 8+ projects
- Project category filters
- Certification cards supporting 5+ certificates
- LinkedIn/GitHub/CV placeholders
- Working contact form via EmailJS once configured
- Clean file structure
- Deployment-ready for Vercel or Netlify

---

## 1. Prerequisites

Install these first:

- Node.js LTS: https://nodejs.org
- VS Code: https://code.visualstudio.com
- Git: https://git-scm.com

Check Node is installed:

```bash
node -v
npm -v
```

---

## 2. Setup

Unzip the project, then open terminal inside the folder:

```bash
cd jaskirat-modern-portfolio
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 3. Where to edit your content

Open:

```text
src/data/siteContent.ts
```

Edit these sections:

### Personal info

```ts
export const personalInfo = {
  name: "Jaskirat Sachdeva",
  role: "Software Engineer",
  email: "ADD_YOUR_EMAIL_HERE",
  github: "ADD_YOUR_GITHUB_URL_HERE",
  linkedin: "ADD_YOUR_LINKEDIN_URL_HERE",
  cv: "ADD_YOUR_CV_URL_OR_PUBLIC_FILE_PATH_HERE"
};
```

If you do not add a real link, the related button will stay hidden.

### Experience

Add your 4 experiences inside:

```ts
export const experiences = [...]
```

Each experience has:

```ts
{
  company: "Company Name",
  role: "Role Title",
  dates: "MM/YYYY - Present",
  description: [
    "Bullet point one.",
    "Bullet point two."
  ]
}
```

### Projects

Add your 7-8 projects inside:

```ts
export const projects = [...]
```

Each project has:

```ts
{
  title: "Project Name",
  category: "Personal",
  description: "Short project description.",
  tech: ["React", "Python", "C++"],
  image: "/projects/project-image.png",
  github: "ADD_GITHUB_LINK_HERE",
  demo: "ADD_YOUTUBE_DEMO_LINK_HERE",
  featured: true
}
```

### Certifications

Add your 5 certificates inside:

```ts
export const certifications = [...]
```

Each certificate has:

```ts
{
  title: "Certification Name",
  provider: "Provider Name",
  date: "Month Year",
  description: "Short description.",
  link: "ADD_CERTIFICATE_LINK_HERE"
}
```

---

## 4. How to add images

Put project screenshots here:

```text
public/projects/
```

Example:

```text
public/projects/telemetry-dashboard.png
```

Then in `siteContent.ts` use:

```ts
image: "/projects/telemetry-dashboard.png"
```

To replace the profile image, put your image in:

```text
public/profile.png
```

Then update:

```ts
profileImage: "/profile.png"
```

---

## 5. Contact form setup with EmailJS

The contact form is built, but it needs EmailJS keys before it can send emails.

### Step 1
Create an EmailJS account:

https://www.emailjs.com/

### Step 2
Create an Email Service.

### Step 3
Create an Email Template.

Your template should support these variables:

```text
first_name
last_name
reply_to
topic
message
```

### Step 4
Create a file called `.env.local` in the root folder:

```bash
cp .env.example .env.local
```

Then fill in:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Restart the dev server:

```bash
npm run dev
```

If these keys are missing, the form will show a configuration error instead of sending.

---

## 6. Useful commands

Run locally:

```bash
npm run dev
```

Build production version:

```bash
npm run build
```

Run production build locally:

```bash
npm run start
```

Lint:

```bash
npm run lint
```

---

## 7. Deploy to Vercel

1. Push this project to GitHub.
2. Go to https://vercel.com
3. Import the GitHub repo.
4. Add your EmailJS environment variables in Vercel Project Settings.
5. Deploy.

Vercel will automatically run:

```bash
npm run build
```

---

## 8. Deploy to Netlify

1. Push this project to GitHub.
2. Go to https://netlify.com
3. Import the repo.
4. Build command:

```bash
npm run build
```

5. Publish directory:

```text
.next
```

For easiest Next.js deployment, Vercel is recommended.

---

## 9. What to customise next

- Replace placeholder project images
- Add real GitHub links
- Add real YouTube demo links
- Add certificate links
- Add your CV link or upload CV to `public/`
- Configure EmailJS
- Adjust colours in `tailwind.config.ts`
- Adjust section text in `siteContent.ts`

---

## 10. Notes

This is a professional starter portfolio. It is designed to be easy to edit and extend rather than hard-coded everywhere.
