import { firebaseInitialized, signInWithFirebase, signOutFirebase, getIdToken } from './firebase.js';
const DB_URL = 'https://stock-flow-2e23e-default-rtdb.firebaseio.com/menu.json';
export let isLogged = false;

// Attempts to authenticate using Firebase Auth if initialized.
// Returns true on success, false on failure.
export async function loginCreds(user, pass) {
    if (firebaseInitialized()) {
        try {
            await signInWithFirebase(user, pass);
            isLogged = true;
            return true;
        } catch (err) {
            console.warn('Firebase login failed', err);
            return false;
        }
    }
    // No local credentials are stored in the client for security reasons.
    console.warn('No auth provider configured; configure Firebase Auth to enable login.');
    return false;
}

export function logout() {
    if (firebaseInitialized()) {
        signOutFirebase().catch(() => {});
    }
    isLogged = false;
}

// Create product: if Firebase Auth is enabled and the DB rules require auth,
// this will attempt to attach an ID token as auth query param. Otherwise it falls back
// to an unauthenticated POST (may be blocked if rules are strict).
export async function crearProducto(name, price) {
    const body = { name: name, price: price };
    let url = DB_URL;
    try {
        if (firebaseInitialized()) {
            const token = await getIdToken();
            if (token) url += '?auth=' + encodeURIComponent(token);
        }
    } catch (err) {
        // proceed without token
    }
    const res = await fetch(url, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) });
    if (!res.ok) throw new Error('Error al crear');
    return res.json();
}
