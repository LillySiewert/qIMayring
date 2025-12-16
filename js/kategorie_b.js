const katBTableBody = document.querySelector('#katBTable tbody');
let projectData = { kategoriensystemB: [] };

// Laden aus LocalStorage
function loadProject() {
    const saved = localStorage.getItem('qualitativeProject');
    if (saved) projectData = JSON.parse(saved);
}
loadProject();
updateTable();

function updateTable() {
    katBTableBody.innerHTML = '';
    projectData.kategoriensystemB.forEach(k => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${k.name}</td>
            <td>${k.unterkategorien.join(', ')}</td>
        `;
        katBTableBody.appendChild(tr);
    });
}
