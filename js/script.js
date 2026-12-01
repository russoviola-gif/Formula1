const piloti = [
  "Fernando Alonso",
  "Lando Norris",
  "Lewis Hamilton",
  "Isack Hadjar",
  "Max Verstappen",
  "Carlos Sainz",
  "Kimi Antonelli",
  "Oscar Piastri",
  "Charles Leclerc",
  "Nico Hulkenberg",
  "George Russell"
];

const tempi = [
  80.220,
  78.774,
  78.710,
  79.103,
  78.452,
  79.650,
  78.215,
  79.002,
  78.891,
  79.002,
  78.603
];
let pilota=document.getElementById("pVeloce");
let numero=document.getElementById("nPiloti");
let tempo=document.getElementById("tMedio");
let bottone=document.getElementById("btn");
bottone.addEventListener("click", function(){
  let np= numeroPiloti();
  numero.innerHTML= np+" piloti in gara";
  let tm= tempMedio();
  tempo.innerHTML= "TEMPO MEDIO " + (tm/piloti.length).toFixed(3)+ " s";
  let pv=pilotaVeloce();
  pilota.innerHTML="il pilota piu veloce è "+ piloti[pv] + "("+ tempi[pv] +")";
})



function numeroPiloti(){
  return piloti.length;
}


function tempMedio(){
  let somma=0;
  for(let i=0;i<tempi.length;i++){
    somma+=tempi[i];
  }
  return somma;
}

function pilotaVeloce(){
  let min=tempi[0];
  let indice=0;
  for(let i=1;i<tempi.length;i++){
    if(tempi[i]<=min){
      min=tempi[i];
      indice=i;
    }
  }
  return indice;
}

