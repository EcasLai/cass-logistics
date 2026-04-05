// Cass Logistics — Alpine.js Data + Scroll Animations

// ─── Navigation ────────────────────────────────────────────────────────────
function navData() {
  return {
    scrolled: false,
    menuOpen: false,
    init() {
      window.addEventListener('scroll', () => {
        this.scrolled = window.scrollY > 20
      })
    },
    toggleMenu() {
      this.menuOpen = !this.menuOpen
    },
    closeMenu() {
      this.menuOpen = false
    }
  }
}

// ─── Pricing Toggle ─────────────────────────────────────────────────────────
function pricingData() {
  return {
    annual: false,
    plans: {
      starter:    { monthly: 29,  annual: 23  },
      business:   { monthly: 59,  annual: 47  },
      enterprise: { monthly: 99,  annual: 79  },
    },
    price(plan) {
      return this.annual ? this.plans[plan].annual : this.plans[plan].monthly
    },
    savings(plan) {
      const m = this.plans[plan].monthly
      const a = this.plans[plan].annual
      return Math.round((m - a) * 12)
    }
  }
}

// ─── Testimonials Carousel ──────────────────────────────────────────────────
function testimonialData() {
  return {
    active: 0,
    paused: false,
    timer: null,
    items: [
      {
        name: 'Sarah Chen',
        role: 'Operations Manager',
        company: 'RetailCo',
        avatar: 'https://ui-avatars.com/api/?name=Sarah+Chen&background=F97316&color=fff&size=64&rounded=true&bold=true',
        quote: 'Cass Logistics completely transformed our supply chain. Same-day pickups, real-time tracking, and their team is always responsive. We cut shipping delays by 40% in the first quarter.',
        stars: 5,
      },
      {
        name: 'Marcus Williams',
        role: 'Founder',
        company: 'StartupHub',
        avatar: 'https://ui-avatars.com/api/?name=Marcus+Williams&background=EA580C&color=fff&size=64&rounded=true&bold=true',
        quote: "Best logistics partner we've ever worked with. The Business plan pricing is very fair for the level of service you get. Highly recommend to any growing company.",
        stars: 5,
      },
      {
        name: 'Priya Nair',
        role: 'CEO',
        company: 'TechForward',
        avatar: 'https://ui-avatars.com/api/?name=Priya+Nair&background=FB923C&color=fff&size=64&rounded=true&bold=true',
        quote: "We ship to 8 countries and Cass handles it all seamlessly. Their international shipping service is reliable and the customs documentation support saved us countless headaches.",
        stars: 5,
      },
    ],
    init() {
      this.startTimer()
    },
    startTimer() {
      this.timer = setInterval(() => {
        if (!this.paused) this.next()
      }, 4000)
    },
    next() {
      this.active = (this.active + 1) % this.items.length
    },
    prev() {
      this.active = (this.active - 1 + this.items.length) % this.items.length
    },
    goTo(index) {
      this.active = index
    },
    pause() {
      this.paused = true
    },
    resume() {
      this.paused = false
    }
  }
}

// ─── Contact Form ───────────────────────────────────────────────────────────
function contactData() {
  return {
    state: 'idle', // idle | loading | success | error
    errors: {},
    form: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },
    validate() {
      this.errors = {}
      if (!this.form.name.trim()) this.errors.name = 'Name is required.'
      if (!this.form.email.trim()) {
        this.errors.email = 'Email is required.'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email)) {
        this.errors.email = 'Enter a valid email address.'
      }
      if (!this.form.message.trim()) this.errors.message = 'Message is required.'
      return Object.keys(this.errors).length === 0
    },
    submit() {
      if (!this.validate()) return
      this.state = 'loading'
      // Mock submit — replace with real API call (e.g. Formspree, EmailJS)
      setTimeout(() => {
        this.state = 'success'
      }, 1500)
    },
    reset() {
      this.state = 'idle'
      this.errors = {}
      this.form = { name: '', email: '', phone: '', message: '' }
    }
  }
}

// ─── Services Sticky Scroll ─────────────────────────────────────────────────
function servicesScroll() {
  return {
    activeIndex: 0,
    total: 6,
    init() {
      this.onScroll()
    },
    onScroll() {
      const section = document.getElementById('services')
      if (!section) return
      const scrollDriver = section.querySelector('[style*="520vh"]')
      if (!scrollDriver) return
      const top = scrollDriver.getBoundingClientRect().top
      const sh = scrollDriver.offsetHeight
      const vh = window.innerHeight
      const scrolled = Math.max(0, -top) / Math.max(1, sh - vh)
      const index = Math.floor(scrolled * this.total)
      this.activeIndex = Math.min(this.total - 1, Math.max(0, index))
      // Expose activeIndex so foxTracker can read it
      document.getElementById('services').dataset.activeIndex = this.activeIndex
    },
    goTo(i) {
      const section = document.getElementById('services')
      if (!section) return
      const scrollDriver = section.querySelector('[style*="520vh"]')
      if (!scrollDriver) return
      const vh = window.innerHeight
      const sh = scrollDriver.offsetHeight
      const targetY = scrollDriver.getBoundingClientRect().top + window.scrollY + (i / this.total) * (sh - vh) + 1
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    }
  }
}

