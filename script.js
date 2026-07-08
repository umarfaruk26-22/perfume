/**
 * script.js
 * Main frontend logic for Luxury Essence.
 * Manages UI interactions, Firestore queries, and mock fallbacks.
 */

import { 
  db, 
  collection, 
  addDoc, 
  getDocs, 
  isFirebaseConfigured 
} from "./firebase.js";

// ==========================================
// 1. PREMIUM MOCK DATA (FAILSAFE FALLBACK)
// ==========================================
const MOCK_PERFUMES = [
  {
    id: "p1",
    name: "Oud Impérial",
    brand: "Luxury Essence",
    category: "woody",
    price: 245.00,
    description: "An opulent blend of dark Cambodian oud, warm leather, and sweet tobacco leaf. Crafted for mysterious evenings, this fragrance leaves an intoxicating trail that demands attention.",
    notes: {
      top: "Saffron, Cardamom, Cypress",
      heart: "Cambodian Oud, Rose, Jasmine",
      base: "Leather, Tobacco Leaf, Amber, Sandalwood"
    },
    longevity: 9,
    projection: 8,
    featured: true,
    image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "p2",
    name: "Nectar Doré",
    brand: "Luxury Essence",
    category: "floral",
    price: 195.00,
    description: "A delicate, shimmering floral bouquet centered around precious Turkish damask rose, orange blossom, and a trace of wild Provence lavender. Soft, romantic, and ethereal.",
    notes: {
      top: "Turkish Rose, Bergamot, Pink Pepper",
      heart: "French Orange Blossom, Violet, Iris",
      base: "White Musk, Vanilla Absolute, Patchouli"
    },
    longevity: 7,
    projection: 6,
    featured: false,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "p3",
    name: "Vapor Ambré",
    brand: "Luxury Essence",
    category: "oriental",
    price: 260.00,
    description: "An enchanting, resinous masterpiece blending warm golden ambergris, cinnamon bark, and rich velvet musk. Evokes the atmosphere of a private, firelit salon in the heart of winter.",
    notes: {
      top: "Cinnamon, Nutmeg, Coriander",
      heart: "Golden Amber, Labdanum, Benzoin",
      base: "Vanilla Bean, Tonka Bean, Velvet Musk, Frankincense"
    },
    longevity: 10,
    projection: 9,
    featured: true,
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "p4",
    name: "Soleil Sauvage",
    brand: "Luxury Essence",
    category: "citrus",
    price: 185.00,
    description: "A vibrant sun-drenched splash of Sicilian green mandarin, Calabrian bergamot, and bitter orange, tempered by crushed mint leaves and vetiver root. High-energy, crisp, and sophisticated.",
    notes: {
      top: "Green Mandarin, Calabrian Bergamot, Mint",
      heart: "Bitter Orange, Neroli, Basil",
      base: "Haitian Vetiver, Cedarwood, Iso E Super"
    },
    longevity: 6,
    projection: 7,
    featured: false,
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "p5",
    name: "Aqua Infinité",
    brand: "Luxury Essence",
    category: "fresh",
    price: 210.00,
    description: "A saline-infused breath of coastal air. Mineral marine notes merge with sea salt, white sage, and sun-bleached driftwood, creating a profound, clean, and expansive aura.",
    notes: {
      top: "Sea Salt, Seaweed, Aldehydes",
      heart: "White Sage, Lavender, Myrtle",
      base: "Driftwood, Ambrette Seed, Oakmoss"
    },
    longevity: 8,
    projection: 7,
    featured: false,
    image: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "p6",
    name: "Bois de Santal",
    brand: "Luxury Essence",
    category: "woody",
    price: 230.00,
    description: "A creamy, enveloping forest floor symphony. Rich Australian sandalwood and dry cedar wood are elevated by cardamon spiciness and a soothing base of cashmere musk.",
    notes: {
      top: "Cardamom, Violet Leaves",
      heart: "Australian Sandalwood, Virginia Cedar, Papyrus",
      base: "Cashmere Musk, Amber, Leather"
    },
    longevity: 8,
    projection: 8,
    featured: false,
    image: "https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "p7",
    name: "Jardin Secret",
    brand: "Luxury Essence",
    category: "floral",
    price: 215.00,
    description: "An intimate wander through a hidden jasmine arbor. Features high-grade grandiflorum jasmine absolute, green ivy vines, and base notes of delicate white woods and honey.",
    notes: {
      top: "Ivy Green Leaf, Galbanum",
      heart: "Jasmine Absolute, Tuberose, Honeysuckle",
      base: "White Patchouli, Cedar, Honeycomb"
    },
    longevity: 7,
    projection: 7,
    featured: false,
    image: "https://images.unsplash.com/photo-1615396879814-480bc0976020?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "p8",
    name: "Aura Royale",
    brand: "Luxury Essence",
    category: "oriental",
    price: 280.00,
    description: "The crown jewel of our house. Rare red saffron, bittersweet Moroccan almond, and premium Egyptian jasmine layered over heavy amberwoods and precious cedar extracts. Regal, commanding, and unforgettable.",
    notes: {
      top: "Saffron, Bitter Moroccan Almond",
      heart: "Egyptian Jasmine, Cedarwood",
      base: "Amberwood, Ambergris, Musk"
    },
    longevity: 10,
    projection: 10,
    featured: true,
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&q=80&w=600"
  }
];

