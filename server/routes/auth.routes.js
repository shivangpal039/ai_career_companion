import validator from "../middlewares/validator.middlewares.js";
import { login,loggedOut,register } from "../controllers/auth.controller.js";
import {Router} from "express"
import verifyToken from "../middlewares/auth.middlewares.js";


const router = Router();


router.route('/register').post(validator,register);
router.route('/login').post(validator,login);

router.route('/logout').post(verifyToken,loggedOut)


export default router;