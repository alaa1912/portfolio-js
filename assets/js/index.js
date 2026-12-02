var heroSection = document.getElementById("hero-section");
var heroLink = document.getElementById("hero-link");
var aboutSection = document.getElementById("about");
var aboutLink = document.getElementById("about-link");
var portfolioSection = document.getElementById("portfolio");
var portfolioLink = document.getElementById("portfolio-link");
var experienceSection = document.getElementById("experience");
var experienceLink = document.getElementById("experience-link");
var testimonialsSection = document.getElementById("testimonials");
var testimonialsLink = document.getElementById("testimonials-link");
var contactSection = document.getElementById("contact");
var contactLink = document.getElementById("contact-link");

var allLinks = [
  heroLink,
  aboutLink,
  portfolioLink,
  experienceLink,
  testimonialsLink,
  contactLink,
];
window.onscroll = function () {
  var currentScroll = window.scrollY;
  for (var i = 0; i < allLinks.length; i++) {
    allLinks[i].classList.remove("active");
  }
  if (currentScroll >= contactSection.offsetTop - 150) {
    contactLink.classList.add("active");
  } else if (currentScroll >= testimonialsSection.offsetTop - 150) {
    testimonialsLink.classList.add("active");
  } else if (currentScroll >= experienceSection.offsetTop - 150) {
    experienceLink.classList.add("active");
  } else if (currentScroll >= portfolioSection.offsetTop - 150) {
    portfolioLink.classList.add("active");
  } else if (currentScroll >= aboutSection.offsetTop - 150) {
    aboutLink.classList.add("active");
  } else heroLink.classList.add("active");
};
// =========================================================================
var btnStat = document.getElementById("theme-toggle-button");
btnStat.onclick = function () {
  document.documentElement.classList.toggle("dark");
};
//========================================================================
var allBtn = document.getElementById("all-btn");
var webBtn = document.getElementById("web-btn");
var appBtn = document.getElementById("app-btn");
var designBtn = document.getElementById("design-btn");
var ecommerceBtn = document.getElementById("ecommerce-btn");
var card1 = document.getElementById("card1");
var card2 = document.getElementById("card2");
var card3 = document.getElementById("card3");
var card4 = document.getElementById("card4");
var card5 = document.getElementById("card5");
var card6 = document.getElementById("card6");
var card7 = document.getElementById("card7");
var card8 = document.getElementById("card8");
var card9 = document.getElementById("card9");

var allButtons = [allBtn, webBtn, appBtn, designBtn, ecommerceBtn];
var allCards = [card1, card2, card3, card4, card5, card6, card7, card8, card9];

function resetAll() {
  for (var i = 0; i < allButtons.length; i++) {
    allButtons[i].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
    );
    allButtons[i].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
    );
  }
  for (var x = 0; x < allCards.length; x++) {
    allCards[x].classList.add("hidden");
  }
}

allBtn.onclick = function () {
  resetAll();
  allBtn.classList.remove(
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
  );
  allBtn.classList.add(
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
  );
  for (var j = 0; j < allCards.length; j++) {
    allCards[j].classList.remove("hidden");
  }
};

webBtn.onclick = function () {
  resetAll();
  webBtn.classList.remove(
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
  );
  webBtn.classList.add(
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
  );
  card1.classList.remove("hidden");
  card4.classList.remove("hidden");
  card7.classList.remove("hidden");
};

appBtn.onclick = function () {
  resetAll();
  appBtn.classList.remove(
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
  );
  appBtn.classList.add(
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
  );
  card5.classList.remove("hidden");
  card8.classList.remove("hidden");
  card2.classList.remove("hidden");
};

designBtn.onclick = function () {
  resetAll();
  designBtn.classList.remove(
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
  );
  designBtn.classList.add(
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
  );
  card9.classList.remove("hidden");
  card3.classList.remove("hidden");
};

ecommerceBtn.onclick = function () {
  resetAll();
  ecommerceBtn.classList.remove(
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
  );
  ecommerceBtn.classList.add(
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
  );
  card6.classList.remove("hidden");
};

allBtn.onclick();

//========================================================================
var carousel = document.getElementById("testimonials-carousel");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var Ind1 = document.getElementById("ind0");
var Ind2 = document.getElementById("ind1");
var Ind3 = document.getElementById("ind2");
var Ind4 = document.getElementById("ind3");
var allIndicators = [Ind1, Ind2, Ind3, Ind4];
var currentIndex = 0;
function updateCarousel() {
  if (currentIndex == 0) {
    carousel.style.transform = "translateX(0%)";
  } else if (currentIndex == 1) {
    carousel.style.transform = "translateX(33.33%)";
  } else if (currentIndex == 2) {
    carousel.style.transform = "translateX(66.66%)";
  } else if (currentIndex == 3) {
    carousel.style.transform = "translateX(100%)";
  }
  for (var i = 0; i < allIndicators.length; i++) {
    allIndicators[i].style.backgroundColor = "";
    allIndicators[i].classList.remove("scale-125");
  }
  allIndicators[currentIndex].style.backgroundColor = "#a855f7";
  allIndicators[currentIndex].classList.add("scale-125");
}

