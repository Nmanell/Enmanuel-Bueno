(() => {
  const canvas = document.getElementById("museum-canvas");
  const fullscreen = document.getElementById("museum-fullscreen");
  const loading = document.getElementById("museum-loading");
  const progressBar = document.getElementById("museum-progress");
  const status = document.getElementById("museum-status");
  const build = "Build/Enmanuel-Bueno";

  function showBanner(message, type) {
    status.textContent = message;
    if (type === "error") {
      loading.hidden = true;
    }
  }

  const config = {
    dataUrl: build + ".data",
    frameworkUrl: build + ".framework.js",
    codeUrl: build + ".wasm",
    streamingAssetsUrl: "StreamingAssets",
    fullscreenElementID: "museum-stage",
    companyName: "DefaultCompany",
    productName: "Theatre Museum",
    productVersion: "0.1.0",
    showBanner
  };

  const loader = document.createElement("script");
  loader.src = build + ".loader.js";
  loader.onerror = () => showBanner("The Unity loader could not be downloaded.", "error");
  loader.onload = async () => {
    try {
      const museum = await createUnityInstance(canvas, config, (progress) => {
        progressBar.value = progress;
      });
      fullscreen.addEventListener("click", () => museum.SetFullscreen(1));
      fullscreen.disabled = false;
    } catch (error) {
      showBanner(String(error), "error");
    } finally {
      loading.hidden = true;
    }
  };
  document.body.appendChild(loader);
})();
