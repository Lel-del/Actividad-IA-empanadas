// Firebase scaffold (optional). Fill `firebaseConfig` and enable Auth in your Firebase project.
// This module provides minimal wrappers so `auth.js` can use Firebase if configured.

let _app = null;
let _auth = null;

export function initFirebase(firebaseConfig) {
    // Example usage in HTML before loading modules:
    // <script type="module">
    //   import { initFirebase } from './js/firebase.js';
    //   initFirebase({ apiKey: '...', authDomain: '...', projectId: '...', databaseURL: 'https://<your>.firebaseio.com' });
    // </script>
    if (!firebaseConfig) return false;
    try {
        // Dynamic import of Firebase (modular SDK)
        // Note: The page must allow network access to https://www.gstatic.com/firebasejs/
        return import('https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js')
            .then((fbApp) => {
                return import('https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js')
                    .then((fbAuth) => {
                        _app = fbApp.initializeApp(firebaseConfig);
                        _auth = fbAuth.getAuth(_app);
                        return true;
                    });
            })
            .catch((err) => { console.error('Firebase load error', err); return false; });
    } catch (err) {
        console.error('initFirebase error', err);
        return false;
    }
}

export function firebaseInitialized() {
    return _auth !== null;
}

export async function signInWithFirebase(email, password) {
    if (!_auth) throw new Error('Firebase not initialized');
    const fbAuth = await import('https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js');
    const userCred = await fbAuth.signInWithEmailAndPassword(_auth, email, password);
    return userCred;
}

export async function signOutFirebase() {
    if (!_auth) return;
    return _auth.signOut();
}

export async function getIdToken() {
    if (!_auth || !_auth.currentUser) return null;
    return _auth.currentUser.getIdToken ? _auth.currentUser.getIdToken() : null;
}
