# No Gaps! website

Static landing page for App Store review and AdMob verification.

## App Store Connect URLs

After deployment, use:

- Marketing URL: `https://YOUR-DOMAIN/`
- Support URL: `https://YOUR-DOMAIN/support.html`
- Privacy Policy URL: `https://YOUR-DOMAIN/privacy.html`

The AdMob file must remain available at:

`https://YOUR-DOMAIN/app-ads.txt`

## App Store link

When Apple assigns the public app ID, update `APP_STORE_URL` in `app.js`:

```js
const APP_STORE_URL = "https://apps.apple.com/app/no-gaps/id1234567890";
```

## Local preview

Run from the repository root:

```sh
python3 -m http.server 8080 --directory Website
```

Then open `http://localhost:8080`.
