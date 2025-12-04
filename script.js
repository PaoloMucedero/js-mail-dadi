/*
Crea una lista di email di invitati ad una festa.
Chiedi all’utente la sua email,
controlla che sia nella lista di chi può accedere,
stampa un messaggio appropriato sull’esito del controllo, utilizzando un ciclo for.
Non è consentito usare nessun metodo proprio degli array (come includes, per esempio).
Si può fare? Certo che si basta ragionare un po’.
Nota: 
Non è necessario provvedere alla validazione delle email */


// CREA LISTA DI EMAIL INVITATI
const invitationList = ["pippo", "pluto", "paperino", "topolino", "minnie", "paperina"]

// CHIEDI ALL'UTENTE LA SUA MAIL e CONTROLLA CHE SIA NELLA LISTA 
const userMail = "topolino"
let invitato = false;
for (let i=0; i<invitationList.length; i++){
    //console.log(invitationList[i])
    if(userMail === invitationList[i]){
        invitato = true
        
    }
}

// RITORNA UN MESSAGGIO DI RISPOSTA PER L'UTENTE
//console.log (invitato)
if (invitato){
    console.log("sei dentro")
} else {
    console.log("fuori")
}
