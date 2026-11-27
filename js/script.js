document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("bookingForm");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Заявка отправлена мастеру Малец666!");
            form.reset();
        });
    }
});
