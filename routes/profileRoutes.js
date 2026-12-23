const express = require("express");

const router = express.Router();

const controller = require("../controllers/profileController");
const validateProfile = require("../middleware/validateProfile");

// GET all profiles
router.get("/", controller.getAllProfiles);

// GET profile by ID
router.get("/:id", controller.getProfileById);

// POST - create profile
router.post("/", validateProfile, controller.createProfile);

// PUT - update profile
router.put("/:id", validateProfile, controller.updateProfile);

// DELETE - delete profile
router.delete("/:id", controller.deleteProfile);

module.exports = router;