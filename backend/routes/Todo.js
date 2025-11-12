
const {add_todo} = require("../controllers/AdminController.js");
const router = require("express").Router();

router.post("/api/add_todo",add_todo);
// router.get("/api/all_todo",get_all_todo);

module.exports = router;
