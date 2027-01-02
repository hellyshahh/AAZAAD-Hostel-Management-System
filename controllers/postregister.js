const fs=require("fs")
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const userschema = require('../models/userschema')
const hostelschema = require('../models/hostelschema')


// function superadminregister(req,res) {
//     let userarr = JSON.parse(fs.readFileSync('user.json','utf-8'))
//     let existingUser = userarr.find(usr=>usr.email == req.body.email)

//     if(existingUser != undefined){
//         res.send("User already exists")
//     }
//     else{
//         let hash = bcrypt.hashSync(req.body.password,10)
//         console.log(hash)

        
//         userarr.push({
//             userId: userarr.length + 1,
//             name: req.body.name,
//             email: req.body.email,
//             passwordHash: hash,
//             phone: req.body.phone,
//             role: "superadmin",
//             hostelId: null,
//             status: "active"
//         })

//         fs.writeFileSync('user.json',JSON.stringify(userarr,null,2),'utf-8')

//         res.redirect('/superadminlogin')

//     }
// }

async function superadminregister(req,res){
    let hash = bcrypt.hashSync(req.body.password,10)

    let newuser = new userschema({
            name: req.body.name,
            email: req.body.email,
            passwordHash: hash,
            phone: req.body.phone,
            role: "superadmin",
        })
        
    await newuser.save() // because this is asynchronus 

    res.send('Congratulations! You are Registered')

}

// function hostelregister(req,res){
//     let hostelarr = JSON.parse(fs.readFileSync('hostel.json','utf-8'))
//     let existingHostel = hostelarr.find(hstl=>hstl.hostelemail == req.body.hostelemail)

//     if(existingHostel != undefined){
//         res.send("Hostel alredy exist")
//     }
//     else{
//         let hash = bcrypt.hashSync(req.body.hostelpass,10)

//         hostelarr.push({
//             hostelid: hostelarr.length + 1,
//             hostelname: req.body.hostelname,
//             hostelemail: req.body.hostelemail,
//             hostelpass: hash,
//             hosteladdress: req.body.hosteladdress,
//             totalrooms: req.body.totalrooms,
//             hosteltype: req.body.hosteltype
//         })

//         fs.writeFileSync('hostel.json',JSON.stringify(hostelarr,null,2),'utf-8')

//         res.send("hostel registration done")
//     }
// }

async function hostelregister(req,res){
    let hash = bcrypt.hashSync(req.body.hostelpass,10)

    let newhostel = new hostelschema({
        hostel_name : req.body.hostelname,
        hostel_email : req.body.hostelemail,
        hostel_pass : hash,
        hostel_address : req.body.hosteladdress,
        total_rooms : req.body.totalrooms,
        hostel_type : req.body.hosteltype
    })

    await newhostel.save()

    res.send("Congratulation! Hostel is registered")
}

// function rectorregister(req,res) {

//     let rectorarr = JSON.parse(fs.readFileSync('user.json','utf-8'))
//     let existingUser = rectorarr.find(usr=>usr.email == req.body.email)

//     if(existingUser != undefined){
//         res.send("User already exists")
//     }
//     else{
//         let hash = bcrypt.hashSync(req.body.password,10)
//         console.log(hash)
        
//         rectorarr.push({
//             userId: rectorarr.length + 1,
//             name: req.body.name,
//             email: req.body.email,
//             passwordHash: hash,
//             phone: req.body.phone,
//             role: "rector",
//             hostelId: req.currentLoggedInUser.hostelId,
//             status: "active"
//         })

//         fs.writeFileSync('user.json',JSON.stringify(rectorarr,null,2),'utf-8')

//         // res.redirect('/superadminlogin')
//         res.send("Rector registered successfully")
//     }
// }

async function rectorregister(req,res){
    let hash = bcrypt.hashSync(req.body.password,10)

    let newuser = new userschema({
            name: req.body.name,
            email: req.body.email,
            passwordHash: hash,
            phone: req.body.phone,
            role: "rector"
        })
        
    await newuser.save() // because this is asynchronus 

    res.redirect('/superadmin')

}

function studentregister(req,res) {

    let studentarr = JSON.parse(fs.readFileSync('user.json','utf-8'))
    let existingUser = studentarr.find(usr=>usr.email == req.body.email)

    if(existingUser != undefined){
        res.send("User already exists")
    }
    else{
        let hash = bcrypt.hashSync(req.body.password,10)
        console.log(hash)
        
        studentarr.push({
            userId: studentarr.length + 1,
            name: req.body.name,
            email: req.body.email,
            passwordHash: hash,
            phone: req.body.phone,
            role: "student",
            hostelId: req.currentLoggedInUser.hostelid,
            status: "active"
        })

        fs.writeFileSync('user.json',JSON.stringify(studentarr,null,2),'utf-8')

        // res.redirect('/superadminlogin')
        res.send("Student registered successfully")
    }
}

module.exports = {superadminregister, hostelregister, rectorregister, studentregister}