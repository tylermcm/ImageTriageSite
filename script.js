// Download links: each platform's newest file from GitHub Releases, and the visitor's own platform first.
// Without the API (offline, rate-limited) every link still goes to the releases page.

const RELEASES = "https://api.github.com/repos/tylermcm/ImageTriage/releases?per_page=12";
const NAMES = {
  windows: "Download for Windows",
  "mac-arm": "Download for Mac",
  "mac-intel": "Download for Intel Mac",
  linux: "Download for Linux",
};

async function detectPlatform() {
  const ua = navigator.userAgent;
  if (/Windows/i.test(ua)) return "windows";
  if (/Android|iPhone|iPad|iPod/i.test(ua)) return "";
  if (/Mac OS X|Macintosh/i.test(ua)) {
    // Chromium browsers can say which chip a Mac has; Safari and Firefox report Intel either way.
    try {
      if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
        const { architecture } = await navigator.userAgentData.getHighEntropyValues(["architecture"]);
        if (architecture === "arm") return "mac-arm";
        if (architecture === "x86") return "mac-intel";
      }
    } catch (error) {
      /* fall through */
    }
    return "mac";
  }
  if (/Linux|X11/i.test(ua)) return "linux";
  return "";
}

function sizeText(bytes) {
  return bytes >= 1e9 ? `${(bytes / 1e9).toFixed(1)} GB` : `${Math.round(bytes / 1e6)} MB`;
}

async function fillDownloads() {
  const tiles = [...document.querySelectorAll(".tile[data-asset]")];
  let releases = [];
  try {
    const response = await fetch(RELEASES, { headers: { Accept: "application/vnd.github+json" } });
    if (response.ok) releases = (await response.json()).filter((r) => !r.draft && !r.prerelease);
  } catch (error) {
    return {};
  }
  const found = {};
  for (const tile of tiles) {
    const pattern = new RegExp(tile.dataset.asset);
    for (const release of releases) {
      const asset = (release.assets || []).find((a) => pattern.test(a.name));
      if (asset) {
        tile.href = asset.browser_download_url;
        tile.querySelector(".meta").textContent = `${release.tag_name} · ${sizeText(asset.size)}`;
        found[tile.dataset.platform] = { url: asset.browser_download_url, version: release.tag_name };
        break;
      }
    }
  }
  if (releases.length) {
    document.getElementById("download-version").textContent =
      `Version ${releases[0].tag_name.replace(/^v/, "")}, straight from GitHub Releases.`;
  }
  return found;
}

(async () => {
  const [platform, found] = await Promise.all([detectPlatform(), fillDownloads()]);
  const matches = platform === "mac" ? ["mac-arm", "mac-intel"] : platform ? [platform] : [];
  for (const key of matches) {
    const tile = document.querySelector(`.tile[data-platform="${key}"]`);
    if (tile) tile.classList.add("match");
  }
  const hero = document.getElementById("hero-download");
  const label = hero.querySelector(".button-label");
  if (platform === "mac") {
    label.textContent = "Download for Mac";           // two builds: the download section has both, side by side
  } else if (platform && found[platform]) {
    label.textContent = NAMES[platform];
    hero.href = found[platform].url;
  } else if (platform) {
    label.textContent = NAMES[platform];
  }
})();