// ─── Fox Tracker — single fixed model-viewer glides between sections ─────────
function initFoxTracker() {
  const foxWrap = document.getElementById('fox-global')
  const foxEl   = document.getElementById('fox-main-model')

  const zones = [
    { el: document.getElementById('fox-hero-ph'),    orbit: () => '120deg 90deg auto' },
    { el: document.getElementById('fox-services-ph'), orbit: () => {
        const i = parseInt(document.getElementById('services').dataset.activeIndex || '0')
        return i % 2 === 0 ? '-45deg 90deg auto' : '45deg 90deg auto'
      }
    },
  ].filter(z => z.el)

  if (!foxWrap || !foxEl || zones.length === 0) return

  let cL = 0, cT = 0, cW = 0, cH = 0
  let initialized = false
  let lastOrbit = ''

  function score(rect) {
    const cy = rect.top + rect.height / 2
    const dist = Math.abs(cy - window.innerHeight / 2)
    return Math.max(0, 1 - dist / (window.innerHeight * 0.75))
  }

  function tick() {
    const rects  = zones.map(z => z.el.getBoundingClientRect())
    const scores = rects.map(r => score(r))
    const total  = scores.reduce((a, b) => a + b, 0)

    // Fade out when no placeholder is near the viewport center
    foxWrap.style.opacity = Math.min(1, total * 1.5)

    if (total < 0.01) {
      requestAnimationFrame(tick)
      return
    }

    // Weighted-average position across all active placeholders
    let tL = 0, tT = 0, tW = 0, tH = 0
    scores.forEach((s, i) => {
      tL += rects[i].left   * s
      tT += rects[i].top    * s
      tW += rects[i].width  * s
      tH += rects[i].height * s
    })
    tL /= total; tT /= total; tW /= total; tH /= total

    // Dominant zone drives ease speed and top pad
    const dominantIdx = scores.indexOf(Math.max(...scores))
    const ease   = dominantIdx === 0 ? 0.06 : 0.18
    const topPad = dominantIdx === 0 ? 0    : 40

    if (!initialized) {
      cL = tL; cT = tT; cW = tW; cH = tH
      initialized = true
    } else {
      cL += (tL - cL) * ease
      cT += (tT - cT) * ease
      cW += (tW - cW) * ease
      cH += (tH - cH) * ease
    }

    foxWrap.style.left   = cL + 'px'
    foxWrap.style.top    = (cT - topPad) + 'px'
    foxWrap.style.width  = cW + 'px'
    foxWrap.style.height = (cH + topPad) + 'px'

    // Dominant zone drives camera orbit
    const orbit = zones[dominantIdx].orbit()
    if (orbit !== lastOrbit) {
      foxEl.setAttribute('camera-orbit', orbit)
      lastOrbit = orbit
    }

    requestAnimationFrame(tick)
  }

  requestAnimationFrame(tick)
}

// ─── About Fox — independent pop-up from bottom-right ───────────────────────
function initAboutFox() {
  const foxEl = document.getElementById('about-fox-wrap')
  const section = document.getElementById('about')
  if (!foxEl || !section) return

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => foxEl.classList.add('is-visible'), 150)
        observer.unobserve(section)
      }
    })
  }, { threshold: 0.25 })

  observer.observe(section)
}

// ─── Scroll Animations ──────────────────────────────────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1'
        entry.target.style.transform = 'translateY(0)'
        observer.unobserve(entry.target) // animate once
      }
    })
  }, { threshold: 0.12 })

  document.querySelectorAll('[data-animate]').forEach((el, index) => {
    el.style.opacity = '0'
    el.style.transform = 'translateY(60px)'
    el.style.transitionDelay = el.dataset.delay || '0ms'
    observer.observe(el)
  })
}

// Init scroll animations after DOM is ready
// (safe with defer — DOM is ready when deferred scripts run)
function initShowcaseSync() {
  const section    = document.getElementById('showcase')
  const bgVideo    = document.getElementById('showcase-bg-video')
  const sharpVideo = document.getElementById('showcase-sharp-video')
  const panels     = document.querySelectorAll('[data-clip-index]')
  const clipRects  = document.querySelectorAll('#showcase-panels-clip rect')

  if (!section || !bgVideo || !sharpVideo) return

  // Update SVG clip rects to match panel bounding boxes
  function updateClip() {
    const sr = section.getBoundingClientRect()
    panels.forEach((panel, i) => {
      const r = panel.getBoundingClientRect()
      clipRects[i].setAttribute('x',      ((r.left   - sr.left) / sr.width))
      clipRects[i].setAttribute('y',      ((r.top    - sr.top)  / sr.height))
      clipRects[i].setAttribute('width',  (r.width              / sr.width))
      clipRects[i].setAttribute('height', (r.height             / sr.height))
    })
  }

  // Sync sharp video time to bg video
  bgVideo.addEventListener('playing', () => {
    setInterval(() => {
      if (Math.abs(sharpVideo.currentTime - bgVideo.currentTime) > 0.15) {
        sharpVideo.currentTime = bgVideo.currentTime
      }
    }, 200)
  })

  requestAnimationFrame(updateClip)
  window.addEventListener('resize', updateClip)
}

document.addEventListener('DOMContentLoaded', () => {
  // Reveal page after styles/fonts are ready (counterpart to body { opacity: 0 } in head)
  document.body.style.transition = 'opacity 0.4s ease'
  document.body.style.opacity = '1'

  initScrollAnimations()
  initAboutFox()

  // Defer heavy rAF loops until after first paint so hero doesn't stutter
  setTimeout(() => {
    initFoxTracker()
    initShowcaseSync()
  }, 400)
})
