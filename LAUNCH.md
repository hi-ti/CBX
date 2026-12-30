# Launch

## 1. Get from the client

**Products and photos**
- [ ] Product list with prices, warranty and the cars each battery fits (`products.csv`)
- [ ] Product photos, and which brands they may show as sellers
- [ ] Photos of the shopfront, team and counter. The shopfront photo on the site now is a mockup

**Shop details** (`src/data/site.ts`)
- [ ] Address, Google Maps link and map embed
- [ ] Delivery areas, delivery charge and last order time
- [ ] Old battery values by size
- [ ] Number of batteries fitted, Google rating, and three real five star Google reviews
- [ ] Two or three sentences about the shop
- [ ] Instagram link, if they have one

**Confirm these are true. The site already says them**
- [ ] Phone and WhatsApp number: +91 98184 48293
- [ ] Hours: 10:30 am to 8 pm, closed on Tuesday
- [ ] 20+ years in business
- [ ] 100% original batteries
- [ ] Free installation and same-day delivery
- [ ] They take dead batteries, and fit batteries at the shop

**Approve**
- [ ] Warranty, returns and privacy text, including the 00 days and months (`src/data/policies.ts`)
- [ ] Whether the site needs a cookie notice, if Google Analytics is on

**Accounts, in the client's name**
- [ ] Domain
- [ ] Hosting
- [ ] Google Analytics, Search Console and Business Profile

## 2. Fill in the site

1. Add the content above. `npm run build` lists anything still missing.
2. Set `domain` and, for tracking, `analyticsId` in `src/data/site.ts`.
3. Set `live: true`. The build now stops if any placeholder is left.
4. Run `npm audit` and update Astro if a fix is out.

## 3. Test on real phones

Run `npm run phone` and open the Network address on a phone on the same Wi-Fi. Use one iPhone and one Android.

- [ ] Order on WhatsApp opens the app with the message filled in, with and without exchange
- [ ] Call Now opens the dialler with the right number
- [ ] Every form opens WhatsApp with the answers in it
- [ ] Pages do not zoom in when you tap a field
- [ ] Filters open, apply and close
- [ ] The buttons at the bottom are not hidden by the browser bar
- [ ] The site works from a link inside Instagram and WhatsApp

## 4. Go live

1. Put the site on Vercel. The settings are in `vercel.json`. From this folder:
   - `npx vercel login` signs in, once per computer.
   - `npx vercel deploy` puts up a preview. The very first deploy of a new project is public, even without `--prod`.
   - `npx vercel deploy --prod` updates the public site.
2. In Vercel, open the project, then Settings, Domains, and add the domain. Check that https works.
3. In Search Console, add the domain and submit `/sitemap.xml`.
4. Add the website link to the Google Business Profile.
5. Share a link on WhatsApp and check the logo preview shows.
6. In Google Analytics:
   - Under Enhanced measurement, Page views, turn off "Page changes based on browser history events", so filters do not count as visits.
   - Mark `whatsapp_click`, `whatsapp_form` and `call_click` as key events.
   - Add `place`, `product`, `form` and `topic` as custom dimensions to see them in reports.
