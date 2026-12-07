# Bookshelf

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
2. Add the three environment variables from `.env.example` (set `NEXT_PUBLIC_SITE_URL` to your final domain).
3. Click **Deploy**.

From then on, every `git push` redeploys. Books uploaded in `/admin` appear on the site within about a minute, with no redeploy needed.

## Notes
- Supabase's free plan limits each file to 50 MB. Compress larger PDFs, or upgrade.
- Book page URLs look like `/books/fbise/9/mathematics`, and `/sitemap.xml` is generated automatically for Google.
- Only upload books you have the right to share.

## Ads (Google AdSense)
The AdSense tag, `public/ads.txt` and the verification meta tag are already in the project. Banner slots show nothing until you add one more Vercel variable after you create a display ad unit in AdSense: `NEXT_PUBLIC_AD_SLOT` = the unit's numeric slot ID. For the Google full-screen ads between pages, turn on Auto ads > Vignette in the AdSense dashboard.
