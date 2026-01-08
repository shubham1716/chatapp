import expess from "express"
import { signUp } from "../controllers/auth.controllers";

const authRouter = expess.Router()
authRouter.post("/signUp",signUp) 

export default authRouter;