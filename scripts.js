window.addEventListener("DOMContentLoaded", init);

function init() {
    const list = document.getElementById("list");
    const addBtn = document.getElementById("addBtn");

    const modal = document.getElementById("modal");
    const nameInput = document.getElementById("nameInput");
    const confirmBtn = document.getElementById("confirmBtn");
    const cancelBtn = document.getElementById("cancelBtn");

    addBtn.addEventListener("click", openModal);
    confirmBtn.addEventListener("click", confirmAdd);
    cancelBtn.addEventListener("click", closeModal);

    nameInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") confirmAdd();
    });

    function openModal() {
        modal.classList.remove("hidden");
        nameInput.value = "";
        nameInput.focus();
    }

    function closeModal() {
        modal.classList.add("hidden");
    }

    function confirmAdd() {
        const name = nameInput.value.trim();
        if (!name) return;

        createItem(name);
        closeModal();
    }

    function createItem(name) {
        const item = document.createElement("div");
        item.classList.add("item");
        item.textContent = name;

        enableSwipeToRemove(item);
        list.appendChild(item);
    }

    function enableSwipeToRemove(element) {
        let startX = 0;
        let currentX = 0;
        let dragging = false;
        const threshold = 120;

        const start = (e) => {
            dragging = true;
            startX = getClientX(e);
        };

        const move = (e) => {
            if (!dragging) return;

            currentX = getClientX(e);
            const diff = currentX - startX;

            if (diff > 0) {
                element.style.transform = `translateX(${diff}px)`;
            }
        };

        const end = () => {
            if (!dragging) return;
            dragging = false;

            const diff = currentX - startX;

            if (diff > threshold) {
                element.classList.add("removing");
                setTimeout(() => element.remove(), 200);
            } else {
                element.style.transform = "translateX(0)";
            }
        };

        element.addEventListener("mousedown", start);
        element.addEventListener("mousemove", move);
        element.addEventListener("mouseup", end);
        element.addEventListener("mouseleave", end);

        element.addEventListener("touchstart", start);
        element.addEventListener("touchmove", move);
        element.addEventListener("touchend", end);
    }

    function getClientX(event) {
        return event.type.includes("mouse")
            ? event.clientX
            : event.touches[0].clientX;
    }
}
