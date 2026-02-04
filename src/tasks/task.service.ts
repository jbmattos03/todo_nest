import { Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import Task, { TaskStatus } from "./task.entity";

@Injectable()
class TaskService {
    constructor(
        @InjectRepository(Task)
        private readonly repo: Repository<Task>
    ) {}

    // --- CRUD ---
    async create(userId: number, name: string, description?: string | undefined) {
        const task = this.repo.create({ 
            name: name, 
            description: description ? description : "", 
            userId: userId
        });

        try {
            return await this.repo.save(task);
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }

    async update(taskId: number, name?: string | undefined, description?: string | undefined, status?: TaskStatus | undefined) {
        const task = await this.repo.findOneBy({ id: taskId, isDeleted: false });
        if (!task) {
            throw new NotFoundException("Task not found");
        }

        const updateData: Partial<Task> = {}
        if (name) {
            updateData.name = name;
        }
        if (description) {
            updateData.description = description;
        }
        if (status) {
            updateData.status = status;
        }

        if (Object.keys(updateData).length === 0) {
            throw new InternalServerErrorException("No data provided for update");
        }

        try {
            await this.repo.update({ id: taskId, isDeleted: false }, updateData);
            return await this.repo.findOneBy({ id: taskId, isDeleted: false })
        } catch (error) {
            throw new InternalServerErrorException("Internal server error");
        }
    }

    async delete(taskId: number) {
        const task = await this.repo.findOneBy({ id: taskId, isDeleted: false });
        if (!task) {
            throw new NotFoundException("Task not found");
        }

        const updateData: Partial<Task> = {};
        updateData.isDeleted = true;

        try {
            await this.repo.update({ id: taskId, isDeleted: false }, updateData);
        } catch (error) {
            throw new InternalServerErrorException("Internal server error");
        }
    }

    // --- Fetch Functions ---
    async findAllTasksByUser(userId: number) {
        const tasks = await this.repo.findBy({ userId: userId, isDeleted: false });
        if (tasks.length === 0) {
            throw new NotFoundException("No tasks found");
        }

        return tasks;
    }

    async findByPk(taskId: number) {
        const task = await this.repo.findOneBy({ id: taskId });
        if (!task) {
            throw new NotFoundException("Task not found");
        }

        return task;
    }
}
export default TaskService;