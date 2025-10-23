console.log("Radonm Emails");

const emailList = document.getElementById("emailList");
const apiURL = "https://flynn.boolean.careers/exercises/api/random/mail";

// scrivo funzione per ottenerer una singola email
function getRandomEmail() {
  return fetch(apiURL)
    .then((response) => response.json())
    .then((data) => data.response);
}

//  ciclo for per generare 10 random email
for (let i = 0; i < 10; i++) {
  getRandomEmail().then((email) => {
    const li = document.createElement("li");
    li.textContent = email;
    emailList.appendChild(li);
  });
}
