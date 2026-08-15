export function calcularTotal(cantidad, precioUnitario) {
    const sub = cantidad * precioUnitario;
    const tax = sub * 0.19; // IVA 19%
    const total = sub + tax;
    return { sub, tax, total };
}

// Business logic: validate inputs and compute totals. Pure function.
export function computeOrder(itemId, cantidad, precio) {
    const id = (itemId || '').trim();
    const qty = Number.isFinite(Number(cantidad)) ? Number(cantidad) : NaN;
    const pr = Number.isFinite(Number(precio)) ? Number(precio) : NaN;

    if (id === '') return { ok: false, error: 'Seleccione un plato.' };
    if (!Number.isFinite(qty) || qty <= 0 || !Number.isInteger(qty)) return { ok: false, error: 'Cantidad inválida. Debe ser un entero mayor que 0.' };
    if (!Number.isFinite(pr) || pr <= 0) return { ok: false, error: 'Precio inválido. Debe ser mayor que 0.' };

    const { sub, tax, total } = calcularTotal(qty, pr);
    return { ok: true, data: { id, sub, tax, total } };
}

// Thin DOM wrapper: reads values from DOM, uses computeOrder, updates DOM.
export function tomarTodo(selectId = 'a', qtyId = 'b', priceId = 'p', resId = 'res') {
    const aEl = document.getElementById(selectId);
    const bEl = document.getElementById(qtyId);
    const pEl = document.getElementById(priceId);
    const resEl = document.getElementById(resId);
    if (!aEl || !bEl || !pEl || !resEl) return false;

    const result = computeOrder(aEl.value, bEl.value, pEl.value);
    if (!result.ok) {
        resEl.innerHTML = `<span style="color:red">${result.error}</span>`;
        return false;
    }
    const { id, sub, tax, total } = result.data;
    resEl.innerHTML = `Pedido: ${id} | Subtotal: $${sub.toFixed(2)} | IVA: $${tax.toFixed(2)} | Total: $${total.toFixed(2)}`;
    aEl.value = '';
    bEl.value = '';
    pEl.value = '';
    return true;
}
