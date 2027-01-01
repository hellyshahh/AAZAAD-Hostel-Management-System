const mongoose = require('mongoose')

let userschema = new mongoose.Schema({
    name : {
        type : String
    },
    email : {
        type : String
    },
    passwordHash : {
        type : String
    },
    phone : {
        type : String
    },
    role : {
        type : String
    }
})

const User = mongoose.model('User',userschema)

module.exports = User 