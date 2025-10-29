const nome= prompt("Olá, qual seu nome?");
let ldp = Number(prompt(`${nome}, qual sua nota de lógica de programação?`));
let rdc = Number(prompt(`${nome}, qual sua nota de rede de computadores?`));
let cec = Number(prompt(`Qual sua nota de Carreiras e Competencias?`));
let resultado = (ldp + rdc + cec) / 3
let media = 7 ;
if( resultado >= media){
    alert("Parabens, arrasou")
}
else{
    alert("Estude sua média é de 7")
}
