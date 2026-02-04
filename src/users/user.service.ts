import { ConflictException, Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as bcrypt from "bcrypt";
import User from "./user.entity";

@Injectable()
class UserService {
    constructor(
        @InjectRepository(User)
        private readonly repo: Repository<User>,
    ) {}

    // --- CRUD ---
    async register(name: string, email: string, password: string) {
        // Check if user already exists
        const existingUser = await this.repo.findOneBy({ email: email, isDeleted: false });
        if (existingUser) {
            throw new ConflictException("Email already in use");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = this.repo.create({ name: name, email: email, password: hashedPassword });
        try {
            return await this.repo.save(user);
        } catch (error) {
            throw new InternalServerErrorException("Internal server error");
        }
    }

    async update(userId: number, name?: string | undefined, email?: string | undefined) {
        const user = await this.repo.findOneBy({ id: userId, isDeleted: false });
        if (!user) {
            throw new NotFoundException("User not found");
        }

        const updateData: Partial<User> = {};
        if (name) {
            updateData.name = name;
        }
        if (email) {
            updateData.email = email;
        }

        if (Object.keys(updateData).length === 0) {
            throw new InternalServerErrorException("No data provided for update");
        }

        try {
            await this.repo.update({ id: userId }, updateData);
            return await this.repo.findOneBy({ id: userId, isDeleted: false });
        } catch (error) {
            throw new InternalServerErrorException("Internal server error");
        }
        
    }

    async delete(userId: number) {
        const user = await this.repo.findOneBy({ id: userId, isDeleted: false });
        if (!user) {
            throw new NotFoundException("User not found");
        }

        const updateData: Partial<User> = {}
        updateData.isDeleted = true;

        try {
            await this.repo.update({ id: userId }, updateData);
        } catch (error) {
            throw new InternalServerErrorException("Internal server error");
        }
    }

    // --- User Validation ---
    async validate(email: string, password: string) {
        const user = await this.repo.findOneBy({ email: email, isDeleted: false });
        if (!user) {
            throw new NotFoundException("User not found");
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            throw new UnauthorizedException("Invalid credentials");
        }

        return user;
    }

    // --- Fetch Functions ---
    async findByEmail(email: string) {
        const user = await this.repo.findOneBy({ email: email, isDeleted: false });
        if (!user) {
            throw new NotFoundException("User not found");
        }

        return user;
    }

    async findByPk(userId: number) {
        const user = await this.repo.findOneBy({ id: userId, isDeleted: false });
        if (!user) {
            throw new NotFoundException("User not found");
        }

        return user;
    }

    async findAll(name: string | undefined) {
        let users: User[];
        
        if (name) {
            users = await this.repo.findBy({ name: name, isDeleted: false });
        } else {
            users = await this.repo.findBy({ isDeleted: false }); // Get all users
        }

        if (!users) {
            throw new NotFoundException("No users found");
        }

        return users;
    }
}
export default UserService;