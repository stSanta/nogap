// Replace this URL with the public App Store link when Apple assigns the app ID.
const APP_STORE_URL = "https://apps.apple.com/";

const appStoreLink = document.querySelector("#app-store-link");
if (appStoreLink) {
  appStoreLink.href = APP_STORE_URL;
}

const currentYear = document.querySelector("#current-year");
if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}
