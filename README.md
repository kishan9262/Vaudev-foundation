# Vasudev Humanity Foundation

A static, multilingual website for Vasudev Humanity Foundation. It is a React + Vite frontend with no backend, database, or payment gateway. English is the default language. Gujarati and Hindi are available from the header, and the choice is saved in the browser.

Production domain: [https://vasudevhumanityfoundation.com](https://vasudevhumanityfoundation.com)

## Setup

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

The dev site opens at `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

`npm run build` refreshes `public/sitemap.xml` and writes the deployable site to `dist/`.

Check the code before building:

```bash
npm run lint
```

## Update images

Photographs live in `src/assets/images/`. The site imports them from `src/utils/images.js`.

- To replace a picture, keep the same file name and overwrite the JPEG, or add a new file and point the matching key in `src/utils/images.js` to it.
- Activity, blog, and gallery entries store an image key such as `education` or `events`. Change that key to use a different file.
- The social sharing image is `public/images/og-cover.jpg`. Replace that file when the main photograph changes.
- Current gallery and blog pictures are illustrative placeholders. Replace them with photographs from the foundation before presenting them as records of real work.

## Add a blog post

Edit `src/data/blogPosts.js`.

1. Copy an existing post object.
2. Set a new `slug` (this becomes `/blog/your-slug`).
3. Fill `title`, `excerpt`, `content`, and `imageAlt` in English (`en`), Gujarati (`gu`), and Hindi (`hi`).
4. Set `date` as `YYYY-MM-DD`, choose a `category`, and choose an `image` key.
5. Set `sample` to `false` only when the article describes a real update. Sample posts show a Sample label and must not be written as if an event already happened.
6. Set `featured` to `true` on the one post that should lead the blog page.
7. Run `npm run build` so the sitemap includes the new URL.

## Add an activity

Edit `src/data/activities.js`.

1. Copy an existing activity.
2. Give it a unique `slug` (this becomes `/activities/your-slug`).
3. Add the title, summary, body, highlights, and image description in all three languages.
4. Set `featured` to `true` if it should appear on the home page.
5. Rebuild the site.

Descriptions should explain the purpose of the work. Do not add dates, attendance, or results unless they have been confirmed.

## Update donation details

Edit `src/data/donation.js`.

- Put the real account holder, bank name, account number, IFSC, branch, and UPI ID into `donationDetails`.
- Leave a value as `''` until it is confirmed. The page shows “To be updated” and does not invent banking details.
- When `upiId` or the account number is filled in, the Donate page can copy it.
- Explanatory text is in `donationContent`, with `en`, `gu`, and `hi` fields.

### Enable Razorpay online payments

1. Open a Razorpay account and complete activation for receiving payments.
2. In Razorpay Dashboard → Account & Settings → API Keys, copy the **Key ID** only (`rzp_test_…` or `rzp_live_…`).
3. Copy `.env.example` to `.env` (already present locally) and set:

```env
VITE_RAZORPAY_ENABLED=true
VITE_RAZORPAY_KEY_ID=rzp_live_YOUR_KEY_ID
VITE_RAZORPAY_PAYMENT_LINK=
VITE_RAZORPAY_CURRENCY=INR
```

4. Restart `npm run dev` after changing `.env`. For hosting, rebuild with `npm run build` and redeploy `dist/`.
5. On MilesWeb, Vite already bakes `VITE_*` values into the production JS at build time. Set them in `.env` on the machine that runs `npm run build`, then upload the new `dist/` folder.

**Never put the Razorpay Key Secret in a `VITE_` variable.** Vite embeds those values in the browser bundle. The secret must stay off this static frontend. This site opens Razorpay Checkout with the public Key ID so donors can pay by card, UPI, or net banking. After a successful payment, the page shows the Razorpay payment ID for the donor’s records.

For automatic receipts or server-side payment verification, you would need a separate secure backend later. Bank transfer and UPI details can stay on the same Donate page as alternatives.

## Update contact details

Edit `src/data/contact.js`.

- Add `email`, `phone`, and the address and office hours in all three languages.
- Set `mapQuery` to the real address only when you want the map to appear. An empty value hides the map.
- Add full `https://` links under `social` for Facebook, Instagram, YouTube, or X. Empty links are not shown.
- The contact form checks the fields in the browser. If `email` is set, the form opens the visitor’s email app with the message ready to send. It does not deliver the message by itself. If `email` is empty, the visitor can copy the message instead.

## Update translations

Interface text (navigation, buttons, form labels, and page headings) is in `src/i18n/translations.js`. Keep the same keys in `en`, `gu`, and `hi`.

Longer page content is in `src/data/`:

| Topic | File |
| --- | --- |
| Name and tagline | `src/data/siteConfig.js` |
| About, mission, vision, values | `src/data/about.js` |
| Activities | `src/data/activities.js` |
| News | `src/data/blogPosts.js` |
| Gallery | `src/data/gallery.js` |
| Sample impact figures | `src/data/impact.js` |
| Donation copy | `src/data/donation.js` |
| Contact values | `src/data/contact.js` |

The selected language is stored under the key `vhf-language`.

Impact numbers in `src/data/impact.js` are sample layout figures. They are marked `sample: true` and labeled on the page. Replace `value` with a verified number and set `sample` to `false` before presenting a figure as a real result.

Do not add registration numbers, awards, legal credentials, or a history that the foundation has not confirmed.

## Deploy on MilesWeb

The domain should point at the hosting account. This is a single-page app, so Apache must send unknown paths back to `index.html`. That rule is already in `public/.htaccess`, and Vite copies it into `dist/`.

1. Run `npm run build` on your computer.
2. Open MilesWeb cPanel and then File Manager.
3. Open `public_html` for `vasudevhumanityfoundation.com`.
4. Upload the **contents** of the `dist` folder, not the folder itself. `index.html` should sit directly inside `public_html`.
5. Turn on hidden files and confirm `.htaccess` uploaded.
6. Visit the homepage, then open `/about` directly and refresh. It should stay on About Us rather than a server 404.
7. If HTTPS is not active yet, remove the HTTPS redirect block from `.htaccess` until the certificate is installed.

After content changes, build again and upload the new `dist` contents.
# Vaudev-foundation
