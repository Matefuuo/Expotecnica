const firebaseConfig = {
  apiKey: "AIzaSyA3X1y7Yk1b0g8F6vG7Z5Jz5Jz5Jz5Jz5Jz5",
  authDomain: "xptcnc.firebaseapp.com",
  projectId: "xptcnc",
  storageBucket: "xptcnc.firebasestorage.app",
  messagingSenderId: "947224432267",
  appId: "1:947224432267:web:a36114ac5ad5f07b2cce8e",
  measurementId: "G-CVLLKMNXPR"
};

firebase.initializeApp(firebaseConfig)
const database = firebase.database();

function crearUsuario() {
  let nombre = document.getElementById("nombre").value;
  let correo = document.getElementById("correo").value.replace(/\./g, ',');
  let contra = document.getElementById("contra").value;

  const nuevo = database.ref("users/" + correo);

  nuevo.set({
    nombre: nombre,
    correo: correo,
    contra: contra,
  });
}

function index() {
  window.location.href = "index.html";
}

function main() {
  window.location.href = "main.html";
}

function pag2() {
  window.location.href = "pag2.html";
}
function pag3() {
  window.location.href = "pag3.html";
}
function script1(){
  window.location.href="mapa.html"
}
function script2(){
  window.location.href="guia.html"
}

function revisar() {
  let correo1 = document.getElementById("correo").value.replace(/\./g, ',');
  let contra1 = document.getElementById("contra").value;

  database.ref("users/" + correo1).once('value', function(snapshot) {
    if (snapshot.exists()) {
      let user = snapshot.val();
      if (user.contra === contra1) {
        window.location.href = "main.html";
      } else {
        alert("Contrasena incorrecta");
      }
    } else {
      alert("Usuario no encontrado");
    }
  });
}






