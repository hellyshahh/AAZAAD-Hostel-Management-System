
const fs = require('fs');
const jwt = require('jsonwebtoken');

const chabi = "Hellooo";

function authMiddleware(req, res, next) {

    let token = req.cookies.jwttoken;

    if (token == undefined) {
        return res.status(401).send("Please login first");
    }

    try {

        let userdetails = jwt.verify(token, chabi);

        let existingUser;

        if (userdetails.role == "hostel") {

            let hostelarr = JSON.parse(
                fs.readFileSync('hostel.json', 'utf-8')
            );

            existingUser = hostelarr.find(
                hstl => hstl.hostelemail == userdetails.hostelemail
            );

        }

        else {

            let userarr = JSON.parse(
                fs.readFileSync('user.json', 'utf-8')
            );

            existingUser = userarr.find(
                usr => usr.email == userdetails.useremail
            );

        }

        if (existingUser == undefined) {
            return res.status(401).send("User not found");
        }

        req.currentLoggedInUser = existingUser;
        req.currentLoggedInRole = userdetails.role;

        next();

    }

    catch (err) {
        res.status(401).send("Invalid or expired token");
    }

}

module.exports = authMiddleware;
