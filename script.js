document.addEventListener("DOMContentLoaded", () => {
  const contentRoot = document.getElementById("content-root");

  const sections = [
    { id: "introducao", data: siteData.introducao },
    { id: "sementes", data: siteData.sementes },
    { id: "beneficios", data: siteData.beneficios },
    { id: "processos", data: siteData.processos },
    { id: "impactos", data: siteData.impactos },
    { id: "sustentabilidade", data: siteData.sustentabilidade },
    { id: "controversias", data: siteData.controversias },
    { id: "futuro", data: siteData.futuro },
    { id: "casos", data: siteData.casos },
    { id: "referencias", data: siteData.referencias }
  ];

  sections.forEach(section => {
    const sectionEl = document.createElement("section");
    sectionEl.id = section.id;
    sectionEl.innerHTML = `
      <h2>${section.data.title}</h2>
      <div class="card">
        ${section.data.content}
      </div>
    `;
    contentRoot.appendChild(sectionEl);
  });
});