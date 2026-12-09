# StudyShelf

A free textbook website: public book pages with an in-browser PDF viewer and download button, plus a private `/admin` page where the owner uploads books. Built with Next.js, Supabase and Vercel.

## 1. Set up Supabase (free)
1. Create a project at supabase.com.
2. Open **SQL Editor**, paste the contents of `supabase.sql`, and run it.
3. Open **Authentication > Users > Add user**, and create your admin email and password.
4. Open **Authentication > Sign In / Providers** and turn **off** "Allow new users to sign up", so only you can log in.
5. Open **Project Settings > API** and copy the Project URL and the anon public key.

## 2. Run locally
```
npm install
cp .env.example .env.local      # paste your Supabase URL and anon key
npm run dev
```
Open http://localhost:3000/admin, sign in, and upload a book.

## 3. Push to GitHub
```
git init
git add .
git commit -m "First version"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/bookshelf.git
git push -u origin main
```

## 4. Publish on Vercel
1. Go to vercel.com, choose **Add New > Project**, and import the repo.
2. Add the environment variables from `.env.example` (set `NEXT_PUBLIC_SITE_URL` to your final domain).
3. Click **Deploy**.

From then on, every `git push` redeploys. Books uploaded in `/admin` appear on the site within about a minute, with no redeploy needed.

## Notes
- Supabase's free plan limits each file to 50 MB. Compress larger PDFs, or upgrade.
- Book page URLs look like `/books/fbise/9/mathematics`, and `/sitemap.xml` is generated automatically for Google.
- Only upload books you have the right to share.

## Before applying for Google AdSense
The AdSense publisher code and `public/ads.txt` are already included. The site owner must confirm that the publisher ID belongs to their AdSense account and that the `ads.txt` record exactly matches the account. The banner component remains inactive until you set `NEXT_PUBLIC_AD_SLOT` in Vercel to the numeric ID of an approved display ad unit. Do not enable ads before the site is approved.

Important launch checks:
1. Set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS domain in Vercel. If you add a custom domain, use it consistently in this variable and Search Console.
2. Set `NEXT_PUBLIC_CONTACT_EMAIL` to an inbox that is monitored, then check the Contact, Privacy Policy and Disclaimer pages and update them to describe the services and data practices actually used.
3. Only upload PDFs and covers that you own, have permission to distribute, or are otherwise legally allowed to share. A generic copyright disclaimer does not grant permission to host copyrighted books.
4. Publish substantial, original and useful learning articles. Avoid copied, automatically spun, or very short pages created only to attract search traffic.
5. Test the site on mobile and desktop. Check every menu, search form, book link, article link, download and policy page.
6. Open `/robots.txt` and `/sitemap.xml`, then submit the sitemap in Google Search Console. Check that important pages are indexed and that there are no broken canonical URLs.
7. Review Google's current AdSense Program policies and site-readiness guidance before applying. Google reviews the whole site and decides whether to approve it; code changes cannot guarantee approval.
8. If serving visitors in the EEA, UK or Switzerland, configure a Google-certified consent management platform as required for the applicable advertising use.

The project includes responsive ad slots, but ad placements should remain limited and must not obstruct the learning content. The download interstitial is intentionally kept ad-free because it has little original page content.
