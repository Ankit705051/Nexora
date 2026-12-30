import { Router } from "express";
import { registerUser } from "./user.controller.js";
import { validate } from "../../middleware.ts/validate.middleware.js";
import { registerSchema } from "./user.schema.js";
const router = Router();
router.post("/register", validate(registerSchema), registerUser);
export default router;
//# sourceMappingURL=user.routes.js.map