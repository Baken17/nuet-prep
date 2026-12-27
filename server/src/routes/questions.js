import {Router} from "express";
import { listQuestions,getQuestion } from "../controllers/questions.js";
import { validateId } from "../middleware/validateid.js";
import {
    createQuestion,
    updateQuestion,
    deleteQuestion
} from "../controllers/questions.js";
const router=Router();
router.get("/",listQuestions);
router.get("/:id",validateId,getQuestion);
router.post("/", createQuestion);
router.patch("/:id", validateId, updateQuestion);
router.delete("/:id", validateId, deleteQuestion);
export default router;