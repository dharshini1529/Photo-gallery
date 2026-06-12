// All gallery images with category tag
const images = [
    { src: "flower1.jpg",    alt: "flower image",    category: "flowers" },
    { src: "waterfall1.jpg", alt: "waterfalls image", category: "waterfalls" },
    { src: "mountain2.jpg",  alt: "mountain image",  category: "mountain" },
    { src: "flower2.webp",   alt: "flower image",    category: "flowers" },
    { src: "waterfall2.jpg", alt: "waterfall image", category: "waterfalls" },
    { src: "mountain1.jpg",  alt: "mountain image",  category: "mountain" },
    { src: "flower3.jpg",    alt: "flower image",    category: "flowers" },
    { src: "mountain3.jpg",  alt: "mountain image",  category: "mountain" },
    { src: "flower4.jpg",    alt: "flower image",    category: "flowers" }
];

let currentFilter = "all";   // active filter
let filteredImages = [...images]; // currently visible images
let currentIndex = 0;

// ── Lightbox HTML create ──
const lightbox = document.createElement("div");
lightbox.id = "lightbox";
lightbox.innerHTML = `
    <div class="lightbox-overlay" id="lightbox-overlay">
        <div class="lightbox-box">
            <button class="lb-close" id="lb-close">✕</button>
            <button class="lb-prev" id="lb-prev">&#8592;</button>
            <img id="lb-img" src="" alt="">
            <button class="lb-next" id="lb-next">&#8594;</button>
            <p class="lb-caption" id="lb-caption"></p>
            <p class="lb-counter" id="lb-counter"></p>
        </div>
    </div>
`;
document.body.appendChild(lightbox);

// ── Styles inject ──
const style = document.createElement("style");
style.textContent = `
    /* ── Filter active button highlight ── */
    .navmenu button.active-filter {
        background-color: yellowgreen !important;
        color: black !important;
        font-weight: bold;
        box-shadow: 0 0 0 3px rgba(154,205,50,0.4);
    }

    /* ── Gallery image hide/show animation ── */
    .gallary img {
        transition: opacity 0.3s ease, transform 0.3s ease;
    }
    .gallary img.hidden {
        display: none;
    }

    /* ── Lightbox overlay ── */
    #lightbox-overlay {
        display: none;
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.85);
        z-index: 1000;
        justify-content: center;
        align-items: center;
    }
    #lightbox-overlay.active {
        display: flex;
    }
    .lightbox-box {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        background: #1a2e1a;
        border-radius: 16px;
        padding: 20px 30px 16px;
        box-shadow: 0 8px 40px rgba(0,0,0,0.6);
        max-width: 90vw;
        max-height: 90vh;
        animation: lbFadeIn 0.3s ease;
    }
    @keyframes lbFadeIn {
        from { opacity: 0; transform: scale(0.93); }
        to   { opacity: 1; transform: scale(1); }
    }
    #lb-img {
        max-width: 75vw;
        max-height: 65vh;
        border-radius: 10px;
        object-fit: contain;
        box-shadow: 0 4px 20px rgba(0,0,0,0.5);
        transition: opacity 0.2s ease;
    }
    #lb-img.fade { opacity: 0; }
    .lb-close {
        position: absolute;
        top: 10px;
        right: 14px;
        background: none;
        border: none;
        color: #ccc;
        font-size: 22px;
        cursor: pointer;
        line-height: 1;
        transition: color 0.2s;
    }
    .lb-close:hover { color: #fff; }
    .lb-prev, .lb-next {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(255,255,255,0.12);
        border: none;
        color: white;
        font-size: 28px;
        padding: 10px 16px;
        border-radius: 50%;
        cursor: pointer;
        transition: background 0.2s;
        z-index: 10;
    }
    .lb-prev { left: -56px; }
    .lb-next { right: -56px; }
    .lb-prev:hover, .lb-next:hover { background: rgba(255,255,255,0.28); }
    .lb-caption {
        color: #b8d8b8;
        margin-top: 12px;
        font-size: 14px;
        text-transform: capitalize;
        letter-spacing: 0.5px;
    }
    .lb-counter {
        color: #6a9e6a;
        font-size: 12px;
        margin-top: 2px;
    }
    @media (max-width: 600px) {
        .lb-prev { left: 4px; }
        .lb-next { right: 4px; }
        #lb-img { max-width: 82vw; max-height: 55vh; }
    }
`;
document.head.appendChild(style);

