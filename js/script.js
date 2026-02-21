console.log("ciao")

/*  Dobbiamo creare una struttura di dati contenente TUTTI i membri dello staff.
    Ciascun membro dello staff è rapresentato da: 
    - name (nome cognome)
    - role (ruolo)
    - image (il nome del jpeg nella cartella img)

    L'obettivo dell'esercizio è quello di 
    costruire DINAMICAMENTE TUTTE LE CARD 
    che rappresentano il team.

    1) creaiamo un array di oggetti 
    2) faccio un for che va da i=0 a i<array.length 
    3) dentro il for creiamo gli elementi html dentro i quali inseriamo le proprietà degli oggetti
        3.1) creiamo il div container della card
        3.2) creiamo il container dell'immagine figlio del container della card
        3.3) creiamo l'immagine, gli mettiamo il source e appendiamo al container dell'immagine
        3.4) creiamo il container del testo che va appeso al container della card
        3.5) creiamo h3 e p che vanno appesi al container del testo
    4) appendiamo la lista delle card al .team-container
*/

//1) creaiamo un array di oggetti 
const teamMembers = [
    {
        nome: 'Wayne Barnett',
        role: "Founder & CEO",
        image: "img/wayne-barnett-founder-ceo.jpg"
    },
    {
        nome: 'Angela Caroll',
        role: "Chief Editor",
        image: "img/angela-caroll-chief-editor.jpg"
    },
    {
        nome: "Walter Gordon",
        role: "Office Manager",
        image: "img/walter-gordon-office-manager.jpg"
    },
    {
        nome: "Angela Lopez",
        role: "Social Media Manger",
        image: "img/angela-lopez-social-media-manager.jpg"
    },
    {
        nome: "Scott Estrada",
        role: "Developer",
        image: "img/scott-estrada-developer.jpg"
    },
    {
        nome: "Barbara Ramos",
        role: "Graphic Designer",
        image: "img/barbara-ramos-graphic-designer.jpg"
    }
]

//4) appendiamo la lista delle card al .team-container
const teamContainer = document.querySelector(".team-container")

//2) faccio un for che va da i=0 a i<array.length
for (let i = 0; i < teamMembers.length; i++) {
    /*
        3) dentro il for creiamo gli elementi html dentro i quali inseriamo le proprietà degli oggetti
           3.1) creiamo il div container della card
           3.2) creiamo il container dell'immagine figlio del container della card
           3.3) creiamo l'immagine, gli mettiamo il source e appendiamo al container dell'immagine
           3.4) creiamo il container del testo che va appeso al container della card
           3.5) creiamo h3 e p che vanno appesi al container del testo
      */
    const { nome, role, image } = teamMembers[i]
    buildCard(nome, role, image)
}

//==============================================================================================================
//==============================================================================================================
//==============================================================================================================
//                                          BONUS
//==============================================================================================================
//==============================================================================================================
//==============================================================================================================
/* L'obiettivo è quello di inserire una nuova card quando viene fatto il submit del form prendendo i dati degli input

    1) Agganciamo gli input e il form a delle variabili
    2) Aggiungiamo al form un addEventListener + preventDefault()
    3) creiamo una funzione per fargli creare una nuova card
        3.1) creiamo il div container della card
        3.2) creiamo il container dell'immagine figlio del container della card
        3.3) creiamo l'immagine, gli mettiamo il source e appendiamo al container dell'immagine
        3.4) creiamo il container del testo che va appeso al container della card
        3.5) creiamo h3 e p che vanno appesi al container del testo
    4) appendere tutto a .team-container
*/

//1)
let formName = document.getElementById("nome")
let formRole = document.getElementById("role")
let formImage = document.getElementById("image")

let memberForm = document.getElementById("member-form")

//2) 
memberForm.addEventListener("submit",
    (e) => {
        e.preventDefault();
        buildCard(formName.value, formRole.value, formImage.value)
    }
);


function buildCard(nome, role, image) {
    const cardContainer = document.createElement("div");
    cardContainer.classList.add("team-card")

    // Aggiungere un pulsante che elimina l'elemento dalla lista
    /*
        1) aggiungere agli elementi già creati un ID univoco
            1.1) l'id univoco si ottiene utilizzando la funzione random
            1.2) l'id univoco sarà l'id del cardContainer
        2) aggiungere un pulsante con immagine un trashcan 
        3) aggiungere un eventListener al pulsante (con immagine trashcan)
            3.1) l'evento è il click
            3.2) l'effetto è la cancellazione dal teamContainer
    */

    //1)
    let id = "card-num" + Math.floor(Math.random() * 10) + nome + role
    id = id.replaceAll(" ", "-")

    cardContainer.setAttribute("id", id)

    const imageContainer = document.createElement("div");
    imageContainer.classList.add("card-image")

    const memberImage = document.createElement("img");
    memberImage.src = image;

    imageContainer.appendChild(memberImage)
    cardContainer.appendChild(imageContainer)

    const textContainer = document.createElement("div");
    textContainer.classList.add("card-text");

    const memberName = document.createElement("h3");
    memberName.innerText = nome

    const memberRole = document.createElement("p");
    memberRole.innerText = role

    textContainer.appendChild(memberName);
    textContainer.appendChild(memberRole);

    const removeButton = document.createElement("button");
    removeButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
  <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
</svg>`

    textContainer.appendChild(removeButton)

    cardContainer.appendChild(textContainer);
    
    removeButton.addEventListener("click",
        function () {

            //const elem = document.getElementById(id)
            teamContainer.removeChild(cardContainer)
        }
    )

    teamContainer.appendChild(cardContainer);


}
