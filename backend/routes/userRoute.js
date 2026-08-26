import express from "express";
import { createUser, getAllUsers, getUserbyId, updateUser, userDelete } from "../controller/userController.js";

const UserRoute = express.Router();
// user post / create
UserRoute.post("/post", createUser)
// user get/ read
UserRoute.get("/get",getAllUsers)
//get user by id
UserRoute.get("/get/:id", getUserbyId)
// user update/ put
UserRoute.put("/update/:id", updateUser)
// user delete / delete
UserRoute.delete("/delete/:id", userDelete)

export default UserRoute;
