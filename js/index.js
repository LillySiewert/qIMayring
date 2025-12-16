
import { exportCompleteJSON } from './export.js';



// --- Laden aus localStorage ---
function getProjectData() {
    let projectData = { interviews: [], kategoriensystemA: [], codierungen: [] };
    const saved = localStorage.getItem('qualitativeProject');
    if (saved) projectData = JSON.parse(saved);
    return projectData;
}

    const importJsonInput = document.getElementById("importJson");

    importJsonInput.addEventListener("change", (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                localStorage.setItem('qualitativeProject', JSON.stringify(data));
                alert("Projekt erfolgreich importiert!");
            } catch (err) {
                alert("Fehler beim Parsen der JSON-Datei: " + err);
            }
        };
        reader.readAsText(file);
    });
const exportJson = document.getElementById("exportJson");

exportJson.addEventListener("click", () => {
    exportCompleteJSON(getProjectData());
})