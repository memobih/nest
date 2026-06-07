import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { User } from './user.interface';

@Injectable()
export class UserService {
  private users: User[] = [];
  private idCounter = 1;

  create(createUserDto: any): User {
    const emailExists = this.users.some((u) => u.email === createUserDto.email);
    if (emailExists) {
      throw new ConflictException('Email already exists');
    }
    const newUser: User = {
      id: this.idCounter++,
      firstName: createUserDto.firstName,
      lastName: createUserDto.lastName,
      age: createUserDto.age,
      password: createUserDto.password,
      email: createUserDto.email,
      courses: createUserDto.courses || [],
      avatar: createUserDto.avatar || '',
    };
    this.users.push(newUser);
    return newUser;
  }

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  update(id: number, updateUserDto: any): User {
    const user = this.findOne(id);
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const emailExists = this.users.some((u) => u.email === updateUserDto.email);
      if (emailExists) {
        throw new ConflictException('Email already exists');
      }
    }
    Object.assign(user, updateUserDto);
    return user;
  }

  remove(id: number): User {
    const userIndex = this.users.findIndex((u) => u.id === id);
    if (userIndex === -1) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    const removedUser = this.users[userIndex];
    this.users.splice(userIndex, 1);
    return removedUser;
  }
}
