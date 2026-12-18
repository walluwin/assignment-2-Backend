const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');

// get all profiles
router.get('/', profileController.getAllProfiles);

// get profile by ID
router.get('/:id', profileController.getProfileById);

// create a new profile
router.post('/', profileController.createProfile);

// update profile
router.put('/:id', profileController.updateProfile);

// delete profile
router.delete('/:id', profileController.deleteProfile);

module.exports = router;