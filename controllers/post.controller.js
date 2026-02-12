const Post = require('../models/Post');

// Create a new post
module.exports.setpost = async (req, res) => {
    try {
        const { message, author } = req.body;

        if (!message) {
            return res.status(400).json({ message: "Message is required" });
        }

        const newPost = new Post({
            message,
            author: author || "Anonymous"
        });

        await newPost.save();
        res.status(201).json({ message: "Post created successfully", post: newPost });
    } catch (error) {
        res.status(500).json({ message: "Error creating post", error: error.message });
    }
};

// Get all posts
module.exports.getposts = async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json({ posts });
    } catch (error) {
        res.status(500).json({ message: "Error fetching posts", error: error.message });
    }
};

// Get a single post
module.exports.getpost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.status(200).json({ post });
    } catch (error) {
        res.status(500).json({ message: "Error fetching post", error: error.message });
    }
};

// Update a post
module.exports.updatepost = async (req, res) => {
    try {
        const { message, author } = req.body;
        const post = await Post.findByIdAndUpdate(
            req.params.id,
            { message, author },
            { new: true }
        );
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.status(200).json({ message: "Post updated successfully", post });
    } catch (error) {
        res.status(500).json({ message: "Error updating post", error: error.message });
    }
};

// Delete a post
module.exports.deletepost = async (req, res) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.status(200).json({ message: "Post deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting post", error: error.message });
    }
};

// Like a post
module.exports.likepost = async (req, res) => {
    try {
        const { userName } = req.body;

        if (!userName) {
            return res.status(400).json({ message: "userName is required" });
        }

        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        // Check if user already liked this post
        const alreadyLiked = post.likes.some(like => like.userName === userName);
        if (alreadyLiked) {
            return res.status(400).json({ message: "You already liked this post" });
        }

        post.likes.push({ userName });
        await post.save();
        res.status(200).json({ message: "Post liked", post });
    } catch (error) {
        res.status(500).json({ message: "Error liking post", error: error.message });
    }
};

// Dislike a post
module.exports.dislikepost = async (req, res) => {
    try {
        const { userName } = req.body;

        if (!userName) {
            return res.status(400).json({ message: "userName is required" });
        }

        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        // Check if user already disliked this post
        const alreadyDisliked = post.dislikes.some(dislike => dislike.userName === userName);
        if (alreadyDisliked) {
            return res.status(400).json({ message: "You already disliked this post" });
        }

        post.dislikes.push({ userName });
        await post.save();
        res.status(200).json({ message: "Post disliked", post });
    } catch (error) {
        res.status(500).json({ message: "Error disliking post", error: error.message });
    }
};

// Reset/Delete all posts
module.exports.resetposts = async (req, res) => {
    try {
        await Post.deleteMany({});
        res.status(200).json({ message: "All posts deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting posts", error: error.message });
    }
};