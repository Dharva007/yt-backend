import { response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import { uploadToCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponce.js";

const registerUser = asyncHandler(async (req, res) => {
    //get user details from request body / frontend
    //validation - not empty
    //check if user already exists
    //check avtar, and imegies
    //upload to cloudinary, avtar
    //create user object - creat entry in database
    //remove password and refresh token field from response 
    //check for user creation
    //return response to frontend - user created successfully

    const {fullname, username, email, password} = req.body;
    console.log("email", email);

    if (
      [fullname, username, email, password].some((field) => field?.trim() === "") 
    ) {
      throw new ApiError(400, "All fields are required");
    }

   const existingUser = User.findOne( {
      $or: [{ email }, { username }]
    })
     
    if (existingUser) {
      throw new ApiError(409, "User already exists"); 
    }

    const avatarLocalPath = req.files?.avatar[0]?.path;
    const coverImageLocalPath = req.files?.coverImage[0]?.path;

    if (!avatarLocalPath) {
      throw new ApiError(400, "Avatar is required");
    }
     const avatar = await uploadToCloudinary(avatarLocalPath);
     const coverImage = await uploadToCloudinary(coverImageLocalPath);

     if (!avatar) {
      throw new ApiError(400, "Avatar is required");
     }

     const user = await User.create({
      fullname,
      avatar: avatar.url,
      coverImage: coverImage?.url || "",
      username : username.toLowerCase(),
      email,
      password
     })

     const createdUser = await User.findById(user._id).select(
      "-password -refreshtoken"
     )

     if (!createdUser) {
      throw new ApiError(500, "Somthing went wrong while registering the user")
     }

     return res.status(201).json(
       new ApiResponse(200, createdUser, "User Register Successfully")
     )
})

export { registerUser };