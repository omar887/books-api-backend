const express = require('express')
const app =express()
const books = [{name:"lord of the mystires",id :"12",author:"lol"},{name :"orv",id :"11",author:"lol1"}]
const id1 = 13
app.listen(5000,()=>{
    console.log("weclome")
})

app.get('/books',(req,res)=>{
    res.json(books)
})

app.get('/books/:id',(req,res)=>{
    const id = req.params.id;
    const book =books.find(books=>books.id==id)
    if(book==null){
        res.status(404)
    }
    else
    res.json(book)
})


app.post('/books',(req,res)=>{
    if(req.body.author==null || req.body.name == null){
        res.status(400)
    }
    const book={
        author:req.body.author,
        name:req.body.name,
        id: id1 ++
    }
    books.push(book)
    res.status(201)
})
app.delete('/books:id',(req,res)=>{
    const id = req.params.id;
    const book = books.findIndex(books=>books.id==id)
    if(book == null){
        res.status(404)
    }
    else{
    const deleted = books.splice(book,1)
    res.json(deleted)

}})
