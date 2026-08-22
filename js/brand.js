/**
 * Single place to swap brand, contact, and QR destination.
 */
window.BRAND = {
  BRAND_NAME: "Elevate Revenue",
  PARENT_NAME: "Elevate Practices",
  PARENT_URL: "https://elevatepractices.com",
  SHORT_URL: "ebt5.github.io/elevate-revenue",
  SIGNUP_URL: "https://ebt5.github.io/elevate-revenue/onboard.html",
  EMAIL: "info@elevatepractices.com",
  PHONE: "(435) 680-9777",
  PHONE_TEL: "+14356809777",
  ADDRESS: "37 W 1070 S, St. George, UT 84770"
};

(function applyBrand() {
  var b = window.BRAND;
  document.documentElement.style.setProperty("--brand-name", '"' + b.BRAND_NAME + '"');

  document.querySelectorAll("[data-brand]").forEach(function (el) {
    el.textContent = b.BRAND_NAME;
  });
  document.querySelectorAll("[data-parent]").forEach(function (el) {
    el.textContent = b.PARENT_NAME;
  });
  document.querySelectorAll("[data-parent-url]").forEach(function (el) {
    if (el.tagName === "A") el.setAttribute("href", b.PARENT_URL);
    else el.textContent = b.PARENT_URL.replace(/^https?:\/\//, "");
  });
  document.querySelectorAll("[data-brand-email]").forEach(function (el) {
    el.textContent = b.EMAIL;
    if (el.tagName === "A") el.setAttribute("href", "mailto:" + b.EMAIL);
  });
  document.querySelectorAll("[data-brand-phone]").forEach(function (el) {
    el.textContent = b.PHONE;
    if (el.tagName === "A") el.setAttribute("href", "tel:" + b.PHONE_TEL);
  });
  document.querySelectorAll("[data-brand-address]").forEach(function (el) {
    el.textContent = b.ADDRESS;
  });
  document.querySelectorAll("[data-brand-url]").forEach(function (el) {
    el.textContent = b.SHORT_URL;
  });
  document.querySelectorAll("[data-brand-signup]").forEach(function (el) {
    if (el.tagName === "A") el.setAttribute("href", b.SIGNUP_URL);
    else el.textContent = b.SIGNUP_URL.replace(/^https?:\/\//, "");
  });

  if (document.title) {
    document.title = document.title.replace(/Elevate Revenue/g, b.BRAND_NAME);
  }
})();
