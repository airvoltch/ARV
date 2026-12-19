// AIRVOLT reveal clock: fixed release moment in Europe/Zurich (CET).
// 2026-12-22 10:53:00 Europe/Zurich = 2026-12-22T09:53:00Z
const RELEASE_AT = new Date("2026-12-22T09:53:00Z");
const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, "0");

async function revealGallery() {
  $("countdown").hidden = true;
  $("countdown-message").textContent = "DAS AIRVOLT-KAPITEL IST JETZT GEÖFFNET.";
  $("gallery-status").textContent = "DIE GALERIE IST FREIGESCHALTET.";
  $("gallery-lock").hidden = true;
  $("gallery-section")?.classList.remove("locked");

  // Only original files explicitly listed in assets/gallery/manifest.json are shown.
  try {
    const response = await fetch("assets/gallery/manifest.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Gallery manifest not found");
    const manifest = await response.json();
    const grid = $("gallery-grid");
    const images = Array.isArray(manifest.images) ? manifest.images : [];
    if (!images.length) {
      $("gallery-status").textContent = "FREIGESCHALTET · ORIGINALBILDER NOCH NICHT HINTERLEGT";
      $("gallery-lock").hidden = false;
      $("gallery-lock").querySelector(".lock-symbol").textContent = "ARV";
      $("gallery-lock").querySelector("p").textContent =
        "Der Countdown ist beendet. Die Galerie ist geöffnet – die echten AIRVOLT-Aufnahmen werden angezeigt, sobald die Originaldateien hinterlegt sind.";
      $("gallery-lock").querySelector("span").textContent = "GALERIE GEÖFFNET";
      return;
    }
    for (const item of images) {
      if (!item || typeof item.src !== "string" || !/^images\/[a-zA-Z0-9._-]+\.(jpg|jpeg|png|webp)$/i.test(item.src)) continue;
      const figure = document.createElement("figure");
      figure.className = "gallery-card";
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = typeof item.alt === "string" ? item.alt : "Original AIRVOLT-Modell";
      img.loading = "lazy";
      const caption = document.createElement("figcaption");
      caption.textContent = typeof item.caption === "string" ? item.caption : "AIRVOLT · ORIGINAL MODELL";
      figure.append(img, caption);
      grid.append(figure);
    }
    if (grid.children.length) grid.hidden = false;
    else {
      $("gallery-lock").hidden = false;
      $("gallery-lock").querySelector("p").textContent = "Die Galerie ist geöffnet. Bitte füge die Originalbilder in assets/gallery/images ein und trage sie in manifest.json ein.";
    }
  } catch (error) {
    $("gallery-lock").hidden = false;
    $("gallery-status").textContent = "FREIGESCHALTET · GALERIE-DATEIEN FEHLEN";
    $("gallery-lock").querySelector("p").textContent =
      "Der Countdown ist beendet. Die Originalbildergalerie konnte noch nicht geladen werden.";
  }
}

function tick() {
  const remaining = RELEASE_AT.getTime() - Date.now();
  if (remaining <= 0) {
    $("days").textContent = "00";
    $("hours").textContent = "00";
    $("minutes").textContent = "00";
    $("seconds").textContent = "00";
    revealGallery();
    clearInterval(timer);
    return;
  }
  const totalSeconds = Math.floor(remaining / 1000);
  $("days").textContent = pad(Math.floor(totalSeconds / 86400));
  $("hours").textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
  $("minutes").textContent = pad(Math.floor((totalSeconds % 3600) / 60));
  $("seconds").textContent = pad(totalSeconds % 60);
}
$("year").textContent = new Date().getFullYear();
if (Date.now() >= RELEASE_AT.getTime()) revealGallery();
else tick();
const timer = setInterval(tick, 1000);
