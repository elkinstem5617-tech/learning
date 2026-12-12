export function validateCreateUser(req, res, next) {
    if (
        req.body && typeof (req.body) === "object"
        && !Array.isArray(req.body)
        && typeof (req.body.name) === "string"
        && req.body.name.trim().length >= 2
        && req.body.name.trim().length <= 50
        && req.body.email
        && typeof (req.body.email) === "string"
        && req.body.email.includes("@")
    ) {
        next()
    } else {
        res.status(400).json({ error: "Bad request" })
    }
}

export function validateUpdateUser(req, res, next){
    if (!req.body || typeof (req.body) !== "object"
        || Array.isArray(req.body)) {
        return res.status(400).json({ error: "Bad request" })
    }

    if (!("name" in req.body) && !("email" in req.body)) {
        return res.status(400).json({ error: "Bad request" })
    }

    if ("name" in req.body) {
        if (typeof (req.body.name) !== "string"
            || req.body.name.trim().length < 2
            || req.body.name.trim().length > 50) {
            return res.status(400).json({ error: "Некорректное имя" });
        }
    }
    if ("email" in req.body) {
        if (typeof (req.body.email) !== "string"
            || !req.body.email.includes("@")) {
            return res.status(400).json({ error: "Некорректный email" })
        }
    }
    next()
}