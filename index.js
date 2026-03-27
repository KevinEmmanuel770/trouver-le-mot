
//jeu trouver le mot 
const prompt = require('prompt-sync')({sigint: true}); //pour appeler la fonction prompt
const list = ["armoire", "chaise", "chambre", "lit", "dormir"]; //liste de mots
let mot = list[Math.floor(Math.random() * list.length)]; //choisir un mot au hasard dans la liste
let resultat = ""; //variable pour stocker le résultat
    for (let i = 0; i < mot.length; i++) {
        resultat += "_ "; //remplacer chaque lettre par un underscore
    };
    console.log (resultat) //test
    console.log(mot) //test

   
function find(){
let input = prompt("Veuillez entrer une lettre : "); //demander à l'utilisateur de deviner le mot  
    for (let i = 0; i <  mot.length; i++){
        if (input === mot[i]){
            resultat = resultat.split(" "); //séparer le résultat en un tableau
            resultat[i] = input; //remplacer l'underscore par la lettre trouvée
            resultat = resultat.join(" "); //rejoindre le tableau en une chaîne de caractères   
        }
    }
console.log(resultat) //afficher le résultat
}

let vie = 5; //nombre de vie 
while (vie > 0){
    find();
    vie--;
 }
console.log("Vous avez perdu ! Le mot était : " + mot); 