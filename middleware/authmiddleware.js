
const fs = require('fs');
const jwt = require('jsonwebtoken');
const userschema = require('../models/userschema');
const hostelschema = require('../models/hostelschema');

const chabi = "Hellooo";

async function authMiddleware(req, res, next) {

    let token = req.cookies.jwttoken;

    if (token == undefined) {
        return res.status(401).send("Please login first");
    }

    try {

        let userdetails = jwt.verify(token, chabi);

        req.currentLoggedInRole = userdetails.role

        if (userdetails.role == "hostel") {

            // let hostelarr = JSON.parse(
            //     fs.readFileSync('hostel.json', 'utf-8')
            // );

            let hostel = await hostelschema.findOne(
                {hostel_email : userdetails.hostel_email}
            );

            if(!hostel){
                return res.send("Hostel not found")
            }

            req.currentLoggedInUser = hostel;
        }

        else {

            // let userarr = JSON.parse(
            //     fs.readFileSync('user.json', 'utf-8')
            // );
            // 
            
            let user = await userschema.findOne(
                {email : userdetails.useremail}
            );

            if(!user){
                return res.send("User not found");
            }

            req.currentLoggedInUser = user;

        }

        next();

    }

    catch (err) {
        res.status(401).send("Invalid or expired token");
    }

}

module.exports = authMiddleware;
