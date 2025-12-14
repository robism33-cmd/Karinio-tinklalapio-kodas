// Tema (dark / light) - naud. localStorage
(function initTheme() {
  var saved = localStorage.getItem("rit-theme");
  if (saved === "light") {
    document.body.classList.add("light-theme");
  }
})();

document.addEventListener("DOMContentLoaded", function () {
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  var themeToggle = document.getElementById("themeToggle");

  // Meniu mobilus
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      mainNav.classList.toggle("open");
    });
  }

  // Sklandus scroll iš data-scroll
  document.querySelectorAll("[data-scroll]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetSelector = btn.getAttribute("data-scroll");
      var target = document.querySelector(targetSelector);
      if (!target) return;
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: "smooth",
      });
      if (mainNav) mainNav.classList.remove("open");
    });
  });

  // Sklandus scroll iš nav (tik vietinės nuorodos)
  document.querySelectorAll('nav a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: "smooth",
      });
      if (mainNav) mainNav.classList.remove("open");
    });
  });

  // Tema perjungimas
  if (themeToggle) {
    function updateThemeIcon() {
      themeToggle.textContent = document.body.classList.contains("light-theme")
        ? "☀️"
        : "🌙";
    }
    updateThemeIcon();

    themeToggle.addEventListener("click", function () {
      document.body.classList.toggle("light-theme");
      var mode = document.body.classList.contains("light-theme")
        ? "light"
        : "dark";
      localStorage.setItem("rit-theme", mode);
      updateThemeIcon();
    });
  }

  // Kursų filtravimas (index.html)
  var filterChips = document.querySelectorAll("[data-filter]");
  var courseCards = document.querySelectorAll(".course-card");
  if (filterChips.length && courseCards.length) {
    filterChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var filter = chip.getAttribute("data-filter");
        filterChips.forEach(function (c) {
          c.classList.remove("active");
        });
        chip.classList.add("active");

        courseCards.forEach(function (card) {
          var category = card.getAttribute("data-category");
          if (filter === "all" || category === filter) {
            card.style.display = "";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  // Modalas - registracija
  var modalBackdrop = document.getElementById("registrationModal");
  var modalCourseSelect = document.getElementById("modalCourseSelect");

  function openModal(courseName) {
    if (!modalBackdrop) return;
    if (modalCourseSelect) {
      if (courseName) {
        for (var i = 0; i < modalCourseSelect.options.length; i++) {
          if (modalCourseSelect.options[i].text === courseName) {
            modalCourseSelect.selectedIndex = i;
            break;
          }
        }
      } else {
        modalCourseSelect.selectedIndex = 0;
      }
    }
    modalBackdrop.classList.add("open");
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
  }

  document.querySelectorAll("[data-open-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var courseName = btn.getAttribute("data-course");
      openModal(courseName);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
    btn.addEventListener("click", closeModal);
  });

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (e) {
      if (e.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeModal();
    }
  });

  // DUK akordeonas
  var accordionItems = document.querySelectorAll(".accordion-item");
  if (accordionItems.length) {
    accordionItems.forEach(function (item) {
      var header = item.querySelector(".accordion-header");
      header.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");
        accordionItems.forEach(function (i) {
          i.classList.remove("open");
        });
        if (!isOpen) {
          item.classList.add("open");
        }
      });
    });
  }

  // Kontaktų forma (demo)
  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Užklausa (demo) būtų išsiųsta į serverį.");
      contactForm.reset();
    });
  }

  // Registracijos forma (demo)
  var registrationForm = document.getElementById("registrationForm");
  if (registrationForm) {
    registrationForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Paraiška (demo) būtų išsiųsta į serverį.");
      registrationForm.reset();
      closeModal();
    });
  }

  // Prisijungimo forma (rolės imitacija)
  var loginForm = document.getElementById("loginForm");
  var currentRoleInfo = document.getElementById("currentRoleInfo");

  function updateRoleInfoText() {
    if (!currentRoleInfo) return;
    var name = localStorage.getItem("rit-user-name");
    var role = localStorage.getItem("rit-user-role");
    if (name && role) {
      currentRoleInfo.textContent =
        "Prisijungta kaip " +
        name +
        " (rolė: " +
        role +
        "). Ši informacija bus naudojama vidinėje zonoje.";
    } else {
      currentRoleInfo.textContent =
        "Šiuo metu neprisijungta. Po prisijungimo rolė matysis čia ir vidinėje zonoje.";
    }
  }

  if (loginForm) {
    // užpildom iš localStorage, jei yra
    var savedName = localStorage.getItem("rit-user-name");
    var savedRole = localStorage.getItem("rit-user-role");
    var nameInput = document.getElementById("loginName");
    var roleSelect = document.getElementById("loginRole");
    var emailInput = document.getElementById("loginEmail");
    if (savedName && nameInput) nameInput.value = savedName;
    if (savedRole && roleSelect) roleSelect.value = savedRole;

    updateRoleInfoText();

    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = nameInput ? nameInput.value.trim() : "";
      var role = roleSelect ? roleSelect.value : "";
      var email = emailInput ? emailInput.value.trim() : "";

      if (!name || !role || !email) {
        alert("Užpildykite visus laukus.");
        return;
      }

      localStorage.setItem("rit-user-name", name);
      localStorage.setItem("rit-user-role", role);
      localStorage.setItem("rit-user-email", email);

      alert(
        "Prisijungimas (demo) sėkmingas. Dabar galite atidaryti vidinę zoną."
      );
      updateRoleInfoText();
    });
  }

  // Vidinė zona - parodom rolę ir vardą
  var roleLabel = document.getElementById("roleLabel");
  var userNameLabel = document.getElementById("userNameLabel");
  if (roleLabel && userNameLabel) {
    var r = localStorage.getItem("rit-user-role") || "nežinoma";
    var n = localStorage.getItem("rit-user-name") || "nežinomas naudotojas";
    roleLabel.textContent = r;
    userNameLabel.textContent = n;
  }

  // Vidinė zona - kursantų filtravimas
  var studentCourseFilter = document.getElementById("studentCourseFilter");
  var studentsTable = document.getElementById("studentsTable");
  if (studentCourseFilter && studentsTable) {
    studentCourseFilter.addEventListener("change", function () {
      var filterVal = studentCourseFilter.value; // all, FALKON, ...
      var rows = studentsTable.querySelectorAll("tbody tr");
      rows.forEach(function (row) {
        var courseTag = row.getAttribute("data-course");
        if (filterVal === "all" || courseTag === filterVal) {
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      });
    });
  }
});
