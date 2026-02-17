import IResultDTO from "../shared/dto/IResultDTO.dto";
import IUserCreateDTO from "./dto/IUserCreateDTO.dto";
import User from "./user.entity";

export default class UserService{

    private users: User[] = []

    public list(): User[]{
        return this.users
    }

    public create(data: IUserCreateDTO): IResultDTO{
        const user: User = new User()
        user.setId(data.id)
        user.setName(data.name)
        user.setEmail(data.email)
        user.setPassword(data.password)
        user.setPhoto(data.photo)

        this.users.push(user)

        const result: IResultDTO = {
            status: true,
            message: "Usuário criado com sucesso"
        }

        return result
    }
}