//Elementos
const input = document.getElementById('password')
const inputRange = document.getElementById('password-length')
const botaoCopiar = document.querySelector('button')
const botaoReload = document.getElementById('reload')
const label = document.querySelector('span')
const checkMaiusculas = document.getElementById('maiusculas')
const checkNumeros = document.getElementById('numeros')
const checkSimbolos = document.getElementById('simbolos')

//Comprimento inicial da senha
let senhaLength = 16
label.innerText = senhaLength

//Função de gerar a senha
const gerarSenha = () => {
    
    let caracs = 'abcdefghjkmnpqrstuvwxyz'

    const maiusculas = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
    const numeros = '123456789'
    const simbolos = '?!@&*()[]'

    if (checkMaiusculas.checked) {
        caracs += maiusculas
    } if (checkNumeros.checked) {
        caracs += numeros
    } if(checkSimbolos.checked) {
        caracs += simbolos
    }

    let senha = ''
    for (let i = 0; i < senhaLength; i++) {
        const numAleatorio = Math.floor(Math.random() * caracs.length)

        senha += caracs.substring(numAleatorio, numAleatorio + 1)
    }

    input.value = senha
}


//Função de copiar o texto
botaoCopiar.addEventListener('click', () => {
    navigator.clipboard.writeText(input.value)

    alert('Senha copiada!')
})

//Função de renovar a senha
botaoReload.addEventListener('click', () => {
    gerarSenha()
})

//Função de arrastar o input
inputRange.addEventListener('input', () => {
    senhaLength = Number(inputRange.value)
    label.innerText = senhaLength

    gerarSenha()
})

//Eventos de input check
checkMaiusculas.addEventListener('change', gerarSenha)
checkNumeros.addEventListener('change', gerarSenha)
checkSimbolos.addEventListener('change', gerarSenha)

gerarSenha()