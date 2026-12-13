const filterButtons = document.querySelectorAll(".filter-button");
const workCards = document.querySelectorAll("#works .work-card");
const emptyMessage = document.querySelector(".empty-message");

const endureeonTrack = document.querySelector("#endureeon-track");
if (endureeonTrack) {
    const slides = [...endureeonTrack.children];
    const dots = document.querySelectorAll("[data-endureeon-index]");
    const currentIndex = () => Math.round(endureeonTrack.scrollLeft / endureeonTrack.clientWidth);
    const showSlide = (index) => endureeonTrack.scrollTo({
        left: ((index + slides.length) % slides.length) * endureeonTrack.clientWidth,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    });
    document.querySelectorAll("[data-endureeon-step]").forEach((button) => {
        button.addEventListener("click", () => showSlide(currentIndex() + Number(button.dataset.endureeonStep)));
    });
    dots.forEach((dot) => dot.addEventListener("click", () => showSlide(Number(dot.dataset.endureeonIndex))));
    endureeonTrack.addEventListener("scroll", () => {
        dots.forEach((dot, index) => {
            if (index === currentIndex()) dot.setAttribute("aria-current", "true");
            else dot.removeAttribute("aria-current");
        });
    }, { passive: true });
    endureeonTrack.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            showSlide(currentIndex() + (event.key === "ArrowRight" ? 1 : -1));
        }
    });
    slides.forEach((slide, index) => slide.addEventListener("focus", () => showSlide(index)));
}

