
import dados from './produtos.json' assert { type: "json" }


function criarImagem(imagem) {
    const galeria = document.getElementById('galeria')
    const img = document.createElement('img')
    img.src = imagem.url

    const container = document.createElement('div')
    container.className = 'box'

    const legenda = document.createElement('div')
    legenda.className = 'h1'
    legenda.textContent = imagem.texto || `Imagem ${imagem.nome}`
    
    const paragrafo = document.createElement('p')
    paragrafo.className = 'p'
  
    if (imagem.descricao) {
        paragrafo.textContent = imagem.descricao
    }
 
    container.appendChild(img)
    container.appendChild(legenda)
    container.appendChild(paragrafo)
    galeria.appendChild(container) 
}
function carregarImagens (){
    
    dados.forEach(criarImagem)
        
}

carregarImagens() 