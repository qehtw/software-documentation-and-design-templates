import { Injectable } from '@nestjs/common';
import { AppDataSource } from "../data-source";
import { User } from "../entities/User";
import { IUserRepo } from "./IUserRepo";

@Injectable()
export class TypeormUserRepo implements IUserRepo {
  async findByUsername(username: string): Promise<User | undefined> {
    if (!AppDataSource.isInitialized) await AppDataSource.initialize();
    const res = await AppDataSource.getRepository(User).findOne({ where: { username } });
    return res ?? undefined;
  }

  async create(user: Partial<User>): Promise<User> {
    if (!AppDataSource.isInitialized) await AppDataSource.initialize();
    const repo = AppDataSource.getRepository(User);
    const e = repo.create(user as User);
    return repo.save(e);
  }
}