const MOCK_TESTIMONIALS = [
  {
    quote: "Luxury Essence has completely redefined my fragrance wardrobe. Oud Impérial is a masterpiece of projection. I receive compliments wherever I travel.",
    author: "Lady Vivienne Westwood",
    role: "Vogue Columnist & Art Curator",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "The complexity of Vapor Ambré is sublime. It evolves throughout the day, showing layers of warm ambergris, velvet spices, and soft vanilla. It is pure art.",
    author: "Marc-Antoine Gabriel",
    role: "Haute Couture Designer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "A rare find in modern perfumery. The packaging alone is a work of collector's value, but the scents are the true legacy. Highly recommended for purists.",
    author: "Sophia Sterling-Gould",
    role: "Editor, Perfume Society London",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
  }
];

// State Management variables
let perfumesList = [];
let filteredPerfumes = [];
let currentCategory = "all";
let searchQuery = "";
let currentTestimonialIndex = 0;

// ==========================================
// 2. INITIALIZATION & DATA LOADING
// ==========================================
window.addEventListener("DOMContentLoaded", () => {
  // Initialize UI Features
  initPreloader();
  initStickyNavbar();
  initMobileMenu();
  initScrollAnimations();
  initButtonRipple();
  initScrollProgress();
  initScrollToTop();
  
  // Load Dynamic Data
  loadPerfumeData();
  renderTestimonials();
  
  // Bind Events
  bindFilterEvents();
  bindSearchEvents();
  bindContactForm();
});

// Preloader Fade Out
function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        preloader.classList.add("fade-out");
        // Start hero section slide entrance
        document.querySelector(".hero-content")?.classList.add("fade-in-up");
      }, 600);
    });
  }
}

// Fetch Perfume Data (Firestore + Fallback logic)
async function loadPerfumeData() {
  const loader = document.getElementById("collection-loader");
  const grid = document.getElementById("perfume-grid");
  const featuredBox = document.getElementById("featured-list");

  try {
    if (isFirebaseConfigured && db) {
      console.log("Fetching collection data from Firestore...");
      const snapshot = await getDocs(collection(db, "perfumes"));
      
      if (!snapshot.empty) {
        perfumesList = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          perfumesList.push({
            id: doc.id,
            name: data.name || "Unnamed Scent",
            brand: data.brand || "Luxury Essence",
            category: (data.category || "other").toLowerCase(),
            price: Number(data.price) || 0,
            description: data.description || "",
            notes: data.notes || { top: "N/A", heart: "N/A", base: "N/A" },
            longevity: Number(data.longevity) || 5,
            projection: Number(data.projection) || 5,
            featured: !!data.featured,
            image: data.image || "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=600"
          });
        });
        console.log(`Fetched ${perfumesList.length} documents from Firestore.`);
      } else {
        console.warn("Firestore 'perfumes' collection is empty. Utilizing preloaded mock database.");
        perfumesList = [...MOCK_PERFUMES];
      }
    } else {
      perfumesList = [...MOCK_PERFUMES];
    }
  } catch (error) {
    console.error("Firestore fetch error. Falling back to local mock data.", error);
    perfumesList = [...MOCK_PERFUMES];
  } finally {
    // Hide skeleton loading box
    if (loader) loader.classList.add("hidden");
    
    // Set initial render arrays
    filteredPerfumes = [...perfumesList];
    
    // Trigger rendering
    renderCollectionGrid();
    renderFeaturedList();
    
    // Re-initialize lazy loaded image handlers
    initLazyLoading();
  }
}

