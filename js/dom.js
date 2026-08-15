export function setResult(html) {
    const el = document.getElementById('res');
    if (el) el.innerHTML = html;
}

export function setResultError(text) {
    setResult(`<span style="color:red">${text}</span>`);
}

export function setAuthMsg(text, type = 'info') {
    const el = document.getElementById('authMsg');
    if (!el) return;
    el.innerText = text;
    el.style.color = type === 'error' ? 'darkred' : 'green';
}

export function setProdMsg(text, type = 'info') {
    const el = document.getElementById('prodMsg');
    if (!el) return;
    el.innerText = text;
    el.style.color = type === 'error' ? 'red' : 'green';
}

export function clearForm(ids = []) {
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
}
