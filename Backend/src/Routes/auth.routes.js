const {Router} = require("express")

const authRouter = Router()

const authController = require('../Controllers/auth.controller')
const authMiddleare= require("../middleware/auth.middleware")

/**
 * @route POST /api/auth/register
 * @description Register new User
 * @access Public
 */


authRouter.post("/register",authController.registerUserController)


/**
 * @route POST /api/auth/login
 * @description login new User
 * @access Public
 */

authRouter.post('/login',authController.loginUserController)
/**
 * @route GET /api/auth/logout
 * @description Clear token from user cookies and add the token in blacklist
 * @access Public
 */
authRouter.get("/logout",authController.logoutUserController)

/**
 * @route GET /api/auth/get-me
 * @description Get the current logged in user details
 * @access private
 */


authRouter.get("/get-me",authMiddleare.loginUser,authController.getMeController)

module.exports = authRouter