// Liste des fichiers PDF disponibles
const pdfFiles = [
  { name: "document1", file: "fichiers/document1.pdf" },
  { name: "REBULLE 605", file: "fichiers/REBULLE 605.pdf" },
  { name: "PSA 048", file: "fichiers/PSA 048.pdf" },
  { name: "ACTH 619", file: "fichiers/ACTH 619.pdf" },
  { name: "27.29 110", file: "fichiers/27.29 110.pdf" },
  { name: "27.29 111", file: "fichiers/27.29 111.pdf" },
  { name: "27.29 112", file: "fichiers/27.29 112.pdf" },
  { name: "ACTH 617", file: "fichiers/ACTH 617.pdf" },
  { name: "ACTH 618", file: "fichiers/ACTH 618.pdf" },
  { name: "ACTH 623", file: "fichiers/ACTH 623.pdf" },
  { name: "ACTH 610", file: "fichiers/ACTH 610.pdf" },
  { name: "Afp 422", file: "fichiers/Afp 422.pdf" },
  { name: "Afp 423", file: "fichiers/Afp 423.pdf" },
  { name: "Afp 424", file: "fichiers/Afp 424.pdf" },
  { name: "Afp 425", file: "fichiers/Afp 425.pdf" },
  { name: "B2 512 ", file: "fichiers/B2 512.pdf" },
  { name: "B2 514 ", file: "fichiers/B2 514.pdf" },
  { name: "B12 - 803 ", file: "fichiers/B12 - 803.pdf" },
  { name: "B12 - 804 ", file: "fichiers/B12 - 804.pdf" },
  { name: "B12 - 805 ", file: "fichiers/B12 - 805.pdf" },
  { name: "B12 - 806 ", file: "fichiers/B12 - 806.pdf" },
  { name: "B12 - 807 ", file: "fichiers/B12 - 807.pdf" },
  { name: "B12 - 808 ", file: "fichiers/B12 - 808.pdf" },
  { name: "BHCG 216 ", file: "fichiers/BHCG 216" },
  { name: "BHCG 218 ", file: "fichiers/BHCG 218" },
  { name: "BHCG 219 ", file: "fichiers/BHCG 219" },
];

// Fonction de recherche intelligente avec affichage en liste
document.getElementById("searchInput").addEventListener("input", function () {
  const query = this.value.toLowerCase().trim();
  const resultsContainer = document.getElementById("results");
  resultsContainer.innerHTML = "";

  if (query === "") return;

  

  // Recherche par mot-clé (partiel inclus)
  const results = pdfFiles.filter(pdf =>
    pdf.name.toLowerCase().includes(query)
  );

  if (results.length > 0) {
    const ul = document.createElement("ul");
    ul.className = "pdf-list";

    results.forEach(pdf => {
      const li = document.createElement("li");
      li.className = "pdf-result";

      const icon = document.createElement("img");
      icon.src = "images/pdf-icon.png"; // Chemin de ton icône
      icon.alt = "PDF";
      icon.className = "pdf-icon";

      const link = document.createElement("a");
      link.href = pdf.file;
      link.target = "_blank";
      link.textContent = pdf.name;

      li.appendChild(icon);
      li.appendChild(link);
      ul.appendChild(li);
    });

    resultsContainer.appendChild(ul);
  } else {
    resultsContainer.innerHTML = "<p>Aucun résultat trouvé.</p>";
  }
});
// Quand on clique sur "Contact", afficher le numéro
document.getElementById("contactBtn").addEventListener("click", function (e) {
  e.preventDefault(); // évite le rechargement de page
  const contactSection = document.getElementById("contactSection");

  // Toggle (afficher/masquer)
  if (contactSection.style.display === "none") {
    contactSection.style.display = "block";
  } else {
    contactSection.style.display = "none";
  }
});


document.getElementById('contactBtn').addEventListener('click', function (e) {
  e.preventDefault();
  const section = document.getElementById('contactSection');
  section.style.display = (section.style.display === 'none') ? 'block' : 'none';
});

