/* EXERCICE 1 : changer couleur */
const btn = document.getElementById("btn");
const div = document.getElementById("first");

if (btn && div) {
  btn.onclick = () => {
    div.style.backgroundColor = "green";
  };
}

/* EXERCICE 2 : afficher / masquer */
const btn2 = document.getElementById("btn2");
const p = document.getElementById("p");

if (btn2 && p) {
  btn2.onclick = () => {
    if (btn2.textContent === "masquer") {
      p.style.display = "none";
      btn2.textContent = "afficher";
    } else {
      p.style.display = "block";
      btn2.textContent = "masquer";
    }
  };
}

/* EXERCICE 3 : validation formulaire */
const form = document.getElementById("myForm");
const message = document.getElementById("message");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const nameValue = document.getElementById("name").value.trim();

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;

    if (!emailPattern.test(email) || nameValue === "") {
      message.textContent = "❌ Email invalide ou nom vide";
      message.style.color = "red";
    } else {
      message.textContent = "✅ Formulaire valide";
      message.style.color = "green";
    }
  });
}
