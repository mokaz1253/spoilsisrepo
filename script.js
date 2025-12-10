document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle")
  const navMenu = document.querySelector(".nav-menu")

  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active")
    navMenu.classList.toggle("active")
  })

  // Close mobile menu when clicking a link
  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("active")
      navMenu.classList.remove("active")
    })
  })

  // Route tabs functionality
  const routeTabs = document.querySelectorAll(".route-tab")
  const routeContents = document.querySelectorAll(".route-content")

  routeTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      const river = this.dataset.river

      // Update active tab
      routeTabs.forEach((t) => t.classList.remove("active"))
      this.classList.add("active")

      // Update active content
      routeContents.forEach((content) => {
        content.classList.remove("active")
        if (content.id === river) {
          content.classList.add("active")
        }
      })
    })
  })

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        const navHeight = document.querySelector(".nav").offsetHeight
        const targetPosition = target.offsetTop - navHeight
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })
      }
    })
  })

  // Navigation background on scroll
  const nav = document.querySelector(".nav")
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      nav.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)"
    } else {
      nav.style.boxShadow = "none"
    }
  })
})
