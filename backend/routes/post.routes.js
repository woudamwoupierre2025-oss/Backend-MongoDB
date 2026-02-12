const express = require('express');
const { setpost, getposts, getpost, updatepost, deletepost, likepost, dislikepost, resetposts } = require('../controllers/post.controller');
const router = express.Router();


router.get("/", getposts);
router.post("/", setpost);
router.get("/:id", getpost);
router.put('/:id', updatepost);
router.delete('/:id', deletepost);
router.patch('/like-post/:id', likepost);
router.patch('/dislike-post/:id', dislikepost);
router.delete('/', resetposts);

module.exports = router;
