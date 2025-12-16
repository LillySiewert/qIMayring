import { exportCompleteJSON } from './export.js';

// DOM-Elemente
const markedList = document.getElementById('markedList');
const codingModeSelect = document.getElementById('codingMode');
const katASelect = document.getElementById('katASelect');
const addKatABtn = document.getElementById('addKatABtn');
const katBSelectWrapper = document.getElementById('katBSelectWrapper');
const saveCodingBtn = document.getElementById('saveCodingBtn');

// Export JSON
const exportJSON = document.getElementById('exportJson');
const codingSentence = document.getElementById('codingSentence');

let projectData = { interviews: [], kategoriensystemA: [], kategoriensystemB: [] };
let selectedSentence = null;

// --------------------
// Projekt laden
// --------------------
function loadProject() {
    const saved = localStorage.getItem('qualitativeProject');
    if (saved) projectData = JSON.parse(saved);
    projectData.interviews = projectData.interviews || [];
    projectData.kategoriensystemA = projectData.kategoriensystemA || [];
    projectData.kategoriensystemB = projectData.kategoriensystemB || [
        { name: "Zeitlich", unterkategorien: ["Früher", "Aktuell", "Zukünftig"] },
        { name: "Produkt", unterkategorien: ["TUI", "TCU", "TL", "Port", "TPH", "TSC", "Allgemein"] },
        { name: "Umfang", unterkategorien: ["Übergreifend", "Nur Produkt betreffend"] },
        { name: "Kontextdimension", unterkategorien: ["Herausforderung", "Chancen / Positive Aspekte", "Anforderungen", "Offen", "Digitale Barrierefreiheit", "Entwicklung"] },
        { name: "Technologie", unterkategorien: ["TZK", "TWL", "QF-Test", "Cucumber", "Karma", "Vitest", "Selenium"] }
    ];
}
loadProject();

// --------------------
// Liste markierter Sätze
// --------------------
function updateMarkedList() {
    markedList.innerHTML = '';

    projectData.interviews.forEach((currentInterview) => {
        currentInterview.saetze.forEach((satz, idx) => {
        const li = document.createElement('li');
        li.textContent = satz.text;
        li.classList.add('marked-item');
        if (satz.question === true) li.classList.add("question");

        // Farbe abhängig vom Modus
        let color = '';
        if (satz.intercoder?.farbe) color = satz.intercoder.farbe;
        if (color) li.style.backgroundColor = color;

        // Event-Listener für Klick und Tastendruck
        if (satz.question !== true) {
            li.addEventListener('click', () => {
                selectedSentence = satz;
                showCodingPanel(satz);
                katASelect.focus();
            });
            li.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    selectedSentence = satz;
                    showCodingPanel(satz);
                    katASelect.focus();
                }
            });
        }

        markedList.appendChild(li);
    });
    });
}

// --------------------
// Panel füllen
// --------------------
function showCodingPanel(satz) {
    // Kategorie A
    katASelect.innerHTML = '';
    codingSentence.textContent = `Satz: ${satz.text}`;
    projectData.kategoriensystemA.forEach(k => {
        const opt = document.createElement('option');
        opt.value = k.name;
        opt.textContent = k.name;
        let text = (k.beschreibung != null && k.beschreibung !== '') ? "Beschreibung: " + k.beschreibung : "";
        text += (k.abgrenzung != null && k.abgrenzung !== '') ? (text ? "\n" : "") + "Abgrenzung: " + k.abgrenzung : "";
        opt.title = text || '';
        katASelect.appendChild(opt);
    });

    const katAValue = satz.intercoder?.kategoriensystemA || '';
    katASelect.value = katAValue;

    // Kategorie B rendern
    renderKategorieB(satz);
}

// --------------------
// Kategorie B rendern
// --------------------
function renderKategorieB(satz) {
    katBSelectWrapper.innerHTML = '';

    projectData.kategoriensystemB.forEach(ober => {
        const container = document.createElement('div');
        container.style.marginBottom = '10px';

        const label = document.createElement('label');
        label.textContent = ober.name;
        label.style.fontWeight = 'bold';
        container.appendChild(label);

        if (ober.name === "Produkt") {
            const input = document.createElement('input');
            input.type = 'text';
            input.placeholder = 'Produkt manuell eingeben';
            input.value = satz.intercoder.produkt || '';
            input.addEventListener('input', () => {
                satz.intercoder.produkt = input.value;
                saveProject();
            });
            container.appendChild(input);
        } else {
            const select = document.createElement('select');
            select.innerHTML = '<option value="">-- Unterkategorie --</option>';

            ober.unterkategorien.forEach(u => {
                const opt = document.createElement('option');
                opt.value = u;
                opt.textContent = u;
                select.appendChild(opt);
            });

            // Vorherige Auswahl setzen
            if (!satz.intercoder) satz.intercoder = { kategoriensystemB: [] };
            const vorhandene = ober.unterkategorien.find(u => satz.intercoder.kategoriensystemB.includes(u));
            if (vorhandene) select.value = vorhandene;

            select.addEventListener('change', () => {
                satz.intercoder.kategoriensystemB = satz.intercoder.kategoriensystemB.filter(v => !ober.unterkategorien.includes(v));
                if (select.value) satz.intercoder.kategoriensystemB.push(select.value);
                saveProject();
            });

            container.appendChild(select);
        }
        katBSelectWrapper.appendChild(container);
    });
}

// --------------------
// Kodierung speichern
// --------------------
saveCodingBtn.addEventListener('click', () => {
    if (!selectedSentence) return alert('Bitte Satz auswählen!');
    selectedSentence.intercoder = selectedSentence.intercoder || { kategoriensystemB: [] };
    selectedSentence.intercoder.kategoriensystemA = katASelect.value;
    const kat = projectData.kategoriensystemA.find(k => k.name === katASelect.value);
    selectedSentence.intercoder.farbe = kat?.color || selectedSentence.intercoder.farbe || '#ffff00';
    saveProject();
    updateMarkedList();
});

// --------------------
// Projekt speichern
// --------------------
function saveProject() {
    localStorage.setItem('qualitativeProject', JSON.stringify(projectData));
}

exportJSON.addEventListener("click", () => {
    exportCompleteJSON(projectData);
});

codingModeSelect.addEventListener("change", () => {
    location.reload();
});

// --------------------
// Init
// --------------------
if (projectData.interviews.length > 0) updateMarkedList();
