const express = require('express');
const router = express.Router();
const {getContact,createContact,fetchContact,updateContact,deleteContact} = require('../controllers/contactControllers');
const authMiddleware = require('../middleware/authMiddleware');


router.use(authMiddleware);
router.route("/").get(getContact).post(createContact);

router.route("/:id").get(fetchContact).put(updateContact).delete(deleteContact);

module.exports = router;