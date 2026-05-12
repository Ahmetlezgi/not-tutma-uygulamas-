let notlar = JSON.parse(localStorage.getItem("notlar")) || [];

function notlariGoster() {
    const liste = document.getElementById("notListesi");
    liste.innerHTML = "";

    notlar.forEach((not, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${not}</span>
            <button class="sil" onclick="notSil(${index})">Sil</button>
        `;
        liste.appendChild(li);
    });
}

function notEkle() {
    const input = document.getElementById("notInput");
    const yeniNot = input.value.trim();

    if (yeniNot === "") {
        alert("Lütfen bir not yaz.");
        return;
    }

    notlar.push(yeniNot);
    localStorage.setItem("notlar", JSON.stringify(notlar));
    input.value = "";
    notlariGoster();
}

function notSil(index) {
    notlar.splice(index, 1);
    localStorage.setItem("notlar", JSON.stringify(notlar));
    notlariGoster();
}

notlariGoster();
