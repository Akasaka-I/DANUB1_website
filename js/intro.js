/* 開啟首頁時先播放開場動畫，點 welcome to my world 後進入網站。
   站內切換頁面、按上一頁返回時不會重播。 */
(() => {
  const intro = document.querySelector("#intro");
  const nav = performance.getEntriesByType("navigation")[0];
  if (!intro.showModal || location.hash || nav?.type === "back_forward") {
    intro.remove();
    return;
  }
  const video = intro.querySelector("video");
  // 無法播放或使用者偏好減少動態時，直接顯示最後一格。
  const still = () => {
    if (!video.isConnected) return;
    video.poster = "media/intro-end.jpg";
    video.removeAttribute("src");
    video.load();
  };
  intro.showModal();
  intro.focus();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) still();
  else {
    video.addEventListener("error", still, {once:true});
    video.play().catch(still);
  }
  function enter() {
    if (intro.classList.contains("leaving")) return;
    intro.classList.add("leaving");
    setTimeout(() => {
      intro.close();
      intro.remove();
    }, 700);
  }
  intro.querySelector("a").addEventListener("click", e => {
    e.preventDefault();
    e.stopPropagation();
    enter();
  });
  intro.addEventListener("cancel", e => {
    e.preventDefault();
    enter();
  });
})();
