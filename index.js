// 1. Variáveis 

let nomeheroina = "Érika";
let xpheroina = 9000;
let nivel = "";

// 2. Laço de repetição for //Estrutura de decisão + operadores (<, >=, <=, &&) 

for (let i = 0; i < 1; i++){

    if (xpheroina < 1000) {
        nivel = "ferro";
    } else if (xpheroina >= 1001 && xpheroina <=2000){
        nivel = "Bronze";
    } else if (xpheroina >= 2001 && xpheroina <= 5000) {
        nivel = "Prata";
    } else if (xpheroina >= 5001 && xpheroina<= 7000) {
        nivel = "Ouro";
    } else if (xpheroina >= 7001 && xpheroina <= 8000) {
        nivel = "Platina";
    } else if (xpheroina >= 8001 && xpheroina <= 9000) {
        nivel = "Ascendente";
    } else if (xpheroina >= 9001 && xpheroina <= 10000) {
        nivel = "Imortal";
    } else {
        nivel = "Radiante";
    }

    }
    console.log(`A heroina de nome ${nomeheroina} está no nível de ${nivel}`);nivel

    
