const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const validateProfile = require('../middleware/validateProfile');

// get all profiles
router.get('/', profileController.getAllProfiles);

// get profile by ID
router.get('/:id', profileController.getProfileById);

// create a new profile
router.post('/', validateProfile, profileController.createProfile);

// update profile
router.put('/:id', validateProfile, profileController.updateProfile);

// delete profile
router.delete('/:id', profileController.deleteProfile);

module.exports = router;