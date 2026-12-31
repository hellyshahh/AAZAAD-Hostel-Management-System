const fs=require("fs")
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt')

const chabi = "Hellooo"


function postlogin (req, res){

    if(req.body.role == "hostel"){
        let hostelarr = JSON.parse(fs.readFileSync('hostel.json','utf-8'))

        let existingHostel = hostelarr.find(hstl=>hstl.hostelemail == req.body.email)

        if(existingHostel != undefined){
            let passwordcheck = bcrypt.compareSync(req.body.password,existingHostel.hostelpass)

            if(passwordcheck){
                let token = jwt.sign({'hostelemail':existingHostel.hostelemail,'role':"hostel"},chabi,{expiresIn:"1h"})

                res.cookie("jwttoken", token, {
                    maxAge: 3600000,
                    httpOnly: true
                });

                res.redirect('/hosteladmin')
            }
            else{
                res.send("Wrong Password")
            }
        }
        else{
            res.send("Register Hostel First")
        }
    }

     else{
        let userarr = JSON.parse(fs.readFileSync("user.json", "utf-8"));

        let existingUser = userarr.find(usr => usr.email == req.body.email);

        if (existingUser != undefined) {
            
            let kyapasswordsahihai = bcrypt.compareSync(req.body.password,existingUser.passwordHash)

            // if(existingUser.pass == req.body.userpass)
            if (kyapasswordsahihai) {

                let token =  jwt.sign({'useremail':existingUser.email,'role': existingUser.role},chabi,{expiresIn:"1h"})
                console.log(token)

                res.cookie("jwttoken", token, {
                    maxAge: 3600000,
                    httpOnly: true
                });
                console.log("done")
                if(existingUser.role == "superadmin"){
                    res.redirect('/superadmin')
                }
                if(existingUser.role == "rector"){
                    res.redirect('/rectoradmin')
                }
                if(existingUser.role == "student"){
                    res.redirect('/studentadmin')
                }
            // res.send("login succesfull")
            } else {
                res.send("Wrong password");

            }
        } else {
            res.send("Please register first");
        }
    }
}

module.exports = postlogin;