import { createUserSupabase } from "../config/supabase.js";

const authenticateUser = async (req, res, next) => {
    try {
        // Get token from request headers
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access token missing"
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        // Create Supabase client for this user
        const supabase = createUserSupabase(token);

        // Verify token and retrieve user
        const { data, error } = await supabase.auth.getUser(token);

        if (error || !data.user) {
            return res.status(401).json({
                message: "Invalid or expired token"
            });
        }

        // Attach authenticated user to request
        req.user = data.user;
        req.supabase = supabase;

        next();

    } catch (error) {
        console.error("Authentication error:", error);

        return res.status(500).json({
            message: "Authentication failed"
        });
    }
};

export default authenticateUser;