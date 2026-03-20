const http = require('http')


const server = http.createServer((req, res) => {
 if (req.url === "/") {
    res.end("home")
 }
 else if (req.url === "/alunos") {
    res.end("lista de alunos")
 }
 else{
    res.statuscode = 404
    res.end("rota não encontrada")
 }
})


server.listen(3000, () => {
    console.log("Servidor em http://localhost:3000")
})