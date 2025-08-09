// routes/user.js
const router = require("express").Router();

const validateToken = require("../../middleware/jwtValidation");
const getUser = require("../../controllers/products/get");
const getUsers = require("../../controllers/products/getAll");
const createUser = require("../../controllers/products/add");
const updateUser = require("../../controllers/products/update");

router.get("/", getUsers);
router.patch("/:id", validateToken, updateUser);
router.post("/",validateToken, createUser);
router.get("/:id", validateToken, getUser);

module.exports = router;
