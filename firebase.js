import { initializeApp }

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {

getAuth,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut,
onAuthStateChanged,
updateProfile

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// FIREBASE CONFIG

const firebaseConfig = {

apiKey: "AIzaSyAlAr6PmHCoUC1lp9Ci3FDnVn6gG0e3AVQ",

authDomain: "medical-platform-9788b.firebaseapp.com",

projectId: "medical-platform-9788b",

storageBucket: "medical-platform-9788b.appspot.com",

messagingSenderId: "951837619312",

appId: "1:951837619312:web:1ec722f418c6a3e6cfb0b5"

};

// INITIALIZE FIREBASE

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

// LOGIN FUNCTION

window.login = function () {

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

signInWithEmailAndPassword(auth, email, password)

.then(() => {

window.location.href = "index.html";

})

.catch((error) => {

alert(error.message);

});

};

// REGISTER FUNCTION

window.register = function () {

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

createUserWithEmailAndPassword(auth, email, password)

.then((userCredential) => {

return updateProfile(userCredential.user, {

displayName: email.split("@")[0]

});

})

.then(() => {

window.location.href = "index.html";

})

.catch((error) => {

alert(error.message);

});

};

// LOGOUT FUNCTION

window.logout = function () {

signOut(auth)

.then(() => {

window.location.href = "login.html";

});

};

// AUTH CHECK

onAuthStateChanged(auth, (user) => {

const loginBtn =
document.getElementById("loginBtn");

const registerBtn =
document.getElementById("registerBtn");

const logoutBtn =
document.getElementById("logoutBtn");

// IF USER LOGGED IN

if(user){

if(loginBtn)
loginBtn.style.display = "none";

if(registerBtn)
registerBtn.style.display = "none";

if(logoutBtn)
logoutBtn.style.display = "block";

}

// IF USER NOT LOGGED IN

else{

if(loginBtn)
loginBtn.style.display = "block";

if(registerBtn)
registerBtn.style.display = "block";

if(logoutBtn)
logoutBtn.style.display = "none";

// PROTECT PAGES

const protectedPages = [

"index.html",
"course4.html",
"course56.html",
"courses1-3.html"

];

const currentPage =
window.location.pathname.split("/").pop();

if(protectedPages.includes(currentPage)){

window.location.href = "login.html";

}

}

});

// EXPORT AUTH

export { auth };