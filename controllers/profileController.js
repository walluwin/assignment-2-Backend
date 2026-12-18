
const profileModel = require('../models/profileModel');

// get all profiles
const getAllProfiles = (req, res) => {
    const profiles = profileModel.getAllProfiles();
    res.status(200).json(profiles);
};

// get profile by ID
const getProfileById = (req, res) => {
    const profile = profileModel.getProfileById(req.params.id);
    if (!profile) {
        return res.status(404).json({
            message: 'Profile not found'
        });
    }
    res.status(200).json(profile);
};

// create a new profile
const createProfile = (req, res) => {
    const newProfile = profileModel.createProfile(req.body);
    res.status(201).json({
        message: 'Profile created successfully',
        profile: newProfile
    });
};

// update profile
const updateProfile = (req, res) => {
    const updatedProfile = profileModel.updateProfile(
        req.params.id,
        req.body
    );
    if (!updatedProfile) {
        return res.status(404).json({
            message: 'Profile not found'
        });
    }
    res.status(200).json({
        message: 'Profile updated successfully',
        profile: updatedProfile
    });
};

// delete profile
const deleteProfile = (req, res) => {
    const deletedProfile = profileModel.deleteProfile(req.params.id);
    if (!deletedProfile) {
        return res.status(404).json({
            message: 'Profile not found'
        });
    }
    res.status(200).json({
        message: 'Profile deleted successfully',
        profile: deletedProfile
    });
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};