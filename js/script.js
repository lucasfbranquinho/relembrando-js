//cadastrando o localstroge

const usuarioTeste= localStorage.getItem("usuario")
const usuarioJson = JSON.parse(usuarioJson)
console.log(usuarioJson)


const usuario={
    nome:"teste",
    senha:12345
}
const converJson=JSON.stringify(usuario)
localStorage.setItem("usuario",converJson)