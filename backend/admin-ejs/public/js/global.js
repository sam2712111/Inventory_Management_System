function safeGet(id){
    return document.getElementById(id);
}

/* =========================
   NOTIFICATION TOGGLE (FIXED)
========================= */
function toggleNotif(e){
    if(e) e.stopPropagation();

    const box = safeGet("notifDropdown");
    if(!box) return;

    const isOpen = box.classList.contains("show");

    // close all dropdowns first
    document.querySelectorAll(".dropdown").forEach(d => {
        d.classList.remove("show");
    });

    if(!isOpen){
        box.classList.add("show");

        if(typeof loadNotifications === "function"){
            loadNotifications();
        }
    }
}

/* =========================
   PROFILE TOGGLE (FIXED)
========================= */
function toggleProfile(e){
    if(e) e.stopPropagation();

    const box = safeGet("profileDropdown");
    if(!box) return;

    const isOpen = box.classList.contains("show");

    // close all dropdowns
    document.querySelectorAll(".profile-dropdown, .dropdown").forEach(d => {
        d.classList.remove("show");
    });

    if(!isOpen){
        box.classList.add("show");
    }
}

/* =========================
   CLOSE ON OUTSIDE CLICK
========================= */
document.addEventListener("click", () => {
    const notif = safeGet("notifDropdown");
    const profile = safeGet("profileDropdown");

    if(notif) notif.classList.remove("show");
    if(profile) profile.classList.remove("show");
});

/* =========================
   SINGLE LIVE SEARCH (FIXED)
========================= */
function liveSearch(inputId, selector){
    const input = document.getElementById(inputId);
    if(!input) return;

    input.addEventListener("input", function(){
        const val = this.value.toLowerCase();

        document.querySelectorAll(selector).forEach(el => {
            const text = el.innerText.toLowerCase();
            el.style.display = text.includes(val) ? "" : "none";
        });
    });
}

function toggleNotif(e){
    e.stopPropagation();
    const box = document.getElementById("notifDropdown");
    if(!box) return;
    box.classList.toggle("show");
}

function toggleProfile(e){
    e.stopPropagation();
    const box = document.getElementById("profileDropdown");
    if(!box) return;
    box.classList.toggle("show");
}

document.addEventListener("click", () => {
    const notif = document.getElementById("notifDropdown");
    const profile = document.getElementById("profileDropdown");

    if(notif) notif.classList.remove("show");
    if(profile) profile.classList.remove("show");
});

/* ACTIVE SIDEBAR MENU */

const sidebarLinks = document.querySelectorAll(".sidebar a");

sidebarLinks.forEach(link => {

    if(link.href === window.location.href){

        link.classList.add("active");

    }

});