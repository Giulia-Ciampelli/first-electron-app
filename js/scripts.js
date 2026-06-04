console.log("API:", window.api);

const addBtn = document.querySelector('.blue-button');
const deleteBtn = document.querySelector('.grey-button');
const input = document.querySelector('#itemInput');
const list = document.querySelector('#list');
const listTitle = document.querySelector('.listTitle');
let items = [];

// inizializza ui quando il preloader è pronto
items = window.api.loadItems();
renderList();

// aggiunta elemento
function addItem() {
    const value = input.value.trim();
    
    if (!value) return;

    items.push({ text: value, done: false });
    saveItems();
    renderList();
    input.value = "";
    input.focus(); // serve?
}

// render lista
function renderList() {
    list.innerHTML = "";

    // contatore
    if (listTitle) {
        listTitle.textContent = `Totale ingredienti: ${items.length}`;
    }

    items.forEach((item, index) => {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = item.done;
        
        // toggle stato
        checkbox.addEventListener("change", () => {
            items[index].done = checkbox.checked;
            saveItems();
            renderList();
        });
        
        const text = document.createTextNode(" " + item.text);
        li.appendChild(checkbox);
        li.appendChild(text);
        list.appendChild(li);
    });
    
}

// salva su json
function saveItems() {
    window.api.saveItems(items);
}

// aggiunta bottone
addBtn.addEventListener("click", addItem);

// aggiunta invio
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addItem();
});
    
// cancella elemento
deleteBtn.addEventListener("click", () => {
    items = [];
    saveItems();
    renderList();
});