'use strict'

const vendas = [500, 1023, 287, 3281, 223, 80, 900]

function exibirVendas (vendas){
    const card = document.createElement('div') 
    const container = document.getElementById('container')

    if (vendas <= 500){
        card.classList.add('ruim')
    } else if (vendas <=1000){
        card.classList.add('mediano')
    } else{
        card.classList.add('bom')
    }

    card.textContent = vendas
    container.append(card)
}

vendas.forEach(exibirVendas)