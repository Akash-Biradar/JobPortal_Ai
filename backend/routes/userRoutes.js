import express from "express";
import {deleteuser, forgotpassword, getallusers, login, register, updateuser } from "../controllers/userController.js"

const userRoutes = express.Router();

userRoutes.post('/register' , register);
userRoutes.post('/login' ,login);
userRoutes.get('/getusers',getallusers);
userRoutes.put('/updateuser/:id',updateuser)
userRoutes.patch('/forgotpassword/:id',forgotpassword);
userRoutes.delete('/deleteuser/:id',deleteuser)


export default userRoutes;

