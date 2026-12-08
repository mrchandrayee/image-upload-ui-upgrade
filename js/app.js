(() => {
  const toast = document.getElementById("toast");
  let toastTimer;
  const activeUrls = new Map();
  const timers = new Map();

  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function clearSelection(kind) {
    const input = document.getElementById(`${kind}File`);
    const result = document.getElementById(`${kind}Result`);
    if (timers.has(kind)) clearInterval(timers.get(kind));
    if (activeUrls.has(kind)) URL.revokeObjectURL(activeUrls.get(kind));
    activeUrls.delete(kind);
    input.value = "";
    result.hidden = true;
  }

  function showFile(kind, file) {
    const input = document.getElementById(`${kind}File`);
    const result = document.getElementById(`${kind}Result`);
    const isPremium = kind === "premium";
    if (!file) return;
    if (!file.type.startsWith("image/")) return notify("Please choose a valid image file.");
    const maxBytes = 10 * 1024 * 1024;
    if (file.size > maxBytes) return notify("Image must be 10MB or smaller.");
    if (timers.has(kind)) clearInterval(timers.get(kind));
    if (activeUrls.has(kind)) URL.revokeObjectURL(activeUrls.get(kind));

    const url = URL.createObjectURL(file);
    activeUrls.set(kind, url);
    result.querySelector(".file-thumb").src = url;
    result.querySelector(".file-name").textContent = file.name;
    result.querySelector(".file-status").textContent = isPremium ? "Uploading..." : "Image selected";
    result.querySelector(".progress-track i").style.width = isPremium ? "0%" : "100%";
    if (isPremium) result.querySelector(".progress-label").textContent = "0%";
    result.hidden = false;

    if (isPremium) {
      let progress = 0;
      const timer = setInterval(() => {
        progress = Math.min(100, progress + Math.floor(Math.random() * 13) + 7);
        result.querySelector(".progress-track i").style.width = `${progress}%`;
        result.querySelector(".progress-label").textContent = `${progress}%`;
        if (progress >= 100) {
          clearInterval(timer);
          timers.delete(kind);
          result.querySelector(".file-status").textContent = "Upload complete (demo)";
          notify("Image upload completed (demo).");
        }
      }, 180);
      timers.set(kind, timer);
    }
  }

  ["basic", "premium"].forEach(kind => {
    const input = document.getElementById(`${kind}File`);
    const drop = document.querySelector(kind === "basic" ? ".basic-drop" : ".premium-drop");
    const result = document.getElementById(`${kind}Result`);
    input.addEventListener("change", () => showFile(kind, input.files[0]));
    drop.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        input.click();
      }
    });
    ["dragenter", "dragover"].forEach(type => drop.addEventListener(type, event => {
      event.preventDefault();
      drop.classList.add("dragover");
    }));
    ["dragleave", "drop"].forEach(type => drop.addEventListener(type, event => {
      event.preventDefault();
      drop.classList.remove("dragover");
    }));
    drop.addEventListener("drop", event => {
      const file = event.dataTransfer.files[0];
      if (file) showFile(kind, file);
    });
    result.querySelector(".remove-file").addEventListener("click", () => {
      clearSelection(kind);
      notify("Selected image removed.");
    });
  });

  window.addEventListener("beforeunload", () => {
    activeUrls.forEach(url => URL.revokeObjectURL(url));
    timers.forEach(timer => clearInterval(timer));
  });
})();