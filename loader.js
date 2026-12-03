const loader = document.querySelector(".loading-screen");

if (loader) {
  const minimumVisibleTime = 650;
  const startedAt = performance.now();
  const finishLoading = () => {
    const remainingTime = Math.max(0, minimumVisibleTime - (performance.now() - startedAt));
    window.setTimeout(() => {
      loader.classList.add("is-gone");
      loader.setAttribute("aria-hidden", "true");
    }, remainingTime);
  };

  if (document.readyState === "complete") {
    finishLoading();
  } else {
    window.addEventListener("load", finishLoading, { once: true });
  }
}
