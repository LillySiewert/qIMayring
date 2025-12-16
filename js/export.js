// export.js - Modul für den JSON Export

// Statisches Kategorie B
const staticKategorieB = [
    { name: "Zeitlich", unterkategorien: ["Früher", "Aktuell", "Zukünftig"] },
        { name: "Produkt", unterkategorien: ["TUI", "TCU", "TL", "Port", "TPH", "TSC", "Allgemein"] },
        { name: "Umfang", unterkategorien: ["Übergreifend", "Nur Produkt betreffend"] },
        { name: "Kontextdimension", unterkategorien: ["Herausforderung", "Chancen / Positive Aspekte", "Anforderungen", "Offen", "Digitale Barrierefreiheit", "Entwicklung", "Entscheidung"] },
        { name: "Technologie", unterkategorien: ["TZK", "TWL", "QF-Test", "Cucumber", "Karma", "Vitest", "Selenium"] }
];

// Hilfsfunktion: Download als JSON
export function downloadJson(data, filename) {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Export Complete JSON (ohne Originaltext)
export function exportCompleteJSON(projectData) {
    const data = {
        interviews: projectData.interviews.map(i => ({
            interview_id: i.interview_id,
            name: i.name,
            saetze: i.saetze.filter(s => s.markiert)
        })),
        kategoriensystemA: projectData.kategoriensystemA,
        kategoriensystemB: staticKategorieB, // immer statisch inkludiert
        codierungen: projectData.codierungen || []
    };
    downloadJson(data, "complete.json");
}

function exportForReview() {
    const data = {
        interviews: projectData.interviews.map(i => ({
            interview_id: i.interview_id,
            name: i.name,
            saetze: i.saetze
                .filter(s => s.kodierung2)
                .map(s => ({
                    text: s.text,
                    kodierung2: s.kodierung2
                }))
        })),
        kategoriensystemA: projectData.kategoriensystemA,
        kategoriensystemB: projectData.kategoriensystemB
    };
    downloadJson(data, "review.json");
}
