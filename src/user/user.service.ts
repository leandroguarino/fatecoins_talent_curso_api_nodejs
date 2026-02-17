import IResultDTO from "../shared/dto/IResultDTO.dto";
import IUserCreateDTO from "./dto/IUserCreateDTO.dto";
import IUserListDTO from "./dto/IUserListDTO.dto";
import User from "./user.entity";

export default class UserService{

    private users: User[] = []

    private getNextId(){
        let maxId = 0
        for(let user of this.users){
            if (user.getId() > maxId){
                maxId = user.getId()
            }
        }
        return maxId + 1
    }

    public list(): IUserListDTO[]{
        const modifiedUsers: IUserListDTO[] = this.users.map((user: User) => {
            return <IUserListDTO>{
                name: user.getName(),
                email: user.getEmail(),
                photo: user.getPhoto(),
                id: user.getId()
            }
        })
        return modifiedUsers
    }

    public create(data: IUserCreateDTO): IResultDTO{
        const user: User = new User()
        user.setId( this.getNextId() )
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

    public delete(id: number): IResultDTO{
        let deleted = false
        for(let i=0; i < this.users.length; i++){
            const user = this.users[i]
            if (user?.getId() == id){
                deleted = true
                this.users.splice(i, 1)
            }
        }
        let result: IResultDTO 
        if (deleted){        
            result = {
                status: true,
                message: "Usuário excluído com sucesso"
            }
        }else{
            result = {
                status: false,
                message: "Usuário não existe"
            }
        }
        return result
    }

    public update(id: number, data: IUserCreateDTO): IResultDTO{
        let updated = false
        for(let user of this.users){
            if (user.getId() == id){
                user.setName(data.name)
                user.setEmail(data.email)
                user.setPassword(data.password)
                user.setPhoto(data.photo)

                updated = true
            }
        }
        if (updated){
            return <IResultDTO>{
                status: true,
                message: "Usuário alterado com sucesso"
            }
        }else{
            return <IResultDTO>{
                status: false,
                message: "Usuário não existe"
            }
        }
    }
}