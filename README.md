# MrKarimov developer website

Static developer website for GridArena, hosted at **https://zafarbek708k.github.io/**.
This is a separate repository from the Flutter application. No application source,
signing keys, SDK credentials, or build artifacts belong here.

## Public URLs

- Developer website: https://zafarbek708k.github.io/
- Authorized sellers: https://zafarbek708k.github.io/app-ads.txt
- App support: https://zafarbek708k.github.io/support.html
- Current privacy policy: https://zafarbek708k.github.io/privacy-policy.html
- Android app: https://play.google.com/store/apps/details?id=com.karimov.gridwars.grid_wars

## GitHub Pages

Repository: `Zafarbek708k/zafarbek708k.github.io` (public).
Publish from the `main` branch, root `/` folder, using GitHub Pages.
The empty `.nojekyll` file keeps this as a plain static website.
No package installation, JavaScript, build step, cookies, or analytics is needed by this site.
Updates are deployed automatically after a push to `main`.

## Finish linking the app in Play Console

1. Select GridArena in Google Play Console.
2. Open **Grow users → Store presence → Store settings** (menu labels can vary).
3. In **Store listing contact details → Website**, enter `https://zafarbek708k.github.io/`.
   Use the website homepage here, not the `app-ads.txt` URL and not a GitHub repository URL.
4. Save and publish the store listing change as required by Play Console.
5. Confirm that the live app’s **App support → Website** opens this developer site.
6. In AdMob, open the app’s verification / app-ads.txt section and choose the
   available **Verify app** or **Check for updates** action.
7. Allow up to 24 hours for crawling; store-website changes may also need up to
   24 hours to be detected. Verification and app readiness are controlled by AdMob.

Google’s setup instructions: https://support.google.com/admob/answer/9363762

## Publisher identity

`app-ads.txt` is UTF-8 text without a byte-order mark and contains exactly:

```text
google.com, pub-8502761848934138, DIRECT, f08c47fec0942fa0
```

The publisher ID is public and is the correct identifier for this file.
The supplied AdMob application ID, `ca-app-pub-8502761848934138~1183219450`,
belongs in SDK application configuration when ads are integrated. It is not an
ad-unit ID and does not belong in `app-ads.txt`.

Publishing this website does not initialize the Ads SDK or enable ads in the Flutter app.
The updated privacy policy describes optional rewarded ads, Firebase services,
and user choices. Set its URL in Play Console and AdMob Privacy & messaging.
This repository does not change the old Google Sites page automatically.

## Assets

The six WebP game illustrations were copied from the owner’s existing GridArena
project assets, with permission under this website setup request. The favicon is
an original simple vector mark. No external fonts or remote asset scripts are loaded.
