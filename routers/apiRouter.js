import { Router } from "express";
import profile from "../data/profile.json" with { type: "json" };

const apiRouter = Router();

apiRouter.get('/profile', (req, res) => {
    res.json(profile);
});

export default apiRouter;
