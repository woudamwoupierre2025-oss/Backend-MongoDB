
const Post = require('../models/Post');

const getposts = async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json({ posts });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération des posts", error: error.message });
    }
};



const setpost = async (req, res) => {
    try {
        if (!req.body.message) {
            return res.status(400).json({ message: "Le champ 'message' est requis" });
        }
        
        const post = await Post.create({   
            message: req.body.message,
            author: req.body.author || "Anonymous"
        });
        res.status(201).json({ message: "Post créé avec succès", post });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la création du post", error: error.message });
    }
};

const getpost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ message: "Post introuvable" });
        res.status(200).json({ post });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération du post", error: error.message });
    }
};

const updatepost = async (req, res) => {
    try {
        const { message, author } = req.body;
        const updated = await Post.findByIdAndUpdate(
            req.params.id,
            { message, author },
            { new: true }
        );
        if (!updated) return res.status(404).json({ message: "Post introuvable" });
        res.status(200).json({ message: "Post mis à jour", post: updated });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la mise à jour du post", error: error.message });
    }
};

const deletepost = async (req, res) => {
    try {
        const deleted = await Post.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Post introuvable" });
        res.status(200).json({ message: "Post supprimé" });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la suppression du post", error: error.message });
    }
};

const likepost = async (req, res) => {
    try {
        const userName = req.body.userName || req.body.name || req.body.user;
        if (!userName) return res.status(400).json({ message: "Le userName est requis (body: userName|name|user)" });

        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ message: "Post introuvable" });

        // Handle legacy numeric arrays like [0]
        if (Array.isArray(post.likes) && post.likes.length > 0 && typeof post.likes[0] !== 'object') {
            post.likes = [];
        }
        if (Array.isArray(post.dislikes) && post.dislikes.length > 0 && typeof post.dislikes[0] !== 'object') {
            post.dislikes = [];
        }

        const alreadyLiked = post.likes.some(like => like.userName === userName);
        if (alreadyLiked) return res.status(400).json({ message: "Vous avez déjà liké ce post" });

        post.likes.push({ userName });
        await post.save();
        res.status(200).json({ message: "Post liké", post });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors du like", error: error.message });
    }
};

const dislikepost = async (req, res) => {
    try {
        const userName = req.body.userName || req.body.name || req.body.user;
        if (!userName) return res.status(400).json({ message: "Le userName est requis (body: userName|name|user)" });

        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ message: "Post introuvable" });

        // Handle legacy numeric arrays like [0]
        if (Array.isArray(post.likes) && post.likes.length > 0 && typeof post.likes[0] !== 'object') {
            post.likes = [];
        }
        if (Array.isArray(post.dislikes) && post.dislikes.length > 0 && typeof post.dislikes[0] !== 'object') {
            post.dislikes = [];
        }

        const alreadyDisliked = post.dislikes.some(dislike => dislike.userName === userName);
        if (alreadyDisliked) return res.status(400).json({ message: "Vous avez déjà disliké ce post" });

        post.dislikes.push({ userName });
        await post.save();
        res.status(200).json({ message: "Post disliké", post });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors du dislike", error: error.message });
    }
};

const resetposts = async (req, res) => {
    try {
        await Post.deleteMany({});
        res.status(200).json({ message: "Tous les posts ont été supprimés" });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la suppression des posts", error: error.message });
    }
};

module.exports = { setpost, getposts, getpost, updatepost, deletepost, likepost, dislikepost, resetposts };


