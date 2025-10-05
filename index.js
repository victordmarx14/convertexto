document.getElementById("btnMinuscula").onclick = function() {
    document.getElementById("texto").value = document.getElementById("texto").value.toLowerCase()
}

document.getElementById("btnMaiuscula").onclick = function() {
    document.getElementById("texto").value = document.getElementById("texto").value.toUpperCase()
}

document.getElementById("btnAlternado").onclick = function() {
    var textoOriginalArray = document.getElementById("texto").value
    var textoModificadoArray = []
    
    for(var i = 0; i < textoOriginalArray.length; i++){
        if (i % 2 == 0){
            var letra = textoOriginalArray[i].toLowerCase()
        }
        
        else{
            var letra = textoOriginalArray[i].toUpperCase()
        }
        
        textoModificadoArray.push(letra)
    }
    
    document.getElementById("texto").value = textoModificadoArray.join("")
}

document.getElementById("btnInverter").onclick = function() {
    var textoOriginalArray = document.getElementById("texto").value
    var textoModificadoArray = []
    
    for(var i = 0; i < textoOriginalArray.length; i++){
        var letraVerif = textoOriginalArray[i].toUpperCase()
        
        if (textoOriginalArray[i] === letraVerif){
            var letra = textoOriginalArray[i].toLowerCase()
        }
        
        else{
            var letra = textoOriginalArray[i].toUpperCase()
        }
        
        textoModificadoArray.push(letra)
    }
    
    document.getElementById("texto").value = textoModificadoArray.join("")
}

document.getElementById("btnCapitalizar").onclick = function() {
    const textoOriginalArray = document.getElementById("texto").value.toLowerCase().split(' ')
    const textoModificadoArray = []
    
    for (let i = 0; i < textoOriginalArray.length; i++){
        const palavraCap = textoOriginalArray[i].charAt(0).toUpperCase() + textoOriginalArray[i].slice(1)
        textoModificadoArray.push(palavraCap)
    }
    
    document.getElementById("texto").value = textoModificadoArray.join(" ")
}

document.getElementById("btnContrario").onclick = function(){
    document.getElementById("texto").value = document.getElementById("texto").value.split('').reverse().join('')
}  