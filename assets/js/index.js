var themeSwitcher = document.querySelector("#theme-toggle-button");
var mobileThemeToggle = document.getElementById("mobile-theme-toggle");
var portfolioFilters = Array.from(document.querySelectorAll(".portfolio-filter"),);
var portfolioItems = Array.from(document.querySelectorAll(".portfolio-item"));
var htmlTag = document.documentElement;
var navLinks = Array.from(document.querySelectorAll('.nav-links a'));
var sections = document.querySelectorAll('section');
var toTopBtn = document.querySelector('#scroll-to-top');
var settingsToggle = document.getElementById('settings-toggle');
var settingsSidebar = document.getElementById('settings-sidebar');
var closeSettings = document.getElementById('close-settings');
var carousel = document.getElementById("testimonials-carousel");
var cards = Array.from(document.querySelectorAll(".testimonial-card"));
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicators = Array.from(document.querySelectorAll(".carousel-indicator"));
var fontOptions = document.querySelectorAll(".font-option");
var resetBtn = document.getElementById("reset-settings");
var bodyElement = document.body; 
var fontClasses = ["font-alexandria", "font-tajawal", "font-cairo"];
var defaultFont = "tajawal";
var burgerBtn = document.getElementById("burgerBtn");
var mobileMenu = document.getElementById("mobileMenu");
var themeColors = document.querySelectorAll(".theme-color");
var themes = {
    purple: {
        primary: "#6366F1",
        secondary: "#8B5CF6",
        accent: "#A855F7"
    },

    blue: {
        primary: "#0EA5E9",
        secondary: "#2563EB",
        accent: "#3B82F6"
    },

    green: {
        primary: "#10B981",
        secondary: "#059669",
        accent: "#34D399"
    },

    orange: {
        primary: "#F97316",
        secondary: "#EA580C",
        accent: "#FB923C"
    },

    red: {
        primary: "#F43F5E",
        secondary: "#E11D48",
        accent: "#FB7185"
    }
};

var bgMode = localStorage.getItem("theme");
var savedFont = localStorage.getItem("siteFont");

// * Dark Mode & Light Mode Switcher

if (bgMode === "dark") {
  htmlTag.classList.add("dark");
  htmlTag.classList.remove("light");
} else if (bgMode === "light") {
  htmlTag.classList.add("light");
  htmlTag.classList.remove("dark");
}

function toggleTheme() {
  if (htmlTag.classList.contains("dark")) {
    htmlTag.classList.replace("dark", "light");
    localStorage.setItem("theme", "light");
  } else {
    htmlTag.classList.replace("light", "dark");
    localStorage.setItem("theme", "dark");
  }
}

themeSwitcher.addEventListener("click", toggleTheme);
mobileThemeToggle.addEventListener("click", toggleTheme);

// * Nav Bar Active Taps
window.addEventListener('scroll', function(e) {
  var scrollSpy = window.scrollY; 

  for (var i = 0; i < sections.length; i++) {
    

    if (scrollSpy >= sections[i].offsetTop - 150) {
      

      for (var j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove("active");
      }
      
      if (navLinks[i]) {
        navLinks[i].classList.add("active");
      }
    }
  }
});



// * Scroll to Top
window.onscroll = function () {
  if (this.scrollY >= 1000)
  {
  toTopBtn.classList.remove("opacity-0", "invisible");
  toTopBtn.classList.add("opacity-100", "visible");
    
  } else {
    
  
    toTopBtn.classList.remove("opacity-100", "visible");
    toTopBtn.classList.add("opacity-0", "invisible");
    
  }
}

toTopBtn.onclick = function() {
  window.scrollTo(
    {
      top: 0,
      behavior: 'smooth'
    }
  );
}

// * Side Bar



settingsToggle.addEventListener('click', function(e)
{
  e.stopPropagation();
  settingsSidebar.classList.remove("translate-x-full")
  settingsToggle.style.right = "320px";
}
)

closeSettings.addEventListener("click", function()
{
  closeSidebar()

})

function closeSidebar() {
  settingsSidebar.classList.add("translate-x-full");
  settingsToggle.style.right = "0";
}

window.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeSidebar()
  }
});

settingsSidebar.addEventListener("click", function(e) 
{
  e.stopPropagation();
})

