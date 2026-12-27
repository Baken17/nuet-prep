export function errorHandler(error, req, res, next) {
    if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
        return res.status(400).json({ message: "Invalid JSON" });
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
}
