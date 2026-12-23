const validateProfile = (req, res, next) => {
    const { name, email, title, biography } = req.body;

    if (
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof title !== "string" || !title.trim() ||
        typeof biography !== "string" || !biography.trim()
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    next();
};

module.exports = validateProfile;