window.addEventListener("click", function()
{
  closeSidebar()
})

// * Portfolio Filters
for (var i = 0; i < portfolioFilters.length; i++) {
  portfolioFilters[i].addEventListener("click", function (e) {
    var filterValue = e.currentTarget.getAttribute("data-filter");

    for (var j = 0; j < portfolioFilters.length; j++) {
      portfolioFilters[j].classList.remove("active");
    }

    
    
    for (var k = 0; k < portfolioItems.length; k++) {
      var itemCategory = portfolioItems[k].getAttribute("data-category");
      if (filterValue === "all" || filterValue === itemCategory) {
        portfolioItems[k].classList.remove("hidden");
      } else {
        portfolioItems[k].classList.add("hidden");
      }
    }
    e.currentTarget.classList.add("active");
  });
}

 // * Testimonial Carosel
var currentIndex = 0;

function updateCarousel() {

    if (currentIndex < 0) {
        currentIndex = 3;
    }

    if (currentIndex > 3) {
        currentIndex = 0;
    }

  
    carousel.style.transform = `translateX(${currentIndex * 33.33}%)`;


    for (var i = 0; i < indicators.length; i++) {
        indicators[i].classList.remove("bg-accent");
        indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
    }

    indicators[currentIndex].classList.add("bg-accent");
    indicators[currentIndex].classList.remove("bg-slate-400", "dark:bg-slate-600");
}


nextBtn.addEventListener("click", function () {
    currentIndex++;
    updateCarousel();
});

prevBtn.addEventListener("click", function () {
    currentIndex--;
    updateCarousel();
});


for (var i = 0; i < indicators.length; i++) {
    indicators[i].addEventListener("click", function () {
        currentIndex = i;
        updateCarousel();
    });
}

updateCarousel();

// * Site Font
function applyFont(fontName) {
    for (var i = 0; i < fontClasses.length; i++) {
        bodyElement.classList.remove(fontClasses[i]);
    }
    
    bodyElement.classList.add(`font-${fontName}`);
    localStorage.setItem("siteFont", fontName);
    
    
    for (var i = 0; i < fontOptions.length; i++) {
        fontOptions[i].classList.remove("active");
        if (fontOptions[i].getAttribute("data-font") === fontName) {
            fontOptions[i].classList.add("active");
        }
    }
}

if (savedFont) {
  applyFont(savedFont);
} else {
  applyFont(defaultFont); 
}


for (var i = 0; i < fontOptions.length; i++) {
  fontOptions[i].addEventListener("click", function(e) {
    var selectedFont = e.currentTarget.getAttribute("data-font");
    applyFont(selectedFont);
  });
}

//* site theme
function applyTheme(theme) {

    document.documentElement.style.setProperty(
        "--color-primary",
        themes[theme].primary
    );

    document.documentElement.style.setProperty(
        "--color-secondary",
        themes[theme].secondary
    );

    document.documentElement.style.setProperty(
        "--color-accent",
        themes[theme].accent
    );

    localStorage.setItem("themeColor", theme);
}

for (var i = 0; i < themeColors.length; i++) {

    themeColors[i].addEventListener("click", function (e) {
    for (let j = 0; j < themeColors.length; j++) {
        themeColors[j].classList.remove("active");
    }
    e.currentTarget.classList.add("active");
    applyTheme(e.currentTarget.dataset.theme);
});

}

var savedTheme = localStorage.getItem("themeColor");

if (savedTheme) {
    applyTheme(savedTheme);

    for (var i = 0; i < themeColors.length; i++) {
        if (themeColors[i].dataset.theme === savedTheme) {
            themeColors[i].classList.add("active");
        }
    }
} else {
    applyTheme("purple");
    themeColors[0].classList.add("active");
}

resetBtn.addEventListener("click", function () {

    applyFont(defaultFont);
    applyTheme("purple");

    localStorage.removeItem("siteFont");
    localStorage.removeItem("themeColor");

    for (var i = 0; i < themeColors.length; i++) {
        themeColors[i].classList.remove("active");
    }

    themeColors[0].classList.add("active");

});

if(burgerBtn) {
  burgerBtn.addEventListener("click", function(e) {
      e.stopPropagation();
      mobileMenu.classList.toggle("hidden"); 
      mobileMenu.classList.toggle("flex"); 
  });
}

