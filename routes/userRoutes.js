const express = require("express");
const router = express.Router();

const {
  getPosts,
  redirectToRegisterForm,
  redirectToLoginForm,
  redirectToMainPage,
  removePost,
  redirectToDeletedPosts,
  addPost,
} = require("../controllers/userController");

const {
  validateCreateUser,
  validateLoginUser,
  validateCreatePost,
} = require("../middleware/validation");

router.get("/", getPosts);
router.get("/register", redirectToRegisterForm);
router.get("/login", redirectToLoginForm);
router.get("/logout", redirectToMainPage);
router.get("/deletedPosts", redirectToDeletedPosts);
router.get("/addPost", addPost);
router.post("/login", validateLoginUser);
router.post("/register", validateCreateUser);
router.post("/addPost", validateCreatePost);
router.patch("/removePost/:id", removePost);

module.exports = router;
