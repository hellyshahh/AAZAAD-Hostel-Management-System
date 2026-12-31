const express = require('express');
const fs = require('fs');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const authMiddleWare = require('./middleware/authmiddleware.js');
const postlogin = require('./controllers/postlogin.js')
const postregister = require('./controllers/postregister.js')

const chabi = "Hellooo"

const server = express();

server.set('view engine','ejs');

server.use(express.json());

server.use(express.urlencoded({ extended: true }));

server.use(cookieParser());




server.post('/register',postregister.superadminregister)

server.post('/registerhostel',postregister.hostelregister)

server.post('/registerrector',authMiddleWare,postregister.rectorregister)

server.post('/registerstudent',authMiddleWare,postregister.studentregister)

server.post('/login',postlogin);

server.get('/superadmin',authMiddleWare,(req,res)=>{

    if (req.currentLoggedInRole != "superadmin") {
        return res.status(403).send("Access Denied");
    }

    let user = req.currentLoggedInUser;

    // console.log("User received in admin:", req.currentLoggedInUser);
    
    let sendkarnevalaobj = {
        username: user.name,
        useremail: user.email,
        userrole: user.role,
        userphone: user.phone
    }

    res.render('superadmin.ejs',{sendkarnevalaobj})
})

server.get('/hosteladmin', authMiddleWare, (req, res) => {

    if (req.currentLoggedInRole != "hostel") {
        return res.status(403).send("Access Denied");
    }

    res.render('hosteladmin.ejs');

});

server.get('/studentadmin',authMiddleWare,(req,res)=>{

    if (req.currentLoggedInRole != "student") {
        return res.status(403).send("Access Denied");
    }

    res.render('studentadmin.ejs')
})

server.get('/rectoradmin',authMiddleWare,(req,res)=>{

    if (req.currentLoggedInRole != "rector") {
        return res.status(403).send("Access Denied");
    }

    res.render('rectoradmin.ejs')
})

server.get('/login',(req,res)=>{
    res.render('login.ejs');
})

server.get('/register',(req,res)=>{
    res.render('register.ejs');
})

server.listen(5000,()=>{
    console.log("Server is running");
})