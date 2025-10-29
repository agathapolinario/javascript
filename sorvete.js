const nome = prompt("Olá qual seu nome?")
let sorvete = Number(prompt(`${nome}, qual o valor do sorvete escolhido?`))

if (sorvete <= 100) {
    let desconto = (sorvete * 0.10);
    alert(`${nome} seu desconto foi de: ${desconto} reais`)
}
else if (sorvete <= 200) {
    let desconto = (sorvete * 0.20);
    alert(`${nome} seu desconto foi de: ${desconto} reais`)
}
else if (sorvete <= 300) {
    let desconto = (sorvete * 0.30)
    alert(`${nome} seu desconto foi de: ${desconto} reais`)
}
else {
    alert(`Não terá desconto`)
}