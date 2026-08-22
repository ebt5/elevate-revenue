# Elevate Revenue

Static marketing site and printable leave-behind for dental AR, insurance verification, and payer follow-through. Standalone spin-off of Elevate Practices.

## Open locally

From this folder:

```bash
# any static server is fine
python3 -m http.server 8080
```

Then open:

- Site: http://localhost:8080/index.html
- Onboarding (the signup): http://localhost:8080/onboard.html
- Flyer: http://localhost:8080/flyer.html
- Fallback thank-you: http://localhost:8080/thanks.html

Or open the HTML files directly in a browser. Google Fonts need a network connection. The onboarding form prefers a real origin (`http://localhost…`); opening `onboard.html` as `file://` falls back to a normal FormSubmit POST.

Print the flyer from the browser (Letter, default margins off / background graphics on). Page 1 is the one-pager. Page 2 is two 4×9 rack cards with cut guides. The flyer is print-safe: dark ink on white paper, not a full-bleed black page.

## Onboarding form (FormSubmit)

The request form lives only on `onboard.html`. It posts to **FormSubmit** at `info@elevatepractices.com`.

1. The page tries `POST https://formsubmit.co/ajax/info@elevatepractices.com` with `Accept: application/json` and stays on the page for the success state.
2. If that fetch fails (or the page is opened as `file://`), it posts to `https://formsubmit.co/info@elevatepractices.com` and FormSubmit redirects to `thanks.html`.
3. Drafts save to `localStorage` under `elevate-revenue-onboard-draft` until a successful send.

**Activation:** the first submission to a new FormSubmit address sends a confirmation email to `info@elevatepractices.com`. Someone must open that email and confirm the address before later requests are delivered. That note is for the team, not for the practice-facing success copy.

Honeypot field: `_honey`. Captcha is off (`_captcha=false`). Emails use the table template and a subject like `Elevate Revenue onboarding: {practice}`.

## Swap the brand

1. Edit `js/brand.js` — change `BRAND_NAME`, `PARENT_NAME`, `PARENT_URL`, `SHORT_URL`, `SIGNUP_URL`, `EMAIL`, `PHONE`, `PHONE_TEL`, `ADDRESS`.
2. Elements marked `data-brand`, `data-parent`, `data-parent-url`, `data-brand-email`, `data-brand-phone`, `data-brand-address`, `data-brand-url`, and `data-brand-signup` update on load.
3. Palette lives in `css/styles.css` and `css/flyer.css` under `:root` (black, charcoal, orange, blue — matching Elevate Practices).
4. Wordmark: `assets/brand/elevate-revenue-wordmark.svg` (dark backgrounds) and `elevate-revenue-wordmark-print.svg` (white paper). Parent lockup: `assets/brand/new-elevate-logo.png`.
5. Visible default text in the HTML matches the current working name so the pages still read correctly without JavaScript.

## Placeholders

| Item | Current value |
| --- | --- |
| Product name | Elevate Revenue |
| Parent | Elevate Practices — https://elevatepractices.com |
| Domain | ebt5.github.io/elevate-revenue (product URL still TBD — not a live public site) |
| Email | info@elevatepractices.com |
| Phone | (435) 680-9777 |
| Address | 37 W 1070 S, St. George, UT 84770 |
| Signup / QR destination | https://ebt5.github.io/elevate-revenue/onboard.html |

The QR files are `assets/qr-signup.svg` and `assets/qr-signup.png`. They still encode `https://ebt5.github.io/elevate-revenue` (or the prior hash URL) until there is a real domain. Captions now say `onboard.html`. After you have a real URL, regenerate:

```bash
python3 -m venv .venv && .venv/bin/pip install 'qrcode[pil]'
.venv/bin/python -c "
import qrcode
from qrcode.image.svg import SvgPathImage
url = 'https://YOUR-DOMAIN/onboard.html'
qrcode.make(url, image_factory=SvgPathImage, box_size=12, border=2).save('assets/qr-signup.svg')
q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=12, border=2)
q.add_data(url); q.make(fit=True)
q.make_image(fill_color='#111111', back_color='#FFFFFF').save('assets/qr-signup.png')
"
```
