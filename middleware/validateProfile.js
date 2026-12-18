const validateProfile = (req, res, next) => {
    const { name, email, professionalTitle, biography } = req.body;
    // check required fields
    if (!name || !email || !professionalTitle || !biography) {
        return res.status(400).json({
            message: 'All fields are required',
            requiredFields: [
                'name',
                'email',
                'professionalTitle',
                'biography'
            ]
        });
    }
    // check that all fields are strings and not empty
    const fields = [name, email, professionalTitle, biography];
    if (!fields.every(field =>
        typeof field === 'string' && field.trim() !== ''
    )) {
        return res.status(400).json({
            message: 'All fields must be non-empty strings'
        });
    }
    // check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            message: 'Invalid email format'
        });
    }
    next();
};
module.exports = validateProfile;