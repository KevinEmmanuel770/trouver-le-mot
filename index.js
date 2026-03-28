
//jeu trouver le mot 
const prompt = require('prompt-sync')({sigint: true}); //pour appeler la fonction prompt
const list = ["armoire", "chaise", "chambre", "lit", "dormir"]; //liste de mots
let mot = list[Math.floor(Math.random() * list.length)]; //choisir un mot au hasard dans la liste
let vie = 5; //nombre de vie 
let resultat = ""; //variable pour stocker le résultat

    for (let i = 0; i < mot.length; i++) {
        resultat += "_ "; //remplacer chaque lettre par un underscore
    };

    console.log (resultat) //test
    console.log(mot) //test

   
function find(){
    let input = prompt("Veuillez entrer une lettre : "); //demander à l'utilisateur de deviner le mot  

    while (vie > 0){
        for (let i = 0; i <  mot.length; i++){
        if (input === mot[i]){
            resultat = resultat.split(" "); //séparer le résultat en un tableau
            resultat[i] = input; //remplacer l'underscore par la lettre trouvée
            resultat = resultat.join(" "); //rejoindre le tableau en une chaîne de caractères   
        }
    }
    console.log(resultat) //afficher le résultat

        if (resultat.split(" ").join("").includes(input) === true){ //vérifier si le mot est trouvé 
            console.log("Bien joué ! La lettre " + input + " est dans le mot.");
            input = prompt("Veuillez entrer une lettre : ");
        }else{
            vie-- //si la lettre n'est pas trouvée, on enlève une vie
            console.log("Il n'y a pas de : " + input + " dans le mot. Il vous reste " + vie + " vies.");
            input = prompt("Veuillez entrer une lettre : ");
            
        }

        if (resultat.split(" ").join("") === mot){ //vérifier si le mot est trouvé
            console.log("Félicitations ! Vous avez trouvé le mot : " + mot);
            break;
        }
    
 }
console.log("Vous avez perdu ! Le mot était : " + mot); 
}

find();


