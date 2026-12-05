const { getContent, removePostDB } = require("../models/quries");

async function getPosts(req, res, next) {
  try {
    const posts = await getContent();
    res.render("postsSection", { posts });
  } catch (error) {
    next(error);
  }
}

async function redirectToRegisterForm(req, res) {
  return res.render("register", { errors: [] });
}

async function redirectToLoginForm(req, res) {
  const messages = req.session.messages || [];
  req.session.messages = [];

  const errors = messages.map((msg) => ({ msg }));

  return res.render("login", { errors });
}

async function redirectToMainPage(req, res, next) {
  req.logout((err) => {
    if (err) return next(err);
    req.session.destroy((err) => {
      if (err) return next(err);
      res.clearCookie("connect.sid");
      res.redirect("/");
    });
  });
}

async function removePost(req, res, next) {
  try {
    const id = req.params.id;
    await removePostDB(id);
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
}

async function redirectToDeletedPosts(req, res, next) {
  try {
    const posts = await getContent();
    res.render("deletedPosts", { posts });
  } catch (error) {
    next(error);
  }
}

async function addPost(req, res) {
  if (req.isAuthenticated()) {
    return res.render("addPost", { errors: [] });
  }
  return res.redirect("login");
}

module.exports = {
  getPosts,
  redirectToRegisterForm,
  redirectToLoginForm,
  redirectToMainPage,
  removePost,
  redirectToDeletedPosts,
  addPost,
};