const projects = {
    "baryonyx": {
        title: "Baryonyx — Creature Design",
        type: "Endureeon / Creature Design / Work in progress",
        description: "A stylized Baryonyx creature design for Endureeon, a game I am developing independently. Grounded in paleontology and real animal anatomy, the design draws on crocodiles for speculative skin textures and surface details, while incorporating a subtly mystical presence. These work-in-progress renders and a swimming animation explore the design and movement as development continues.",
        tags: ["Endureeon", "Creature Design", "Stylized", "Animation", "Work in Progress"],
        images: [
            "Images/Baryonyx01.png",
            "Images/Baryonyx02.png",
            "Images/Baryonyx03.png",
            "Images/Baryonyx04.png",
            "Images/Baryonyx05.png",
            "Images/Baryonyx06.png",
            "Images/Baryonyx07.png",
            "Images/Baryonyx08.png",
            "Images/Baryonyx09.png",
            "Images/Baryonyx010.png",
            "Images/Baryonyx011.png",
            "Images/Baryonyx012.png",
            "Images/Baryonyx013.png",
            "Images/Baryonyx014.png",
            "Images/Baryonyx015.png",
            "Images/Baryonyx016.png",
            "Images/Baryonyx017.png",
            "Images/Baryonyx swimming.mp4"
        ],
        links: []
    },
    "aion": {
        title: "Aion",
        type: "Endureeon / Character / Work in progress",
        description: "Aion is a character from Endureeon, a game I am developing independently. These work-in-progress images show the character across different poses and views. The design and assets are still in development.",
        tags: ["Endureeon", "Character", "Personal Game", "Work in Progress"],
        images: [
            "Images/Aion posing.png",
            "Images/Aion Confident.png",
            "Images/Aion SideProfile.png",
            "Images/Aion BackView.png",
            "Images/Aion Biceps.png",
            "Images/Aion Hush.png",
            "Images/Aion LookingUp.png",
            "Images/Aion Peace.png",
            "Images/Aion PowPow.png"
        ],
        links: []
    },
    "laelaps": {
        title: "Laelaps",
        type: "Endureeon / Character / Work in progress",
        description: "Laelaps is one of Endureeon's antagonists, inspired by the legend of the hound that could never fail a hunt. These WIPs offer a glimpse into the development of her model and animations.",
        tags: ["Endureeon", "Character", "Personal Game", "Rigging", "Animation Test", "Work in Progress"],
        images: [
            "Images/Laelaps01.png",
            "Images/Laelaps02.png",
            "Images/Laelaps03.png",
            "Images/Laelaps04.png",
            "Images/Laelaps05.png",
            "Images/Laelaps06.png",
            "Images/Laelaps07.png",
            "Images/Laelaps08.png",
            "Images/Laelaps(Animation_test).mp4",
            "Images/Laelaps PonchoBlock.mp4",
            "Images/Laelaps Shooting(Poncho corrected).mp4",
            "Images/Laelaps InvisibilityOn.mp4"
        ],
        links: []
    },
    "empty-palace": {
        title: "Empty Palace",
        type: "Environment / mood piece",
        description: "Atmospheric architectural artwork focused on scale, mood and dark fantasy presentation. includes a making-of video.",
        tags: ["Environment", "Mood", "Lighting", "Composition"],
        images: [
            "Images/empty-palace-main.png",
            "Images/empty-palace-2.png",
            "Images/empty-palace-3.png",
            "Images/empty-palace-4.png",
            "Images/empty-palace-step.mp4"
        ],
        links: []
    },
    "cat-island": {
        title: "Cat Island",
        type: "Environment / diorama study",
        description: "Stylized diorama study focused on color, mood variation and hand-painted presentation. Presented as a visual study rather than a production-optimized asset.",
        tags: ["Environment", "Diorama", "Hand-Painted", "Substance Painter", "ZBrush", "Maya", "Photoshop"],
        images: [
            "Images/cat-island-day.jpeg",
            "Images/cat-island-day-2.png",
            "Images/cat-island-night.png",
            "Images/cat-island-night-2.png"
        ],
        links: [
            { label: "View on Sketchfab", url: "https://sketchfab.com/3d-models/cat-island-e7a30e57808a46c9a56b1b1a2b378ac0" }
        ]
    },
    "sea-creatures": {
        title: "Sea Creatures",
        type: "Creatures / low-poly assets",
        description: "Low-poly marine creature set made for stylized game use, including manta ray, hammerhead shark, orca and humpback whale.",
        tags: ["Creatures", "Low-Poly", "Game Assets", "Stylized"],
        images: [
            "Images/sea-creatures-main.jpeg",
            "Images/sea-creatures-2.jpeg",
            "Images/sea-creatures-3.jpeg",
            "Images/sea-creatures-4.jpeg",
            "Images/sea-creatures-5.jpeg"
        ],
        links: [
            { label: "View on Sketchfab", url: "https://sketchfab.com/3d-models/sea-creatures-a9e579418f36468ba33902eeb8d9d96a" }
        ]
    },
    "carnotaurus": {
        title: "Carnotaurus",
        type: "Creature / stylized game asset",
        description: "Stylized creature model with 7 animations, sculpted in ZBrush, UVs and animation in Blender, and textures in Substance Painter.",
        tags: ["Creature", "ZBrush", "Blender", "Substance Painter", "Animation", "Krita"],
        images: [
            "Images/carnotaurus-main.jpg",
            "Images/carnotaurus-02.png",
            "Images/carno-wireframe.png",
            "Images/carno-matcap.png",
            "Images/carno-matcap-surface.png"
        ],
        links: [
            { label: "View on Sketchfab", url: "https://sketchfab.com/3d-models/carnotaurus-2ed3531d468841c2b635650a16abb353" }
        ]
    },
    "ceratosaurus": {
        title: "Ceratosaurus",
        type: "Creature / stylized game asset",
        description: "A stylized Ceratosaurus creature design grounded in paleontology and real animal anatomy. Iguanas and chameleons provide references for speculative scale patterns and skin details, shaping its scaly, somewhat armored appearance. Built for game-ready presentation, with Blender EEVEE renders, render passes and animation-focused showcase material.",
        tags: ["Creature", "Dinosaur", "Game Asset", "Stylized", "Animation", "Blender"],
        images: [
            "Images/Cerato07.PNG",
            "Images/Cerato01.PNG",
            "Images/Cerato02.PNG",
            "Images/Cerato03.PNG",
            "Images/Cerato04.PNG",
            "Images/Cerato05.PNG",
            "Images/Cerato06.PNG",
            "Images/Cera05.png",
            "Images/Cera06.png",
            "Images/Cera07.png",
            "Images/Cera08.png",
            "Images/Cera09.png",
            "Images/Cera010.png",
            "Images/GenTheropodAnimations_RetargetedToCeratosaurus.mp4"
        ],
        links: [
            { label: "View on Sketchfab", url: "https://sketchfab.com/3d-models/ceratosaurus-a105f43e35824a78ae3cf92ef796ea4d" }
        ]
    },
    "theropod-animation-pack": {
        title: "Theropod Animation System",
        type: "Creature animation pipeline",
        description: "Blender controller setup for theropod animation, with Unity retargeting demonstrations across different models that share the same bone structure.",
        tags: ["Animation", "Creature", "Theropod", "Blender Controllers", "Unity Retargeting", "Technical Art"],
        images: [
            "Images/GenTheropod_ControllersSetup.PNG",
            "Images/How to reutilize the GenTheropodAnimations(FHD).jpg",
            "Images/GenTheropodAnimations_BlankTheropod.mp4",
            "Images/GenTheropodAnimations_RetargetedToCeratosaurus.mp4",
            "Images/GenTheropod_blender controllers showcase.mp4"
        ],
        links: [
            { label: "View on Fab", url: "https://www.fab.com/listings/46a098bb-6411-4bc0-99da-60ec032fa987" }
        ]
    },
    "nemesis": {
        title: "Nemesis",
        type: "Character / creature design",
        description: "Character-focused renders exploring silhouette, form, lighting and presentation across multiple final images.",
        tags: ["Character", "Creature Design", "Rendering", "Cinema 4D", "Hand-painted"],
        images: [
            "Images/Nemesis1.png",
            "Images/Nemesis2.png",
            "Images/Nemesis3.png",
            "Images/Nemesis4.png",
            "Images/Nemesis5.png"
        ],
        links: []
    },
    "moon-guardian": {
        title: "Moon Guardian",
        type: "Character / stylized design",
        description: "Stylized character study focused on shape language, expression and presentation.",
        tags: ["Character", "Stylized", "Design", "Presentation"],
        images: [
            "Images/moon-guardian-1.webp",
            "Images/moon-guardian-2.webp",
            "Images/moon-guardian-3.webp",
            "Images/moon-guardian-4.webp",
            "Images/moon-guardian-5.webp"
        ],
        links: []
    }
};

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.filter;
        let visibleCount = 0;

        filterButtons.forEach((item) => item.classList.remove("is-active"));
        button.classList.add("is-active");

        workCards.forEach((card) => {
            const shouldShow = selectedCategory === "all" || card.dataset.category === selectedCategory;
            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCount += 1;
            }
        });

        if (emptyMessage) {
            emptyMessage.hidden = visibleCount !== 0;
        }
    });
});

