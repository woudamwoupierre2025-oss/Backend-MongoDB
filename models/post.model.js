const mongoose = require('mongoose');

// Creation du schema de la collection
const postSchema = new mongoose.Schema({
    message : {
        type : String,
        required : true
    },
    author : {
        type : String,
        required : true
    },
    likers : {
        type : [String],
        default : []
    },
    dislikes : {
        type : [String],
        default : []
    }
    
}, { timestamps : true });

module.exports = mongoose.model('Post', postSchema);