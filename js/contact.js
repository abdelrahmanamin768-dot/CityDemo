 // Sticky Header on Scroll
    window.addEventListener("scroll", () => {
      const header = document.getElementById("header");
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });

    // Mobile Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");
    
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      navbar.classList.toggle("active");
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!menuToggle.contains(e.target) && !navbar.contains(e.target)) {
        menuToggle.classList.remove("active");
        navbar.classList.remove("active");
      }
    });

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll("nav ul li a");
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navbar.classList.remove("active");
      });
    });

    // Form Submission Handler
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const submitButton = this.querySelector('.submit-btn');
      const originalContent = submitButton.innerHTML;
      
      // Show loading state
      submitButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>جاري الإرسال...</span>';
      submitButton.disabled = true;
      
      // Simulate form submission (replace with actual AJAX call)
      setTimeout(() => {
        // Show success state
        submitButton.innerHTML = '<i class="fa-solid fa-check"></i> <span>تم الإرسال بنجاح!</span>';
        submitButton.style.background = '#00b087';
        
        // Reset form after 3 seconds
        setTimeout(() => {
          submitButton.innerHTML = originalContent;
          submitButton.style.background = '';
          submitButton.disabled = false;
          this.reset();
          
          // Optional: Show success message
          alert('شكراً لتواصلك معنا! سنقوم بالرد عليك في أقرب وقت ممكن.');
        }, 3000);
      }, 2000);
      
      /* 
      // ACTUAL AJAX SUBMISSION (Uncomment when ready)
      const formData = new FormData(this);
      
      fetch('submit-contact.php', {
        method: 'POST',
        body: formData
      })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          submitButton.innerHTML = '<i class="fa-solid fa-check"></i> <span>تم الإرسال بنجاح!</span>';
          submitButton.style.background = '#00b087';
          
          setTimeout(() => {
            submitButton.innerHTML = originalContent;
            submitButton.style.background = '';
            submitButton.disabled = false;
            this.reset();
          }, 3000);
        } else {
          alert('حدث خطأ، يرجى المحاولة مرة أخرى');
          submitButton.innerHTML = originalContent;
          submitButton.disabled = false;
        }
      })
      .catch(error => {
        console.error('Error:', error);
        alert('حدث خطأ، يرجى المحاولة مرة أخرى');
        submitButton.innerHTML = originalContent;
        submitButton.disabled = false;
      });
      */
    });

    // Smooth Scroll Animation for Info Cards
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, index * 100);
        }
      });
    }, observerOptions);

    // Observe all info cards
    document.querySelectorAll('.info-card').forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = `all 0.6s ease ${index * 0.1}s`;
      observer.observe(card);
    });

    // Form validation enhancement
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function(e) {
      // Remove non-numeric characters
      this.value = this.value.replace(/[^0-9]/g, '');
      
      // Limit to 11 digits
      if (this.value.length > 11) {
        this.value = this.value.slice(0, 11);
      }
    });

    // Scroll to top button (optional)
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        // Show scroll to top button if you have one
      }
    });