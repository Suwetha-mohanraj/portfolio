// script.js
// Enhanced typing animation and smoother message feedback + animations

document.addEventListener("DOMContentLoaded", () => {
    const typingText = document.querySelector(".typing");
    const text = "Software Developer";
    let i = 0;
  
    function type() {
      if (i < text.length) {
        typingText.textContent += text.charAt(i);
        i++;
        setTimeout(type, 100);
      } else {
        typingText.classList.add("finished");
      }
    }
  
    type();
  
    const form = document.querySelector("form");
    const successMsg = document.getElementById("success-msg");
  
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("input[type='text']").value.trim();
      const email = form.querySelector("input[type='email']").value.trim();
      const message = form.querySelector("textarea").value.trim();
  
      if (!name || !email || !message) {
        alert("Please fill in all fields.");
      } else {
        successMsg.textContent = "✅ Message sent successfully!";
        successMsg.style.color = "#28a745";
        successMsg.style.fontWeight = "600";
        form.reset();
        setTimeout(() => {
          successMsg.textContent = "";
        }, 3000);
      }
    });
  
    // Animate sections on scroll
    const animatedSections = document.querySelectorAll("section");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-section");
        }
      });
    }, {
      threshold: 0.1,
    });
  
    animatedSections.forEach((section) => {
      section.classList.add("hidden-section");
      observer.observe(section);
    });
  });