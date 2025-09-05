//## Objetivo

//Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, 
// depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:

//Se XP for menor do que 1.000 = Ferro
//Se XP for entre 1.001 e 2.000 = Bronze
//Se XP for entre 2.001 e 5.000 = Prata
//Se XP for entre 5.001 e 7.000 = Ouro
//Se XP for entre 7.001 e 8.000 = Platina
//Se XP for entre 8.001 e 9.000 = Ascendente
//Se XP for entre 9.001 e 10.000= Imortal
//Se XP for maior ou igual a 10.001 = Radiante

//## Saída

//Ao final deve se exibir uma mensagem:
//"O Herói de nome **{nome}** está no nível de **{nivel}**"

let heroName = "Darth Label 72"
let xperience = 8000
    if (xperience <= 1000){
        level="Ferro";
    }   
    else if (xperience <= 2000){
        level="Bronze";    
    }   
    else if (xperience <= 5000){
        level="Prata";    
    }
    else if (xperience <= 7000){
        level="Ouro";    
    }
    else if (xperience <= 8000){
        level="Platina";    
    }
    else if (xperience <= 9000){
        level="Ascendente";    
    }
    else if (xperience <= 10000){
        level="Imortal";    
    }
    else if (xperience >= 10001){
        level="Radiante"    
    }

    console.log("O Herói de nome " + heroName + " está no nível de " + level)