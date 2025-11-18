const hamburger = document.querySelector(".hamburger");
      const navLinks = document.getElementById("navLinks");

      hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        hamburger.classList.toggle("active");
      });

      
      document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("active");
          hamburger.classList.remove("active");
        });
      });
   
      const themeToggle = document.getElementById("themeToggle");
      const themeIcon = themeToggle.querySelector("i");
      const html = document.documentElement;

     
      const currentTheme = localStorage.getItem("theme") || "dark";
      html.setAttribute("data-theme", currentTheme);
      updateThemeIcon(currentTheme);

      themeToggle.addEventListener("click", () => {
        const currentTheme = html.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";

        html.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateThemeIcon(newTheme);
      });

      function updateThemeIcon(theme) {
        if (theme === "light") {
          themeIcon.className = "bx bx-sun";
        } else {
          themeIcon.className = "bx bx-moon";
        }
      }

    
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute("href"));
          if (target) {
            target.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        });
      });

      
      document.getElementById("contactForm").addEventListener("submit", (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        
        alert(
          `Thank you, ${name}! Your message has been received. I'll get back to you at ${email} soon.`
        );

        
        e.target.reset();
      });

    
      let lastScroll = 0;
      const navbar = document.querySelector("nav");

      window.addEventListener("scroll", () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
          const theme = html.getAttribute("data-theme");
          if (theme === "light") {
            navbar.style.background = "rgba(255, 255, 255, 0.98)";
          } else {
            navbar.style.background = "rgba(10, 14, 39, 0.98)";
          }
          navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
        } else {
          const theme = html.getAttribute("data-theme");
          if (theme === "light") {
            navbar.style.background = "rgba(255, 255, 255, 0.95)";
          } else {
            navbar.style.background = "rgba(10, 14, 39, 0.95)";
          }
          navbar.style.boxShadow = "none";
        }

        lastScroll = currentScroll;
      });

    
      const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      }, observerOptions);

   
      document.querySelectorAll(".fade-in").forEach((el) => {
        observer.observe(el);
      });

    
      document.querySelectorAll(".slide-left").forEach((el) => {
        observer.observe(el);
      });

      
      window.addEventListener("scroll", () => {
        const scrolled = window.pageYOffset;
        const heroPattern = document.querySelector(".hero-pattern");
        if (heroPattern) {
          heroPattern.style.transform = `translateY(calc(-50% + ${
            scrolled * 0.3
          }px))`;
        }
      });

    
      document.querySelectorAll(".skill-tag").forEach((tag) => {
        tag.addEventListener("mouseenter", function (e) {
          this.style.transform = "translateY(-3px) scale(1.05)";
        });

        tag.addEventListener("mouseleave", function (e) {
          this.style.transform = "translateY(0) scale(1)";
        });
      });

      
      document.querySelectorAll(".service-item").forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
      });

      
      document.querySelectorAll(".project-card").forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.15}s`;
      });

     
      document
        .querySelectorAll(".form-group input, .form-group textarea")
        .forEach((input) => {
          input.addEventListener("focus", function () {
            this.parentElement.style.transform = "translateX(5px)";
          });

          input.addEventListener("blur", function () {
            this.parentElement.style.transform = "translateX(0)";
          });
        });

     
      const footerText = document.querySelector(".footer-content p");
      if (footerText) {
        footerText.textContent = `© ${new Date().getFullYear()} Luke Maverick Deiparine. All rights reserved.`;
      }

     
      function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
          const later = () => {
            clearTimeout(timeout);
            func(...args);
          };
          clearTimeout(timeout);
          timeout = setTimeout(later, wait);
        };
      }

     
      const debouncedScroll = debounce(() => {
        // Your scroll logic here
      }, 10);

      window.addEventListener("scroll", debouncedScroll);

     
      window.addEventListener("load", () => {
        document.body.classList.add("loaded");
      });

      
      document.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          document.body.classList.add("keyboard-nav");
        }
      });

      document.addEventListener("mousedown", () => {
        document.body.classList.remove("keyboard-nav");
      });