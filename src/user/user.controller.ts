import { Request, Response } from "express";
import UserService from "./user.service";
import User from "./user.entity";
import IUserCreateDTO from "./dto/IUserCreateDTO.dto";
import IResultDTO from "../shared/dto/IResultDTO.dto";
import IUserListDTO from "./dto/IUserListDTO.dto";

export default class UserController{

    private service = new UserService()

    public list = (req: Request, res: Response) => {
        const users: IUserListDTO[] = this.service.list()
        return res.json(users)
    }

    public create = (req: Request, res: Response) => {
        const data: IUserCreateDTO = req.body
        const result: IResultDTO = this.service.create(data)
        return res.json(result)
    }

    public delete = (req: Request, res: Response) => {
        const id: number = Number(req.params.id)
        const result: IResultDTO = this.service.delete(id)
        return res.json(result)
    }

    public update = (req: Request, res: Response) => {
        const data: IUserCreateDTO = req.body
        const id: number = Number(req.params.id)
        const result: IResultDTO = this.service.update(id, data)
        return res.json(result)
    }
}