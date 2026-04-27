const languageToggle = document.querySelector(".language-toggle");
const translatable = document.querySelectorAll("[data-zh][data-en]");

let language = localStorage.getItem("portfolio-language") || "zh";

const applyLanguage = () => {
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  translatable.forEach((node) => {
    node.textContent = node.dataset[language];
  });

  if (languageToggle) {
    languageToggle.textContent = language === "zh" ? "EN" : "中";
    languageToggle.setAttribute(
      "aria-label",
      language === "zh" ? "Switch to English" : "切换到中文"
    );
  }
};

languageToggle?.addEventListener("click", () => {
  language = language === "zh" ? "en" : "zh";
  localStorage.setItem("portfolio-language", language);
  applyLanguage();
});

applyLanguage();