nextBtn.onclick = function () {
  if (currentIndex < 3) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  updateCarousel();
};

prevBtn.onclick = function () {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = 3;
  }
  updateCarousel();
};

Ind1.onclick = function () {
  currentIndex = 0;
  updateCarousel();
};

Ind2.onclick = function () {
  currentIndex = 1;
  updateCarousel();
};
Ind3.onclick = function () {
  currentIndex = 2;
  updateCarousel();
};

Ind4.onclick = function () {
  currentIndex = 3;
  updateCarousel();
};

updateCarousel();

//=================================================================================
var settingsToggle = document.getElementById("settings-toggle");
var closeSettings = document.getElementById("close-settings");
var settingsSidebar = document.getElementById("settings-sidebar");
settingsToggle.onclick = function () {
  settingsSidebar.classList.remove("translate-x-full");
  settingsToggle.style.transform = "translate(-20rem, -50%)";
};
closeSettings.onclick = function () {
  settingsSidebar.classList.add("translate-x-full");
  settingsToggle.style.transform = "translate(0, -50%)";
};

var alexBtn = document.getElementById("font-alexandria");
var tajawalBtn = document.getElementById("font-tajawal");
var cairoBtn = document.getElementById("font-cairo");
var allFonts = [alexBtn, tajawalBtn, cairoBtn];

function resetFonts() {
  document.body.classList.remove(
    "font-alexandria",
    "font-tajawal",
    "font-cairo",
  );
  for (var i = 0; i < allFonts.length; i++) {
    allFonts[i].classList.remove("active", "border-primary", "bg-primary/10");
    allFonts[i].classList.add("border-slate-200", "dark:border-slate-700");
  }
}

alexBtn.onclick = function () {
  resetFonts();
  document.body.classList.add("font-alexandria");
  alexBtn.classList.remove("border-slate-200", "dark:border-slate-700");
  alexBtn.classList.add("active", "border-primary", "bg-primary/10");
};

tajawalBtn.onclick = function () {
  resetFonts();
  document.body.classList.add("font-tajawal");
  tajawalBtn.classList.remove("border-slate-200", "dark:border-slate-700");
  tajawalBtn.classList.add("active", "border-primary", "bg-primary/10");
};

cairoBtn.onclick = function () {
  resetFonts();
  document.body.classList.add("font-cairo");
  cairoBtn.classList.remove("border-slate-200", "dark:border-slate-700");
  cairoBtn.classList.add("active", "border-primary", "bg-primary/10");
};

tajawalBtn.onclick();

var purpleBtn = document.getElementById("theme-purple");
var pinkBtn = document.getElementById("theme-pink");
var greenBtn = document.getElementById("theme-green");
var blueBtn = document.getElementById("theme-blue");
var redBtn = document.getElementById("theme-red");
var orangeBtn = document.getElementById("theme-orange");
var resetBtn = document.getElementById("reset-settings");

var allThemeBtns = [purpleBtn, pinkBtn, greenBtn, blueBtn, redBtn, orangeBtn];

function resetThemeRings() {
  for (var i = 0; i < allThemeBtns.length; i++) {
    allThemeBtns[i].classList.remove(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900",
    );
  }
}

function changeColor(btn, primary, secondary) {
  resetThemeRings();
  btn.classList.add(
    "ring-2",
    "ring-primary",
    "ring-offset-2",
    "ring-offset-white",
    "dark:ring-offset-slate-900",
  );
  document.documentElement.style.setProperty("--color-primary", primary);
  document.documentElement.style.setProperty("--color-secondary", secondary);
}
purpleBtn.addEventListener("click", function () {
  changeColor(purpleBtn, "#6366f1", "#8b5cf6");
});

pinkBtn.addEventListener("click", function () {
  changeColor(pinkBtn, "#ec4899", "#f97316");
});

greenBtn.addEventListener("click", function () {
  changeColor(greenBtn, "#10b981", "#059669");
});

blueBtn.addEventListener("click", function () {
  changeColor(blueBtn, "#3b82f6", "#06b6d4");
});

redBtn.addEventListener("click", function () {
  changeColor(redBtn, "#ef4444", "#f43f5e");
});

orangeBtn.addEventListener("click", function () {
  changeColor(orangeBtn, "#f59e0b", "#ea580c");
});

purpleBtn.click();

resetBtn.addEventListener("click", function () {
  tajawalBtn.onclick();
  purpleBtn.click();
});

var mainContent = document.getElementById("main-content");
var headerNav = document.getElementById("header");

function hideSidebar() {
  settingsSidebar.classList.add("translate-x-full");
  settingsToggle.style.transform = "translate(0, -50%)";
}

mainContent.addEventListener("click", hideSidebar);
headerNav.addEventListener("click", hideSidebar);
//==================================================================================
var scrollToTopBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollToTopBtn.classList.remove("opacity-0", "invisible");
  } else {
    scrollToTopBtn.classList.add("opacity-0", "invisible");
  }
});

scrollToTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
