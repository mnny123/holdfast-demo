// ===========================================================================
// FIREBASE SETUP (needed for shared editing across devices)
//
// 1. Go to https://console.firebase.google.com and create a project
// 2. Project settings > Your apps > Add a Web app, then paste its config
//    object over the placeholder below
// 3. Build > Authentication > Sign-in method > enable Email/Password
// 4. Build > Firestore Database > Create database (production mode)
// 5. Firestore > Rules > paste the contents of firestore.rules from the
//    project root and replace the owner email there with yours
// 6. Authentication > Users > Add user to create YOUR login, then set
//    OWNER_EMAIL below to the same email
// 7. Redeploy with ./deploy.sh
//
// Until this is filled in, the dev tools run in LOCAL PREVIEW mode: edits
// save to this browser only and no login exists. The web config values are
// safe to commit publicly. Access control lives in firestore.rules.
// ===========================================================================
export const firebaseConfig = {
  apiKey: 'AIzaSyBPeLgthLIy-U04UJp-6Ype34IsAKejeaU',
  authDomain: 'hold-fast-business.firebaseapp.com',
  projectId: 'hold-fast-business',
  storageBucket: 'hold-fast-business.firebasestorage.app',
  messagingSenderId: '180182627582',
  appId: '1:180182627582:web:90be80745b8e3ce4f821af',
}

// The owner login. Only this account can manage which logins have editing
// power. Must match the email hardcoded in firestore.rules.
export const OWNER_EMAIL = 'mannyalt99@gmail.com'

// True once a real config has been pasted in
export const firebaseEnabled = !firebaseConfig.apiKey.startsWith('PASTE')
