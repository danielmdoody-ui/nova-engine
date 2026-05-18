# DEPLOY.md

## Deploy Nova Engine for Free (Beginner-Friendly)

This guide assumes you have never deployed a website before.

It covers:
- Hosting this site for free on Cloudflare Pages
- Connecting your own custom domain
- Turning on HTTPS
- Common mistakes and fixes
- Ways to get a domain for free (or almost free)

---

## 1) What you need first

1. A GitHub account: https://github.com/
2. A Cloudflare account: https://dash.cloudflare.com/sign-up
3. This project in a GitHub repository
4. (Optional) A domain name you already own

If you do not have a domain yet, skip to the [Free domain options](#9-free-domain-options) section first.

---

## 2) Put your project on GitHub

If your code is only on your computer, do this once.

### 2.1 Create a new empty repo on GitHub

1. Go to https://github.com/new
2. Name it (example: `nova-engine-site`)
3. Keep it Public or Private (either works)
4. Click `Create repository`

### 2.2 Push your local project to that repo

Run these commands in this project folder:

```bash
git init
git add .
git commit -m "Initial site commit"
git branch -M main
git remote add origin https://github.com/danielmdoody-ui/nova-engine.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO` with your actual values.

If Git asks for login, complete the browser login flow.

---

## 3) Deploy to Cloudflare Pages (free hosting)

### 3.1 Create the Pages project

1. Open Cloudflare dashboard: https://dash.cloudflare.com/
2. In left menu, go to `Workers & Pages`
3. Click `Create`
4. Choose `Pages`
5. Choose `Connect to Git`
6. Authorize GitHub if asked
7. Select your repository

### 3.2 Build settings for this Vite project

When Cloudflare asks for build settings, use:

- Framework preset: `Vite`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: leave blank (unless your app is in a subfolder)

Then click `Save and Deploy`.

Cloudflare will build and publish your site. This usually takes 1-3 minutes.

You will get a default URL like:
- `https://your-project-name.pages.dev`

Open it and confirm the site loads.

---

## 4) Add your custom domain

There are two cases:

- `www.example.com` (subdomain): easiest
- `example.com` (apex/root domain): needs nameserver setup with Cloudflare

Cloudflare custom domain docs: https://developers.cloudflare.com/pages/configuration/custom-domains/

### 4.1 In Pages, add the domain

1. Cloudflare Dashboard -> `Workers & Pages`
2. Open your Pages project
3. Go to `Custom domains`
4. Click `Set up a domain`
5. Enter your domain (example `www.example.com`)
6. Click continue

Cloudflare will show DNS instructions.

### 4.2 Update DNS at your domain registrar

Your registrar is where you bought the domain (Namecheap, GoDaddy, Porkbun, etc).

Follow Cloudflare's exact record values. Commonly:

- For `www`: create a `CNAME` to your `*.pages.dev` target shown in Cloudflare
- For apex (`example.com`): Cloudflare may require your domain zone to use Cloudflare nameservers first

Important: Add the domain in Pages first, then DNS. Do not only create random DNS records without adding it in the Pages UI.

---

## 5) HTTPS (SSL) on custom domain

When DNS is correct, Cloudflare automatically provisions HTTPS certificate.

Checklist:

1. In Pages -> `Custom domains`, domain should show `Active`
2. Open `https://yourdomain.com`
3. If it fails at first, wait up to 24 hours for DNS propagation (often much faster)

---

## 6) Auto-deploy on every change

After setup, each `git push` to your main branch triggers a new deployment automatically.

Typical flow:

```bash
git add .
git commit -m "Update landing page"
git push
```

Cloudflare rebuilds and publishes.

---

## 7) Troubleshooting

### White page or broken styling

- Make sure build command is `npm run build`
- Make sure output directory is `dist`
- Check deployment logs in Cloudflare Pages

### Domain not working yet

- DNS might still be propagating (can take minutes to 24h)
- Verify you added the domain in Pages UI (not just DNS)
- Re-check DNS records for typos

### `www` works, root domain does not

- Root/apex often needs additional DNS setup
- In Cloudflare, ensure apex record exists as instructed
- Consider setting one as primary and redirecting the other

### Build fails

- Confirm `package.json` has a working `build` script
- Run locally first:

```bash
npm install
npm run build
```

If local build fails, fix that first.

---

## 8) Alternative free hosts with custom domains

If you prefer not to use Cloudflare Pages:

- Vercel: https://vercel.com/docs/domains/working-with-domains/add-a-domain
- Netlify: https://docs.netlify.com/manage/domains/manage-domains/assign-a-domain-to-your-site-app/
- GitHub Pages: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site?platform=windows

All three support custom domains on free tiers for many personal/small projects.

---

## 9) Free domain options

Reality check: truly free top-level domains (`yourname.com`, `yourname.dev`, etc.) are rare.

Most "free domain" offers are either:
- free subdomains, or
- free for 1 year (then paid renewal)

### Option A: Free subdomain (most reliable free option)

You do not own the root domain, but you can still have a public address.

Examples:
- DuckDNS (`something.duckdns.org`): https://www.duckdns.org/
- No-IP free hostnames: https://www.noip.com/free
- EU.org free subdomains (manual review): https://nic.eu.org/

Pros:
- $0 cost
- Quick to start

Cons:
- Less professional branding
- You depend on that provider's domain

### Option B: Student offers (free for limited time)

If you are a verified student:
- GitHub Student Developer Pack: https://github.com/education/students
- Name.com student domain offer page: https://www.name.com/partner/github-students

Pros:
- Real custom domain experience
- Good for portfolio projects

Cons:
- Usually limited-time (commonly 1 year)
- Renewal usually costs money later

### Option C: Promo domains from registrars

Sometimes registrars offer first-year discounts or free first year, but renewals are paid.

Pros:
- Real domain ownership experience

Cons:
- Not truly free long-term

---

## 10) Recommended path (simple + beginner-safe)

1. Deploy on Cloudflare Pages first using the free `pages.dev` URL
2. Confirm site works
3. Add a custom domain only after deployment is stable
4. If budget is zero now, start with a free subdomain
5. Move to a paid domain later when ready

---

## 11) Final checklist

- Repo pushed to GitHub
- Pages project created
- Build command `npm run build`
- Output directory `dist`
- `*.pages.dev` URL works
- Custom domain added in Pages
- DNS records set correctly
- HTTPS works on custom domain

You're live.
