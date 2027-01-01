const userModel = require("../models/user.model");
const tokenBlacklistModel = require("../models/blacklist.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authRouter = require("../Routes/auth.routes");
const checkUser = require("../Helper/tokencheck");

/**
 * @route POST /api/auth/register
 * @description Register a new User expects username email an password
 *
 * @access Public
 */

async function registerUserController(req, res) {
  try {
    // const existingToken = req.cookies?.token;

    // if (existingToken) {
    //   await checkUserToken(existingToken);

    //   return res.status(400).json({
    //     message: "Please logout before registering a new account",
    //   });
    // }
    const { email, username, password } = req.body || {};
   
    if (!email || !username || !password) {
      return res.status(400).json({
        message: "Please Provide username,email and password",
      });
    }

    if (!checkUser.isValidEmail(email)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    // const isUserAlreadyExists = await userModel.findOne({
    //   $or: [{ email }, { username }],
    // });


    // console.log("isUserAlreadyExists",isUserAlreadyExists)
    // if (isUserAlreadyExists) {
    //   return res.status(400).json({
    //     message: "User already exists with email or username",
    //   });
    // }
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const user = await userModel.create({
      email,
      username,
      password: hashedPassword,
    });

    const payload = {
      id: user._id,
      username: user.username,
    };
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });
     const refreshToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

 res.cookie("refreshToken", refreshToken,{
  httpOnly:true,
  secure:true,
  maxAge:7 * 24* 60*60*1000
 });
    res.cookie("accessToken", accessToken);
    res.status(201).json({
      message: "User Register Successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        accessToken:accessToken
      },
    });
  } catch (error) {
    return res.status(401).json({
      message: error.message,
    });
  }
}

/**
 * @route POST /api/auth/login
 * @description login a  User using email and password
 *
 * @access Public
 */

async function loginUserController(req, res) {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password",
      });
    }

    const user = await userModel.findOne({ email });
   

    if (!user) {
      return res.status(400).json({
        message: "User does not exist",
      });
    }

    const existingToken = req.cookies?.token;

    

    // if (existingToken) {
    //   try {
    //     const decoded = jwt.verify(existingToken, process.env.JWT_SECRET);

    //     if (decoded.id.toString() === user._id.toString()) {
    //       return res.status(400).json({
    //         message: "You are already logged in",
    //       });
    //     }
    //   } catch (error) {
    //     if (error.name !== "TokenExpiredError") {
    //       console.log("Existing token is invalid:", error.message);
    //     }
    //   }
    // }
    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const payload = {
      id: user._id,
      username: user.username,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });
    
  
    return res.status(200).json({
      message: "User Login Successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(401).json({
      message: error.message,
    });
  }
}

async function logoutUserController(req, res) {
  try {
    const token = req.cookies.token;
  

    if (token) {
      await tokenBlacklistModel.create({ token });
    }

    res.clearCookie("token");
    res.status(200).json({
      message: "User logout successfully",
    });
  } catch (error) {
    console.log("error", error);
  }
}


async function getMeController(req, res) {
  try {
    const user = await userModel.findById(req.user.id);
   

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User details fetched successfully",
      users: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });

  } catch (error) {
    console.log("Get user error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}


module.exports = {
  registerUserController,
  loginUserController,
  logoutUserController,
  getMeController,
};