const caseModal = document.querySelector("#case-modal");
const caseMainImage = document.querySelector("#case-main-image");
const caseMainVideo = document.querySelector("#case-main-video");
const caseThumbnails = document.querySelector("#case-thumbnails");
const caseTitle = document.querySelector("#case-title");
const caseType = document.querySelector("#case-type");
const caseDescription = document.querySelector("#case-description");
const caseTags = document.querySelector("#case-tags");
const caseActions = document.querySelector("#case-actions");
const caseClose = document.querySelector(".case-close");

function isVideoFile(source) {
    return /\.(mp4|webm|mov|m4v)$/i.test(source);
}

function setCaseMedia(project, index) {
    const source = project.images[index];
    const isVideo = isVideoFile(source);

    caseMainImage.hidden = isVideo;
    caseMainVideo.hidden = !isVideo;

    if (isVideo) {
        caseMainImage.removeAttribute("src");
        caseMainVideo.src = source;
        caseMainVideo.setAttribute("aria-label", `${project.title} video ${index + 1}`);
    } else {
        caseMainVideo.pause();
        caseMainVideo.removeAttribute("src");
        caseMainVideo.load();
        caseMainImage.src = source;
        caseMainImage.alt = `${project.title} image ${index + 1}`;
    }

    caseThumbnails.querySelectorAll(".case-thumbnail").forEach((button, buttonIndex) => {
        button.classList.toggle("is-active", buttonIndex === index);
        button.setAttribute("aria-pressed", String(buttonIndex === index));
    });
}

