export default class User{
    private id: number
    private name: string
    private email: string
    private password: string
    private photo: string

    constructor(){
        this.id = 0
        this.name = ""
        this.email = ""
        this.password = ""
        this.photo = ""
    }

    public setId(id: number): void{
        this.id = id
    }

    public getId(): number{
        return this.id
    }

    public setName(name: string): void{
        this.name = name
    }

    public setEmail(email: string): void{
        this.email = email
    }

    public setPassword(password: string): void{
        this.password = password
    }

    public setPhoto(photo: string): void{
        this.photo = photo
    }

    public getName(): string{
        return this.name
    }

    public getEmail(): string{
        return this.email
    }

    public getPhoto(): string{
        return this.photo
    }
}