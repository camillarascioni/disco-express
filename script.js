function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = name + "=" + value + "; expires=" + date.toUTCString() + "; path=/; SameSite=Lax";
}

function getCookie(name) {
  const parts = document.cookie.split("; ");
  for (const part of parts) {
    const [key, value] = part.split("=");
    if (key === name) {
      return value;
    }
  }
  return null;
}

const banner = document.getElementById("cookie-banner");

if (getCookie("cookieConsent") === null) {
  banner.style.display = "flex";
}

document.getElementById("accept-cookies").addEventListener("click", function () {
  setCookie("cookieConsent", "accepted", 365);
  banner.style.display = "none";
});

document.getElementById("decline-cookies").addEventListener("click", function () {
  setCookie("cookieConsent", "declined", 365);
  banner.style.display = "none";
});