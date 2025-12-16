const katATableBody = document.querySelector('#katATable tbody');

let projectData = JSON.parse(localStorage.getItem('qualitativeProject')) || { kategoriensystemA: [] };
let editingKatA = null;

// Tabelle rendern
function renderTable() {
    katATableBody.innerHTML = '';
    projectData.kategoriensystemA.forEach((kat, idx) => {
        const tr = document.createElement('tr');

        const tdName = document.createElement('td');
        tdName.textContent = kat.name;
        tr.appendChild(tdName);

        const tdDesc = document.createElement('td');
        tdDesc.textContent = kat.beschreibung;
        tr.appendChild(tdDesc);

        const tdAbgr = document.createElement('td');
        tdAbgr.textContent = kat.abgrenzung;
        tr.appendChild(tdAbgr);

        const tdColor = document.createElement('td');
        const colorDiv = document.createElement('div');
        colorDiv.style.width = '30px';
        colorDiv.style.height = '20px';
        colorDiv.style.backgroundColor = kat.color || '#ffff00';
        tdColor.appendChild(colorDiv);
        tr.appendChild(tdColor);
        katATableBody.appendChild(tr);
    });
}

function saveProject() {
    localStorage.setItem('qualitativeProject', JSON.stringify(projectData));
}

// Initial render
renderTable();
