const DB_URL = 'https://stock-flow-2e23e-default-rtdb.firebaseio.com/menu.json';
export let menuData = {};

export async function cargarMenu(selectId = 'a') {
    const select = document.getElementById(selectId);
    if (!select) return;
    select.innerHTML = '<option value="">--Cargando menú--</option>';
    try {
        const res = await fetch(DB_URL);
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        menuData = {};
        select.innerHTML = '<option value="">--Selecciona plato--</option>';
        if (Array.isArray(data)) {
            data.forEach(function(item, idx){
                const id = item.id || idx;
                const name = item.name || ('Plato ' + id);
                const price = item.price || item.precio || 0;
                menuData[id] = price;
                const opt = document.createElement('option');
                opt.value = id;
                opt.text = name + ' ($' + price + ')';
                select.appendChild(opt);
            });
        } else if (typeof data === 'object' && data !== null) {
            Object.keys(data).forEach(function(key){
                const item = data[key] || {};
                const name = item.name || key;
                const price = item.price || item.precio || 0;
                menuData[key] = price;
                const opt = document.createElement('option');
                opt.value = key;
                opt.text = name + ' ($' + price + ')';
                select.appendChild(opt);
            });
        }
    } catch (err) {
        console.error('Error cargando menu:', err);
        const selectEl = document.getElementById(selectId);
        if (selectEl) selectEl.innerHTML = '<option value="">--Error cargando menú--</option>';
    }
}

export function getPrice(id) {
    return menuData[id];
}
