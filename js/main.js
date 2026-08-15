import { cargarMenu, getPrice } from './menu.js';
import { tomarTodo } from './pedidos.js';
import { loginCreds, logout, crearProducto, isLogged } from './auth.js';
import { setResult, setResultError, setAuthMsg, setProdMsg, clearForm } from './dom.js';

function setupMenu() {
    const select = document.getElementById('a');
    if (select) {
        cargarMenu('a');
    }
}

function setupListeners() {
    document.addEventListener('change', function(e){
        if (e.target && e.target.id === 'a') {
            const val = e.target.value;
            const price = getPrice(val);
            if (price !== undefined) {
                const pEl = document.getElementById('p');
                if (pEl) pEl.value = price;
            }
        }
    });

    const btn = document.getElementById('btn');
    if (btn) btn.addEventListener('click', function(){ tomarTodo('a','b','p','res'); });

    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) loginBtn.addEventListener('click', function(){
        const u = document.getElementById('user').value;
        const p = document.getElementById('pass').value;
        const ok = await loginCreds(u,p);
        if (ok) {
            setAuthMsg('Autenticado', 'info');
            loginBtn.style.display = 'none';
            const logoutBtn = document.getElementById('logoutBtn');
            if (logoutBtn) logoutBtn.style.display = 'inline-block';
            const productForm = document.getElementById('productForm');
            if (productForm) productForm.style.display = 'block';
        } else {
            setAuthMsg('Credenciales inválidas', 'error');
        }
    });

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', function(){
        logout();
        setAuthMsg('', 'info');
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) loginBtn.style.display = 'inline-block';
        logoutBtn.style.display = 'none';
        const productForm = document.getElementById('productForm');
        if (productForm) productForm.style.display = 'none';
    });

    const createBtn = document.getElementById('createProdBtn');
    if (createBtn) createBtn.addEventListener('click', async function(){
        if (!isLogged) {
            setProdMsg('No autorizado', 'error');
            return;
        }
        const name = (document.getElementById('newName').value || '').trim();
        const price = Number(document.getElementById('newPrice').value) || 0;
        if (name === '' || price <= 0) {
            setProdMsg('Datos inválidos', 'error');
            return;
        }
        try {
            await crearProducto(name, price);
            setProdMsg('Producto creado', 'info');
            cargarMenu('a');
            clearForm(['newName','newPrice']);
        } catch (err) {
            console.error('Crear producto error:', err);
            setProdMsg('Error creando producto', 'error');
        }
    });
}

window.addEventListener('load', function(){
    setupMenu();
    setupListeners();
});
