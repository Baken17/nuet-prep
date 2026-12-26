import {Router} from "express";
import { listQuestions,getQuestion } from "../controllers/questions.js";
import { validateId } from "../middleware/validateid.js";
const router=Router();
router.get("/",listQuestions);
router.get("/:id",validateId,getQuestion);
export default router;