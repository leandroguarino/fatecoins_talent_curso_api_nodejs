import { Request, Response } from "express";
import UserService from "./user.service";
import User from "./user.entity";

export default class UserController{

    private service = new UserService()

    public list(req: Request, res: Response){
        const users: User[] = this.service.list()
        return res.json(users)
    }
}