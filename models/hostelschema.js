const mongoose = require('mongoose')

let hostelschema = new mongoose.Schema({
    hostel_name : {
        type : String
    },
    hostel_email : {
        type : String
    },
    hostel_pass : {
        type : String
    },
    hostel_address : {
        type : String
    },
    total_rooms : {
        type : String
    },
    hostel_type : {
        type : String
    },
    rector : {
        type : mongoose.Types.ObjectId,
        ref : 'User'
    }
})

const Hostel = mongoose.model('Hostel',hostelschema)

module.exports = Hostel