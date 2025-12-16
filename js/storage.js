// storage.js
if (!window.projectData) {
    window.projectData = {
        interviews: [],
        kategoriensystemA: [],
        kategoriensystemB: [],
        codierungen: []
    };
}

// --- JSON Import ---
function loadProjectData(jsonData){ window.projectData = jsonData; }

// --- JSON Export ---
function exportProjectJSON(filename="projekt_export.json"){
    const dataStr = JSON.stringify(window.projectData, null, 2);
    const blob = new Blob([dataStr], {type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// --- CSV Export ---
function exportProjectCSV(filename="projekt_export.csv"){
    let csv = "Interview;SatzNummer;Satz;Kategorie_A;Zeitlich;Produkt;Umfang;Kontext;Technologie\n";
    const data = window.projectData;
    if(!data || !data.codierungen) return;

    data.codierungen.forEach(c => {
        const interview = data.interviews.find(i => i.interview_id === c.interview_id);
        if(!interview) return;
        const satz = interview.saetze.find(s => s.satz_id === c.satz_id);
        if(!satz) return;
        const A = data.kategoriensystemA.find(k => k.id === c.inhalt_A)?.name || "";
        const B = c.kontext_B || {};

        const zeitlich = B["Zeitlich"] ? data.kategoriensystemB["Zeitlich"].kategorien.find(k => k.id === B["Zeitlich"])?.name : "";
        const produkt = B["Produktzuordnung"] ? data.kategoriensystemB["Produktzuordnung"].kategorien.find(k => k.id === B["Produktzuordnung"])?.name : "";
        const umfang = B["Umfang"] ? data.kategoriensystemB["Umfang"].kategorien.find(k => k.id === B["Umfang"])?.name : "";
        const kontext = B["Kontextdimension"] ? data.kategoriensystemB["Kontextdimension"].kategorien.find(k => k.id === B["Kontextdimension"])?.name : "";
        const technologie = B["Technologie"] ? data.kategoriensystemB["Technologie"].kategorien.find(k => k.id === B["Technologie"])?.name : "";

        csv += `${c.interview_id};${c.satz_id};"${satz.text.replace(/"/g,'""')}";${A};${zeitlich};${produkt};${umfang};${kontext};${technologie}\n`;
    });

    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// --- Lokaler Zwischenstand ---
function saveProjectToLocalStorage(){
    if(window.projectData){
        localStorage.setItem("projectData", JSON.stringify(window.projectData));
    }
}

function loadProjectFromLocalStorage(){
    const data = localStorage.getItem("projectData");
    if(data){
        window.projectData = JSON.parse(data);
        return true;
    }
    return false;
}

window.loadProjectData = loadProjectData;
window.exportProjectJSON = exportProjectJSON;
window.exportProjectCSV = exportProjectCSV;
window.saveProjectToLocalStorage = saveProjectToLocalStorage;
window.loadProjectFromLocalStorage = loadProjectFromLocalStorage;