function openProject(projectId) {
    const project = projects[projectId];

    if (!project || !caseModal) {
        return;
    }

    caseTitle.textContent = project.title;
    caseType.textContent = project.type;
    caseDescription.textContent = project.description;

    caseTags.replaceChildren(...project.tags.map((tag) => {
        const item = document.createElement("li");
        item.textContent = tag;
        return item;
    }));

    caseActions.replaceChildren(...project.links.map((link) => {
        const anchor = document.createElement("a");
        anchor.className = "button button-secondary";
        anchor.href = link.url;
        anchor.target = "_blank";
        anchor.rel = "noreferrer";
        anchor.textContent = link.label;
        return anchor;
    }));

    caseThumbnails.replaceChildren(...project.images.map((source, index) => {
        const button = document.createElement("button");
        button.className = "case-thumbnail";
        button.type = "button";
        button.setAttribute("aria-label", `Show ${project.title} ${isVideoFile(source) ? "video" : "image"} ${index + 1}`);

        if (isVideoFile(source)) {
            const thumbnail = document.createElement("video");
            thumbnail.className = "case-thumbnail-preview";
            thumbnail.muted = true;
            thumbnail.playsInline = true;
            thumbnail.preload = "metadata";
            thumbnail.setAttribute("aria-hidden", "true");
            // Show an early frame without playing or downloading the full clip.
            thumbnail.addEventListener("loadedmetadata", () => {
                if (Number.isFinite(thumbnail.duration) && thumbnail.duration > 0) {
                    thumbnail.currentTime = Math.min(0.2, thumbnail.duration / 2);
                }
            }, { once: true });
            thumbnail.src = source;

            const play = document.createElement("span");
            play.className = "case-thumbnail-play";
            play.setAttribute("aria-hidden", "true");
            play.textContent = "▶";
            button.append(thumbnail, play);
        } else {
            const thumbnail = document.createElement("img");
            thumbnail.src = source;
            thumbnail.alt = "";
            button.append(thumbnail);
        }

        button.addEventListener("click", () => setCaseMedia(project, index));
        return button;
    }));

    setCaseMedia(project, 0);

    if (typeof caseModal.showModal === "function") {
        caseModal.showModal();
    } else {
        caseModal.setAttribute("open", "");
    }
}

document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.project));
});

caseClose?.addEventListener("click", () => {
    caseModal.close();
});

caseModal?.addEventListener("click", (event) => {
    if (event.target === caseModal) {
        caseModal.close();
    }
});

window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && caseModal?.open) {
        caseModal.close();
    }
});

const modelSlides = document.querySelectorAll("[data-model-slide]");
const modelDots = document.querySelectorAll("[data-model-dot]");
const previousModelButton = document.querySelector("[data-carousel-prev]");
const nextModelButton = document.querySelector("[data-carousel-next]");
let activeModelIndex = 0;

function showModel(index) {
    if (modelSlides.length === 0) {
        return;
    }

    activeModelIndex = (index + modelSlides.length) % modelSlides.length;

    modelSlides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeModelIndex;
        slide.hidden = !isActive;
        slide.classList.toggle("is-active", isActive);
    });

    modelDots.forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === activeModelIndex);
    });
}

previousModelButton?.addEventListener("click", () => {
    showModel(activeModelIndex - 1);
});

nextModelButton?.addEventListener("click", () => {
    showModel(activeModelIndex + 1);
});

modelDots.forEach((dot) => {
    dot.addEventListener("click", () => {
        showModel(Number(dot.dataset.modelDot));
    });
});







