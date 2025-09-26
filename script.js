document.addEventListener("DOMContentLoaded", () => {
  // 多语言切换
  const langSelect = document.getElementById("langSelect");
  langSelect.addEventListener("change", () => {
    const lang = langSelect.value;
    document.querySelectorAll("[data-lang-zh]").forEach(el => {
      el.textContent = el.getAttribute("data-lang-" + lang);
    });
  });

  // 页面进入动画 - 滚动加载
  const sections = document.querySelectorAll(".fade-in-section");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => observer.observe(section));

  // 导航高亮
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
});

// 弹窗逻辑
function openImage(src) {
  document.getElementById("imgModal").style.display = "block";
  document.getElementById("modalImage").src = src;
}

function closeImage() {
  document.getElementById("imgModal").style.display = "none";
}