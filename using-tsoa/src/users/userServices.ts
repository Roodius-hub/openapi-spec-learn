import { User } from "./user";

export type UserCreationParams = Pick<User, "email" | "name" | "phoneNumber">;

export class UserServices {
    public get(id:number, name?: string): User {
        return {
            id, 
            email:"osmansai30@gmail.com",
            name: name ?? "osman",
            status : "sad", 
            phoneNumber: [], 
        }
    };

    public create(UserCreationParams:UserCreationParams) : User {
        return {
            id: Math.floor(Math.random() * 10000), 
            status:"sad",
            ...UserCreationParams
        }
    }
}