// ── Filter logic ──
function applyFilter(category) {
    currentFilter = category;
    const allImgs = document.querySelectorAll(".gallary img");

    // Update filtered list for lightbox navigation
    filteredImages = category === "all"
        ? [...images]
        : images.filter(img => img.category === category);

    // Show/hide gallery images
    allImgs.forEach((imgEl, i) => {
        const cat = images[i].category;
        if (category === "all" || cat === category) {
            imgEl.classList.remove("hidden");
        } else {
            imgEl.classList.add("hidden");
        }
    });

    // Highlight active button
    document.querySelectorAll(".navmenu button").forEach(btn => {
        btn.classList.remove("active-filter");
        if (btn.dataset.filter === category) {
            btn.classList.add("active-filter");
        }
    });
}

// ── Lightbox open ──
function openLightbox(imgSrc) {
    // Find index in filteredImages
    const idx = filteredImages.findIndex(img => img.src === imgSrc);
    if (idx === -1) return;
    currentIndex = idx;
    updateLightbox();
    document.getElementById("lightbox-overlay").classList.add("active");
    document.body.style.overflow = "hidden";
}

// ── Lightbox close ──
function closeLightbox() {
    document.getElementById("lightbox-overlay").classList.remove("active");
    document.body.style.overflow = "";
}

// ── Update lightbox image ──
function updateLightbox() {
    const img = document.getElementById("lb-img");
    img.classList.add("fade");
    setTimeout(() => {
        const current = filteredImages[currentIndex];
        img.src = current.src;
        img.alt = current.alt;
        document.getElementById("lb-caption").textContent = current.alt;
        document.getElementById("lb-counter").textContent = `${currentIndex + 1} / ${filteredImages.length}`;
        img.classList.remove("fade");
    }, 180);
}

// ── Lightbox button events ──
document.getElementById("lb-close").addEventListener("click", closeLightbox);

document.getElementById("lb-prev").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightbox();
});

document.getElementById("lb-next").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % filteredImages.length;
    updateLightbox();
});

document.getElementById("lightbox-overlay").addEventListener("click", (e) => {
    if (e.target === document.getElementById("lightbox-overlay")) closeLightbox();
});

// ── Keyboard navigation ──
document.addEventListener("keydown", (e) => {
    const overlay = document.getElementById("lightbox-overlay");
    if (!overlay.classList.contains("active")) return;
    if (e.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % filteredImages.length;
        updateLightbox();
    } else if (e.key === "ArrowLeft") {
        currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
        updateLightbox();
    } else if (e.key === "Escape") {
        closeLightbox();
    }
});

// ── On page load ──
document.addEventListener("DOMContentLoaded", () => {

    // Attach data-filter to nav buttons
    const buttons = document.querySelectorAll(".navmenu button");
    const filterMap = ["all", "flowers", "mountain", "waterfalls"];
    buttons.forEach((btn, i) => {
        btn.dataset.filter = filterMap[i] || "all";
        btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
    });

    // Set "All Image" as default active
    applyFilter("all");

    // Attach click to each gallery image → open lightbox
    const galleryImgs = document.querySelectorAll(".gallary img");
    galleryImgs.forEach((imgEl, i) => {
        imgEl.style.cursor = "pointer";
        imgEl.addEventListener("click", () => {
            if (!imgEl.classList.contains("hidden")) {
                openLightbox(images[i].src);
            }
        });
    });
});