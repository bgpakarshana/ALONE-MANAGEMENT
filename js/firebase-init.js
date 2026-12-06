/* Firebase initialisation (auth, firestore, storage, analytics). Loaded after js/app.js. */
(function initFirebase() {
    const firebaseConfig = {
        apiKey: "AIzaSyCbo5wg55VRf-kgKLh6BYO98vR4cg7IbNk",
        authDomain: "alone-management.firebaseapp.com",
        projectId: "alone-management",
        storageBucket: "alone-management.firebasestorage.app",
        messagingSenderId: "1080104223620",
        appId: "1:1080104223620:web:312c93981c3017f80a53d1",
        measurementId: "G-CGY8VRFCKL"
    };

    try {
        // Initialize Firebase app (guard against double-init)
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }

        const auth = firebase.auth();
        // Expose auth instance for Vue's onAuthStateChanged listener
        window._fbAuth = auth;

        // ── Firestore ──
        const db = firebase.firestore();
        // NOTE: Firestore offline persistence is deliberately NOT enabled.
        // It would keep a plaintext copy of every synced document in
        // IndexedDB, defeating the PIN-derived AES-GCM encryption the app
        // applies to its own local copy. The app already keeps an encrypted
        // offline copy itself and re-syncs when the network returns.
        window._fbDb = db;

        // ── Firebase Storage (receipt images cloud upload) ──
        window._fbStorage = firebase.storage();

        // ── Helper functions called by Vue methods ──
        window._fbSignIn = (email, password) =>
            auth.signInWithEmailAndPassword(email, password);

        window._fbSignUp = (email, password) =>
            auth.createUserWithEmailAndPassword(email, password);

        window._fbSignOut = () => auth.signOut();

        window._fbReauthenticate = (password) => {
            const user = auth.currentUser;
            if (!user || !user.email) return Promise.reject(new Error('No signed-in email user.'));
            const cred = firebase.auth.EmailAuthProvider.credential(user.email, password);
            return user.reauthenticateWithCredential(cred);
        };

        window._fbDeleteAccount = () => {
            const user = auth.currentUser;
            if (!user) return Promise.reject(new Error('No active user.'));
            return user.delete();
        };

        // Optional: enable analytics
        try {
            if (typeof firebase.analytics === 'function') {
                firebase.analytics();
            }
        } catch (_) {}

    } catch (err) {
        console.warn('[Firebase] Init failed:', err);
    }
})();
