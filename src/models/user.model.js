import mongoose, { Schema } from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const userSchema = new Schema(
    {
      userName: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        indexedDB: true
      },
      email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
      },
      fullName: {
        type: String,
        required: true,
        trim: true,
        indexedDB: true
      },
      Avatar: {
        type: String, // cloudnery service
        required: true,
      },
      CoverImage: {
        type: String, // cloudnery service
      },
      watchHistory: [
        {
          type:Schema.Types.ObjectId,
          ref: "Video"  
        }
      ],
      password: {
        type: String,
        required: [true, "Password is required"],
      },
      refreshToken: {
        type: String
      }

    },
    {
      timestamps: true,
    }
  );


  userSchema.pre("save", async function (next) {
    if (!this.ismodified("password")) return next();

    this.password = await bcrypt.hash(this.password, 10);
    next();
  })

  userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password);
  }

  userSchema.methods.ganerateAccessToken = function () {
    return jwt.sign(
      {
        _id: this._id,
        email: this.email,
        userName: this.userName,
        fullName: this.fullName,
      },
      process.env.ACCESS_TOKEN_SECRET,
      {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN
      }
    )
  }

  userSchema.methods.ganerateRefreshToken = function () {
    return jwt.sign(
      {
        _id: this._id,
        
      },
      process.env.REFRESH_TOKEN_SECRET,
      {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN
      }
    )
  }

export const User = mongoose.model("User", userSchema);