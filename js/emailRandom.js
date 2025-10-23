console.log("Radonm Emails");

const emailList = document.getElementById("emailList");
const apiURL = "https://flynn.boolean.careers/exercises/api/random/mail";

// scrivo funzione per ottenerer una singola email
function getRandomEmail() {
  return fetch(apiURL)
    .then((Response) => Response.json())
    .then((data) => data.Response);
}
