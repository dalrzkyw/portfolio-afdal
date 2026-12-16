
/* =========================
   DARK MODE & LIGHT MODE
========================= */

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

// Membaca tema yang tersimpan
const savedTheme = localStorage.getItem("portfolio-theme");

// Mengaktifkan tema sebelumnya
if (savedTheme === "light") {
    document.body.classList.add("light");
    themeIcon.className = "fas fa-sun";
} else {
    document.body.classList.remove("light");
    themeIcon.className = "fas fa-moon";
}

// Mengganti tema
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    if (isLight) {
        themeIcon.className = "fas fa-sun";
        localStorage.setItem("portfolio-theme", "light");
    } else {
        themeIcon.className = "fas fa-moon";
        localStorage.setItem("portfolio-theme", "dark");
    }

});


/* =========================
   CERTIFICATE CATEGORY FILTER
========================= */

const filterButtons = document.querySelectorAll(".filter-btn");

const certificateCards = document.querySelectorAll(".certificate-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Menghapus status active sebelumnya
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Mengaktifkan tombol yang dipilih
        button.classList.add("active");

        // Mengambil kategori
        const selectedCategory = button.dataset.filter;

        // Menampilkan sertifikat sesuai kategori
        certificateCards.forEach(card => {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});
