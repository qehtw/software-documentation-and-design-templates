import { User } from "../entities/User";

export interface IUserRepo {
  findByUsername(username: string): Promise<User | undefined>;
  create(user: Partial<User>): Promise<User>;
}
