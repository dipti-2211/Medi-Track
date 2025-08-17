const express=require("express")
const route=express.Router()
const {handleSignUp,handleLogin}=require('../controllers/user.js')

//<-----------------SignUp Route--------------------->
route.route("/signup").post(handleSignUp)

//<---------------Login Route--------------->
route.route("/login").post(handleLogin)

module.exports=route