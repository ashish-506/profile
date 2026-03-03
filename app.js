require('dotenv').config()
const express = require('express');
const app = express();
const path = require('path');
const user = require('./models/user');


app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,'public')));
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get('/',(req,res)=>{
    res.render("index")
})

app.get('/read',async (req,res)=>{
    const allusers = await user.find();
    res.render('read',{users:allusers});
});

app.get('/edit/:userid',async (req,res)=>{
    const users = await user.findOne({_id:req.params.userid});
    res.render('edit',{users});
})
app.post('/update/:userid',async (req,res)=>{
    const {image,name,email} = req.body;
    const users = await user.findOneAndUpdate({_id:req.params.userid},{image,name,email});
    res.redirect('/read');
})
app.get('/delete/:id',async (req,res)=>{
    let users = await user.findOneAndDelete({_id:req.params.id});
    res.redirect('/read');
})
app.post('/create', async (req,res)=>{
    const {name,email,image} = req.body;
    const newUser = await user.create({name,email,image});
    res.redirect('/read');
})
const PORT = process.env.PORT || 3000;
app.listen(PORT);
