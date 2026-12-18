let profiles = [];
let nextId = 1;

// get all profiles
const getAllProfiles = () => {
    return profiles;
};

// get by id
const getProfileById = (id) => {
    return profiles.find(profile => profile.id === Number(id));
};

// create new
const createProfile = (data) => {
    const newProfile = {
        id: nextId++,
        name: data.name,
        email: data.email,
        professionalTitle: data.professionalTitle,
        biography: data.biography
    };
    profiles = profiles.push(newProfile);
    return newProfile;
}

//update
const updateProfile = (id, data) => {
    const profile = getProfileById(id);
    if(!profile) {
        return null;
    }
    Object.assign(profile, data);
    return profile;
}

//delete
const deleteProfile = (id) => {
    const index = profile.findIndex(
        profile => profileId === Number(id)
    );
    if (index === -1) {
        return null;
    }
    return profiles.splice(index, 1)[0];
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};