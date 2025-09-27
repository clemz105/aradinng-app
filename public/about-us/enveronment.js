import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyC5sOLrsueGhjCNippkcyP4v1g2DWvrwn0",
    authDomain: "development-in-nigeria-35fdc.firebaseapp.com",
    projectId: "development-in-nigeria-35fdc",
    storageBucket: "development-in-nigeria-35fdc.appspot.com",
    messagingSenderId: "160435199354",
    appId: "1:160435199354:web:e103d6621bb2bb17e74ac3",
    measurementId: "G-XNLB299XQS"
  };


var fullname = document.getElementById("fullname"); // Corrected variable name
var email = document.getElementById("email");
var subject = document.getElementById("subject");
var message = document.getElementById("message");

window.ennvironment= function(e){
    e.preventDefault();
  

    var obj = {
        fullname: fullname.value,
        email: email.value,
        message: message.value,
        subject: subject.value,
    };

    const app = initializeApp(firebaseConfig);
    const Auth = getAuth();
    const database = getDatabase(app);

    createUserWithEmailAndPassword(Auth, obj.email, obj.password)
        .then(function (userCredential) {
            // Signed up successfully
            var user = userCredential.user;

            var userData = {
                fullname: obj.fullname,
                message: obj.message,
                email: user.email,
                subject: obj.subject,
         
             
            };

            var usersRef = ref(database, 'users/' + user.uid);

            // Set the data in the database
            set(usersRef, userData)
                .then(() => {
                    console.log("User data stored in the database:", userData); 
                    window.alert("submited successfull");
                   window.open("contact-us.html")
                })
                .catch((error) => {
                    console.error("Error storing user data:", error);
                });
        })
        .catch(function (err) {
            alert("Registration failed");
            console.error("Registration error: " + err.message);
        });

    console.log(obj);
};
