const destinations = [
    {
        title: "Paris",
        location: "Paris, France",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
        category: "Europe",
        description: "This city is famous for its architecture, art museums, and amazing food.",
        added: 2024,
        rating: 4.9,
        details: "Best visited in spring or fall, with time for the Eiffel Tower, the Louvre, and a Seine River cruise.",
        activities: ["Visit the Eiffel Tower", "Walk through the Louvre Museum", "Take a boat ride on the Seine River"]
    },
    {
        title: "Kyoto",
        location: "Kyoto, Japan",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
        category: "Asia",
        description: "Known for classical Buddhist temples, gardens, imperial palaces, and traditional wooden houses.",
        added: 2026,
        rating: 4.8,
        details: "Kyoto combines peaceful temple visits with lively markets and centuries-old tea traditions.",
        activities: ["Walk through Fushimi Inari Shrine", "Explore the Arashiyama Bamboo Grove", "Visit traditional tea houses"]
    },
    {
        title: "Banff",
        location: "Banff National Park, Canada",
        image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=600&q=80",
        category: "Nature",
        description: "In the Rocky Mountains, featuring glacial lakes, cool peaks, and endless wilderness.",
        added: 2025,
        rating: 5,
        details: "Banff is ideal for hikers and nature lovers, with dramatic mountain scenery in every season.",
        activities: ["See Lake Louise", "Hike Johnston Canyon", "Ride the Banff Gondola"]
    },
    {
        title: "Santorini",
        location: "Santorini, Greece",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80",
        category: "Europe",
        description: "Famous for its island views, sunsets, whitewashed houses, and blue-domed churches.",
        added: 2023,
        rating: 4.7,
        details: "Explore cliffside villages, volcanic beaches, and local wineries around the island.",
        activities: ["Watch the sunset in Oia", "Relax on the Red Beach", "Take a catamaran cruise"]
    },
    {
        title: "New York City",
        location: "New York City, USA",
        image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=600&q=80",
        category: "North America",
        description: "Known for its iconic skyline, vibrant neighborhoods, world-class museums, and Broadway shows.",
        added: 2022,
        rating: 4.6,
        details: "New York offers endless food, art, shopping, architecture, and entertainment across many distinct neighborhoods.",
        activities: ["Visit the Statue of Liberty", "Explore Central Park", "See a show on Broadway"]
    },
    {
        title: "Rome",
        location: "Rome, Italy",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80",
        category: "Europe",
        description: "Famous for ancient ruins, historic piazzas, impressive architecture, and delicious cuisine.",
        added: 2025,
        rating: 4.9,
        details: "Rome brings ancient history and modern Italian life together, with landmarks found around nearly every corner.",
        activities: ["Tour the Colosseum", "Visit the Trevi Fountain", "Explore the Vatican Museums"]
    }
];

let activeFilter = "All";

const gallery = document.getElementById("gallery");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortSelect = document.getElementById("sort-items");

function createCard(destination) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
        <div class="card-image-container">
            <img src="${destination.image}" alt="${destination.location}">
            <div class="overlay">
                <h2>${destination.title}</h2>
                <p class="hover-text">${destination.category}</p>
            </div>
        </div>
        <div class="card-content">
            <h3>${destination.location}</h3>
            <p class="description">${destination.description}</p>
            <p class="rating" aria-label="Rated ${destination.rating} out of 5">Rating: ${destination.rating.toFixed(1)} / 5</p>
            <h4>Things to Do:</h4>
            <ul>
                ${destination.activities.map(activity => `<li>${activity}</li>`).join("")}
            </ul>
            <button class="details-button" type="button">View Details</button>
        </div>
    `;

    card.querySelector(".details-button").addEventListener("click", () => openDetails(destination));
    return card;
}

function getVisibleDestinations() {
    const visible = activeFilter === "All"
        ? [...destinations]
        : destinations.filter(destination => destination.category === activeFilter);

    if (sortSelect.value === "title") {
        visible.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortSelect.value === "newest") {
        visible.sort((a, b) => b.added - a.added);
    } else if (sortSelect.value === "rating") {
        visible.sort((a, b) => b.rating - a.rating);
    }

    return visible;
}

function renderGallery() {
    gallery.replaceChildren();
    getVisibleDestinations().forEach(destination => {
        gallery.appendChild(createCard(destination));
    });
}

function openDetails(destination) {
    const modal = document.createElement("div");
    modal.className = "details-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", `${destination.title} details`);
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" type="button" aria-label="Close details">&times;</button>
            <h2>${destination.location}</h2>
            <p>${destination.details}</p>
            <p><strong>Category:</strong> ${destination.category}</p>
            <p><strong>Rating:</strong> ${destination.rating.toFixed(1)} / 5</p>
        </div>
    `;

    const closeModal = () => modal.remove();
    modal.querySelector(".modal-close").addEventListener("click", closeModal);
    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal();
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeModal();
    }, { once: true });

    document.body.appendChild(modal);
    modal.querySelector(".modal-close").focus();
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        filterButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        renderGallery();
    });
});

sortSelect.addEventListener("change", renderGallery);
renderGallery();