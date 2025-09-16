// 'use strict'
// function preencherCampos(xyz){
//     const cep = document.getElementById('cep').value
//     console.log(xyz.target.value)
// }

// document.getElementById('cep')
// .addEventListener('focusout', preencherCampos)


'use strict'
async function pesquisarCep(cep){
    const url = `https://viacep.com.br/ws/${cep}/json/`
    const response = await fetch (url)
    const data = await response.json(0)
    return data
}
 async function preencherCampos({target}){

    const infoCEp = await pesquisarCep(target.value)
    document.getElementById('endereco').value = infoCEp.logradouro
    document.getElementById('bairro').value = infoCEp.bairro
    document.getElementById('cidade').value = infoCEp.localidade
    document.getElementById('estado').value = infoCEp.estado

    
    
}

document.getElementById('cep')
.addEventListener('focusout', preencherCampos)