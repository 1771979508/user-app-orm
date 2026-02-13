import { Injectable } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,

    @InjectDataSource()
    private dataSource: DataSource,
  ) {}

  // 创建用户
  async create(user: User): Promise<User> {
    return this.usersRepository.save(user);
  }

  // 查询所有用户
  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  // 根据id查询
  async findOne(id: number): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

  // 根据用户名查询
  async findByUsername(username: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { username } });
  }

  // 更新用户
  async update(id: number, attrs: Partial<User>): Promise<User> | null {
    const user = await this.findOne(id);
    if(!user) {
      return null;
    }
    Object.assign(user, attrs);
    return this.usersRepository.save(user);
  }

  // 删除用户
  async remove(id: number): Promise<void> {
    await this.usersRepository.delete(id);
  }

  async createMany(users: User[]) {
    await this.dataSource.transaction(async (manager) => {
      await manager.save(users[0]);
      await manager.save(users[1]);
    });
  }

}