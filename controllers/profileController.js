const profiles = require("../models/profileModel");

// GET all profiles
const getAllProfiles = (req, res) => {
    res.json(profiles);
};

// GET profile by ID
const getProfileById = (req, res) => {
    const id = Number(req.params.id);

    const profile = profiles.find((p) => p.id === id);

    if (!profile) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    res.json(profile);
};

// POST - create a new profile
const createProfile = (req, res) => {
    const newProfile = {
        id: profiles.length > 0
            ? Math.max(...profiles.map((p) => p.id)) + 1
            : 1,
        name: req.body.name,
        email: req.body.email,
        title: req.body.title,
        biography: req.body.biography
    };

    profiles.push(newProfile);

    res.status(201).json(newProfile);
};

// PUT - update a profile
const updateProfile = (req, res) => {
    const id = Number(req.params.id);

    const profile = profiles.find((p) => p.id === id);

    if (!profile) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    profile.name = req.body.name;
    profile.email = req.body.email;
    profile.title = req.body.title;
    profile.biography = req.body.biography;

    res.json(profile);
};

// DELETE - delete a profile
const deleteProfile = (req, res) => {
    const id = Number(req.params.id);

    const index = profiles.findIndex((p) => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    profiles.splice(index, 1);

    res.json({
        message: "Profile deleted successfully"
    });
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};