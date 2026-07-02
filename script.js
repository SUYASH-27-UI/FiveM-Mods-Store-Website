function scrollToMods() {
    document.getElementById("mods").scrollIntoView({ behavior: "smooth" });
}

function buyNow() {
    alert("Payment Gateway Coming Soon!");
}

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});

function sendEmail() {
    const email = document.getElementById("emailInput").value;
    const msg = document.getElementById("subscribeMsg");

    if (email === "" || !email.includes("@")) {
        msg.style.color = "red";
        msg.innerText = "Please enter valid email address";
        return;
    }

    msg.style.color = "#00ffcc";
    msg.innerText = "Subscribed Successfully!";

    document.getElementById("emailInput").value = "";
}

function performSearch() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    
    if(query === "") {
        alert("Please type something to search!");
        return;
    }

    // For now just alert (later can filter cards)
    alert("Searching for: " + query);
}

const searchInput = document.getElementById("searchInput");
const dropdown = document.getElementById("searchDropdown");
const headerCenter = document.querySelector(".header-center");

// Input click → expand & show dropdown
searchInput.addEventListener("focus", () => {
    headerCenter.classList.add("expanded");
    dropdown.classList.add("show");
});

// Close dropdown if click outside
document.addEventListener("click", (e) => {
    if(!headerCenter.contains(e.target)) {
        headerCenter.classList.remove("expanded");
        dropdown.classList.remove("show");
    }
});

// Handle category click
document.querySelectorAll(".categories > li").forEach(cat => {
    cat.addEventListener("click", () => {
        // hide other types
        document.querySelectorAll(".types").forEach(t => t.style.display = "none");
        cat.querySelector(".types").style.display = "block";
    });

    // Handle type click
    cat.querySelectorAll(".types li").forEach(typeItem => {
        typeItem.addEventListener("click", (e) => {
            searchInput.value = cat.dataset.cat + " - " + typeItem.textContent;
            dropdown.classList.remove("show");
            headerCenter.classList.remove("expanded");
            e.stopPropagation();
        });
    });
});
