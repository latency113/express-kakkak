const express = require("express");
const { create, findTodo, deleteTodos } = require("../controllers/todoControllers");
const router = express.Router();

router.get("/", findTodo);
router.post("/", create);
router.delete("/:id", deleteTodos);

module.exports = router;
