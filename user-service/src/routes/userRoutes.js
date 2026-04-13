const router = require("express").Router();
const c = require("../controllers/userController");
router.post("/",c.createUser);
router.get("/",c.getUsers);
router.delete("/:id",c.deleteUser);
module.exports = router;