// ==========================================
// 3. RENDER COMPONENTS
// ==========================================

// Render collection cards
function renderCollectionGrid() {
  const grid = document.getElementById("perfume-grid");
  const noResults = document.getElementById("no-results");
  
  if (!grid) return;
  grid.innerHTML = "";

  if (filteredPerfumes.length === 0) {
    noResults?.classList.remove("hidden");
    return;
  }
  
  noResults?.classList.add("hidden");

  filteredPerfumes.forEach((perfume) => {
    const card = document.createElement("div");
    card.className = "perfume-card scroll-reveal-up";
    
    // Handle complex or simple notes object
    const topNotes = getNotesSnippet(perfume.notes);

    card.innerHTML = `
      <div class="card-img-container">
        ${perfume.featured ? '<span class="card-badge">Exclusive</span>' : ''}
        <img src="${perfume.image}" alt="${perfume.name} Bottle" class="card-img lazy-img">
        <div class="card-overlay"></div>
      </div>
      <div class="card-body">
        <span class="card-brand">${perfume.brand}</span>
        <h3 class="card-title">${perfume.name}</h3>
        <span class="card-category">${perfume.category}</span>
        <p class="card-desc">${perfume.description}</p>
        <div class="card-footer">
          <span class="card-price">$${perfume.price.toFixed(2)}</span>
          <button class="btn-card-details" data-id="${perfume.id}">
            <span>View Details</span>
            <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  // Bind view details click events on cards
  grid.querySelectorAll(".btn-card-details").forEach(btn => {
    btn.addEventListener("click", () => {
      const pId = btn.getAttribute("data-id");
      openDetailsModal(pId);
    });
  });
}

// Render Featured Masterpieces (Alternating Rows)
function renderFeaturedList() {
  const container = document.getElementById("featured-list");
  if (!container) return;
  container.innerHTML = "";

  const featuredPerfumes = perfumesList.filter(p => p.featured);

  if (featuredPerfumes.length === 0) {
    container.innerHTML = `
      <div class="text-center py-5 border-light">
        <p class="text-muted">No exclusive releases featured at this moment.</p>
      </div>
    `;
    return;
  }

  featuredPerfumes.forEach((perfume) => {
    const row = document.createElement("div");
    row.className = "featured-item-row";
    
    const notesArray = extractNotesArray(perfume.notes);
    let notesMarkup = "";
    notesArray.forEach(note => {
      notesMarkup += `<span class="note-tag">${note}</span>`;
    });

    row.innerHTML = `
      <div class="featured-img-col">
        <img src="${perfume.image}" alt="${perfume.name} Exclusive presentation" class="lazy-img">
      </div>
      <div class="featured-content-col scroll-reveal-right">
        <span class="featured-tag">Collection Privée</span>
        <h3 class="featured-name">${perfume.name}</h3>
        <div class="featured-meta">
          <span><i class="fa-solid fa-flask"></i> ${perfume.category}</span>
          <span><i class="fa-solid fa-award"></i> Signature Blend</span>
        </div>
        <p class="featured-desc">${perfume.description}</p>
        <div class="featured-notes-preview">
          <h5>Odorant Composition</h5>
          <div class="preview-notes-tags">
            ${notesMarkup}
          </div>
        </div>
        <div class="featured-price-row">
          <span class="featured-price">$${perfume.price.toFixed(2)}</span>
          <button class="btn btn-gold btn-featured-details ripple-btn" data-id="${perfume.id}">
            <span>View Details</span>
          </button>
        </div>
      </div>
    `;

    container.appendChild(row);
  });

  // Bind details trigger to featured row buttons
  container.querySelectorAll(".btn-featured-details").forEach(btn => {
    btn.addEventListener("click", () => {
      const pId = btn.getAttribute("data-id");
      openDetailsModal(pId);
    });
  });
}

// Render Testimonials Carousel
function renderTestimonials() {
  const container = document.getElementById("testimonials-carousel");
  const dotsContainer = document.getElementById("carousel-dots");
  
  if (!container || !dotsContainer) return;
  container.innerHTML = "";
  dotsContainer.innerHTML = "";

  MOCK_TESTIMONIALS.forEach((t, index) => {
    // Card slide
    const slide = document.createElement("div");
    slide.className = "testimonial-card";
    slide.innerHTML = `
      <i class="fa-solid fa-quote-left quote-icon"></i>
      <blockquote class="testimonial-quote">"${t.quote}"</blockquote>
      <img src="${t.image}" alt="${t.author}" class="testimonial-author-img lazy-img">
      <h4 class="author-name">${t.author}</h4>
      <span class="author-role">${t.role}</span>
    `;
    container.appendChild(slide);

    // Indicator Dot
    const dot = document.createElement("span");
    dot.className = `dot ${index === 0 ? 'active' : ''}`;
    dot.setAttribute("data-index", index);
    dot.addEventListener("click", () => {
      jumpToTestimonial(index);
    });
    dotsContainer.appendChild(dot);
  });

  // Attach carousel navigation buttons
  document.getElementById("prev-testimonial")?.addEventListener("click", () => {
    navigateTestimonial(-1);
  });
  document.getElementById("next-testimonial")?.addEventListener("click", () => {
    navigateTestimonial(1);
  });
}

// Slide Testimonials
function navigateTestimonial(direction) {
  const total = MOCK_TESTIMONIALS.length;
  currentTestimonialIndex = (currentTestimonialIndex + direction + total) % total;
  jumpToTestimonial(currentTestimonialIndex);
}

function jumpToTestimonial(index) {
  const container = document.getElementById("testimonials-carousel");
  const dots = document.querySelectorAll(".carousel-dots .dot");
  
  currentTestimonialIndex = index;
  
  if (container) {
    container.style.transform = `translateX(-${index * 100}%)`;
  }

  dots.forEach((dot, dIdx) => {
    if (dIdx === index) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

// ==========================================
// 4. SEARCH & FILTER INTERACTION
// ==========================================

// Category Click Filters
function bindFilterEvents() {
  const tabs = document.querySelectorAll(".category-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      currentCategory = tab.getAttribute("data-category").toLowerCase();
      applyFilters();
    });
  });
}

// Search Inputs
function bindSearchEvents() {
  const searchInput = document.getElementById("perfume-search");
  const clearBtn = document.getElementById("clear-search");
  const resetBtn = document.getElementById("reset-filters-btn");
  
  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    
    if (searchQuery.length > 0) {
      clearBtn.style.display = "block";
    } else {
      clearBtn.style.display = "none";
    }
    
    applyFilters();
  });

  clearBtn?.addEventListener("click", () => {
    if (searchInput) {
      searchInput.value = "";
      searchQuery = "";
      clearBtn.style.display = "none";
      applyFilters();
    }
  });

  resetBtn?.addEventListener("click", () => {
    // Reset filters
    if (searchInput) {
      searchInput.value = "";
      searchQuery = "";
    }
    if (clearBtn) clearBtn.style.display = "none";
    
    currentCategory = "all";
    const tabs = document.querySelectorAll(".category-tab");
    tabs.forEach(t => {
      if (t.getAttribute("data-category") === "all") t.classList.add("active");
      else t.classList.remove("active");
    });
    
    applyFilters();
  });

  // Footer links to category mapping
  document.querySelectorAll(".footer-links a[data-target-cat]").forEach(link => {
    link.addEventListener("click", (e) => {
      const cat = link.getAttribute("data-target-cat");
      currentCategory = cat;
      
      const tabs = document.querySelectorAll(".category-tab");
      tabs.forEach(t => {
        if (t.getAttribute("data-category") === cat) t.classList.add("active");
        else t.classList.remove("active");
      });
      
      applyFilters();
    });
  });
}

// Filter core logic
function applyFilters() {
  filteredPerfumes = perfumesList.filter(perfume => {
    // Category match
    const matchesCategory = (currentCategory === "all") || (perfume.category === currentCategory);
    
    // Keyword match
    let matchesKeyword = true;
    if (searchQuery) {
      const name = perfume.name.toLowerCase();
      const brand = perfume.brand.toLowerCase();
      const desc = perfume.description.toLowerCase();
      const cat = perfume.category.toLowerCase();
      
      // Notes match
      let notesStr = "";
      if (perfume.notes) {
        if (typeof perfume.notes === 'string') notesStr = perfume.notes.toLowerCase();
        else {
          notesStr = `${perfume.notes.top || ''} ${perfume.notes.heart || ''} ${perfume.notes.base || ''}`.toLowerCase();
        }
      }

      matchesKeyword = name.includes(searchQuery) || 
                       brand.includes(searchQuery) || 
                       desc.includes(searchQuery) || 
                       cat.includes(searchQuery) ||
                       notesStr.includes(searchQuery);
    }

    return matchesCategory && matchesKeyword;
  });

  renderCollectionGrid();
}

// ==========================================
// 5. DETAIL MODAL DIALOG POPUP
// ==========================================
function openDetailsModal(id) {
  const perfume = perfumesList.find(p => p.id === id);
  if (!perfume) return;

  const modal = document.getElementById("details-modal");
  
  // Populate UI
  document.getElementById("modal-perfume-img").src = perfume.image;
  document.getElementById("modal-perfume-brand").innerText = perfume.brand;
  document.getElementById("modal-perfume-name").innerText = perfume.name;
  document.getElementById("modal-perfume-category").innerText = perfume.category;
  document.getElementById("modal-perfume-price").innerText = `$${perfume.price.toFixed(2)}`;
  document.getElementById("modal-perfume-desc").innerText = perfume.description;
  
  // Notes breakdown handles
  const notes = perfume.notes || {};
  document.getElementById("modal-notes-top").innerText = typeof notes === 'string' ? notes : (notes.top || "N/A");
  document.getElementById("modal-notes-heart").innerText = typeof notes === 'string' ? "Unique Scent Accord" : (notes.heart || "N/A");
  document.getElementById("modal-notes-base").innerText = typeof notes === 'string' ? "Special Extract Oils" : (notes.base || "N/A");
  
  // Performance indicators values & bars
  const longevityScore = perfume.longevity || 5;
  const projectionScore = perfume.projection || 5;
  
  document.getElementById("modal-longevity-val").innerText = getPerformanceLabel(longevityScore);
  document.getElementById("modal-projection-val").innerText = getPerformanceLabel(projectionScore);
  
  const longevityBar = document.getElementById("modal-longevity-bar");
  const projectionBar = document.getElementById("modal-projection-bar");
  
  if (longevityBar) longevityBar.style.width = "0%";
  if (projectionBar) projectionBar.style.width = "0%";
  
  // Open modal animation toggle
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // Scroll Lock

  // Animate indicators with delay
  setTimeout(() => {
    if (longevityBar) longevityBar.style.width = `${longevityScore * 10}%`;
    if (projectionBar) projectionBar.style.width = `${projectionScore * 10}%`;
  }, 150);

  // Close Events Bindings
  const closeBtn = document.getElementById("modal-close");
  const closeModalHandler = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // Unlock scroll
    closeBtn.removeEventListener("click", closeModalHandler);
    modal.removeEventListener("click", overlayClickHandler);
    document.removeEventListener("keydown", keyHandler);
  };

  const overlayClickHandler = (e) => {
    if (e.target === modal) closeModalHandler();
  };

  const keyHandler = (e) => {
    if (e.key === "Escape") closeModalHandler();
  };

  closeBtn.addEventListener("click", closeModalHandler);
  modal.addEventListener("click", overlayClickHandler);
  document.addEventListener("keydown", keyHandler);
}

// Convert metrics number (1-10) to luxury text labels
function getPerformanceLabel(score) {
  if (score >= 9) return `Supreme Masterpiece (${score}/10)`;
  if (score >= 8) return `Strong Sillage (${score}/10)`;
  if (score >= 6) return `Moderate/Long (${score}/10)`;
  return `Soft Aura (${score}/10)`;
}

// ==========================================
// 6. CONTACT FORM HANDLING WITH FIRESTORE
// ==========================================
function bindContactForm() {
  const form = document.getElementById("perfume-contact-form");
  const submitBtn = document.getElementById("contact-submit-btn");
  
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    // Clear validation status
    const groups = form.querySelectorAll(".form-group");
    groups.forEach(g => g.classList.remove("invalid"));
    
    // Read values
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();
    
    let isValid = true;

    // Validate Name
    if (!name) {
      document.getElementById("contact-name").closest(".form-group").classList.add("invalid");
      isValid = false;
    }
    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailPattern.test(email)) {
      document.getElementById("contact-email").closest(".form-group").classList.add("invalid");
      isValid = false;
    }
    // Validate Subject
    if (!subject) {
      document.getElementById("contact-subject").closest(".form-group").classList.add("invalid");
      isValid = false;
    }
    // Validate Message
    if (!message) {
      document.getElementById("contact-message").closest(".form-group").classList.add("invalid");
      isValid = false;
    }

    if (!isValid) return;

    // Loading State
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `<span>Transmitting...</span> <i class="fa-solid fa-circle-notch fa-spin"></i>`;
    submitBtn.disabled = true;

    const contactPayload = {
      name,
      email,
      subject,
      message,
      date: new Date().toISOString()
    };

    try {
      if (isFirebaseConfigured && db) {
        // Save to firestore collection
        await addDoc(collection(db, "contacts"), contactPayload);
      } else {
        // Simulate remote api latency
        await new Promise(resolve => setTimeout(resolve, 800));
        console.log("Mock saved contact message:", contactPayload);
      }
      
      // Success toast trigger
      showToast("Message Transmitted", "Our concierge will review your message shortly.", "fa-circle-check");
      form.reset();
      
    } catch (err) {
      console.error("Transmission failed:", err);
      showToast("Transmission Error", "Unable to contact concierge database. Try again later.", "fa-circle-exclamation");
    } finally {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}

// Show Premium custom toast alerts
function showToast(title, desc, iconName) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast-alert";
  toast.innerHTML = `
    <i class="fa-solid ${iconName} toast-icon"></i>
    <div class="toast-text">
      <h4>${title}</h4>
      <p>${desc}</p>
    </div>
  `;

  container.appendChild(toast);

  // Automatically fade out and remove toast after 4.5 seconds
  setTimeout(() => {
    toast.classList.add("fade-away");
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4500);
}

// ==========================================
// 7. DYNAMIC UI INTERACTIVE ELEMENTS
// ==========================================

// Sticky nav and shrink logic
function initStickyNavbar() {
  const nav = document.getElementById("navbar");
  if (!nav) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });
}

// Mobile responsive drawer menu
function initMobileMenu() {
  const toggle = document.getElementById("mobile-toggle");
  const menu = document.getElementById("nav-menu");
  const links = document.querySelectorAll(".nav-link");

  if (!toggle || !menu) return;

  const toggleHandler = () => {
    toggle.classList.toggle("active");
    menu.classList.toggle("active");
    // Prevent body background scroll on active drawer menu
    if (menu.classList.contains("active")) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  };

  toggle.addEventListener("click", toggleHandler);

  links.forEach(link => {
    link.addEventListener("click", () => {
      toggle.classList.remove("active");
      menu.classList.remove("active");
      document.body.style.overflow = "";
    });
  });
}

// Scroll Indicator Progress Bar
function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;

  window.addEventListener("scroll", () => {
    const scrollPosition = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (scrollPosition / height) * 100;
    bar.style.width = `${scrolled}%`;
  });
}

// Scroll to Top circular dynamic button
function initScrollToTop() {
  const btn = document.getElementById("scroll-to-top");
  const circle = document.querySelector(".scroll-circle");
  const circumference = 113; // 2 * Math.PI * radius (18)

  if (!btn || !circle) return;

  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference;

  window.addEventListener("scroll", () => {
    const scrollPos = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (scrollPos > 300) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }

    const progress = scrollPos / height;
    const offset = circumference - (progress * circumference);
    circle.style.strokeDashoffset = Math.max(0, offset);
  });

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// Button ripple micro-interaction
function initButtonRipple() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".ripple-btn");
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement("span");
    ripple.className = "ripple-span";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    btn.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
}

// Scroll active navigation anchors highlighter
function initScrollAnimations() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  // IntersectionObserver for elements scroll entry transitions
  const animationOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const animObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        
        // Trigger statistics counters when scrolled about section
        if (entry.target.id === "about") {
          animateCounters();
        }
      }
    });
  }, animationOptions);

  sections.forEach(sec => {
    sec.classList.add("scroll-anim-trigger");
    animObserver.observe(sec);
  });

  // Track active menu highlight on scroll
  window.addEventListener("scroll", () => {
    let currentActiveId = "";
    const scrollOffset = window.scrollY + 120; // Navigation offset trigger
    
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollOffset >= top && scrollOffset < top + height) {
        currentActiveId = sec.getAttribute("id");
      }
    });

    if (currentActiveId) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentActiveId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

// Count up stats logic
let countersStarted = false;
function animateCounters() {
  if (countersStarted) return;
  
  const numbers = document.querySelectorAll(".stat-number");
  if (numbers.length === 0) return;
  countersStarted = true;

  numbers.forEach(num => {
    const target = Number(num.getAttribute("data-target"));
    const duration = 2000; // Count speed
    const stepCount = 50;
    const stepTime = duration / stepCount;
    
    // Smooth start value for high target digits
    let current = target > 1900 ? target - 60 : 0;
    const increment = Math.ceil((target - current) / stepCount);
    
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        num.innerText = target + (target === 1920 ? "" : "+");
        clearInterval(interval);
      } else {
        num.innerText = current;
      }
    }, stepTime);
  });
}

// Lazy loading image handler
function initLazyLoading() {
  const images = document.querySelectorAll(".lazy-img");
  
  if ("IntersectionObserver" in window) {
    const imgObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.src; // Keep or trigger loading
          img.classList.add("loaded");
          imgObserver.unobserve(img);
        }
      });
    });
    
    images.forEach(img => imgObserver.observe(img));
  } else {
    // Fallback for older engines
    images.forEach(img => img.classList.add("loaded"));
  }
}

// ==========================================
// 8. HELPERS & FORMATTING
// ==========================================

// Parse notes to simple comma-separated string
function getNotesSnippet(notes) {
  if (!notes) return "Luxury blend";
  if (typeof notes === 'string') return notes;
  return `${notes.top || ''}, ${notes.heart || ''}, ${notes.base || ''}`.trim().replace(/^,|,$/g, '');
}

// Extract composite notes to a clean array
function extractNotesArray(notes) {
  if (!notes) return ["Luxury Blend"];
  if (typeof notes === 'string') {
    return notes.split(",").map(n => n.trim()).slice(0, 4);
  }
  
  const tags = [];
  if (notes.top) tags.push(...notes.top.split(",").map(n => n.trim()));
  if (notes.heart) tags.push(...notes.heart.split(",").map(n => n.trim()));
  if (notes.base) tags.push(...notes.base.split(",").map(n => n.trim()));
  
  // Return unique tags limited to 4
  return [...new Set(tags)].slice(0, 4);
}
