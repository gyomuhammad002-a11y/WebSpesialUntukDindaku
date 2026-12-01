
function bukaSurat() {
    let surat = document.getElementById("isiSurat");

    if (surat.style.display === "block") {
        surat.style.display = "none";
    } else {
        surat.style.display = "block";
    }
}

// Pesan rahasia
function rahasia() {
    document.getElementById("rahasiaText").innerHTML =
        "❤️ Aku mungkin tidak bisa menjanjikan dunia, tetapi aku akan selalu menghargai kehadiranmu. Kamu adalah salah satu hadiah terindah dalam hidupku. I LOVE YOU! 💗";
}

// Mode malam
function modeMalam() {
    document.body.classList.toggle("dark");
}