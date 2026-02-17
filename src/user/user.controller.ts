import { Request, Response } from "express";
import UserService from "./user.service";
import User from "./user.entity";
import IUserCreateDTO from "./dto/IUserCreateDTO.dto";
import IResultDTO from "../shared/dto/IResultDTO.dto";

export default class UserController{

    private service = new UserService()

    public list = (req: Request, res: Response) => {
        const users: User[] = this.service.list()
        return res.json(users)
    }

    public create = (req: Request, res: Response) => {
        const data: IUserCreateDTO = req.body
        const result: IResultDTO = this.service.create(data)
        return res.json(result)
    }

    //data transfer object (DTO)
}