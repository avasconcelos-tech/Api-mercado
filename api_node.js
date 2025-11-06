import express from "express"

const app = express ()
app.use (express.json())

const produto=[]

app.listen (3001, ()=> console.log('Servidor está funcionando'))

app.get ('/produtos', (req, res) => {
    res.status(200).json(produto)
})

app.post('/produtos', (req, res) =>{
    produto.push(req.body)
    res.status(201).json(req.body)
})

