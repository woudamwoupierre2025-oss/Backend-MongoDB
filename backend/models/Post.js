const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema(
    {
        message: {
            type: String,
            required: true
        },
        author: {
            type: String,
            default: "Anonymous"
        },
        likes: [
            {
                userName: { type: String, required: true }
            }
        ],
        dislikes: [
            {
                userName: { type: String, required: true }
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Post', PostSchema);
