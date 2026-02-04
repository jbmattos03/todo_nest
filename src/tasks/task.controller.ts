import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, UseGuards } from "@nestjs/common";
import TaskService from "./task.service";
import CreateTaskDto from "./dto/create-task.dto";
import { JwtAuthGuard } from "src/auth/guards/jwt-auth.guard";
import { GetUser } from "src/auth/decorators/get-user.decorator";
import UpdateTaskDto from "./dto/update-task.dto";

@Controller("tasks")
class TaskController {
    constructor(
        private readonly taskService: TaskService,
    ) {}

    @Post()
    @UseGuards(JwtAuthGuard)
    async create(@GetUser("id") userId: number, @Body() dto: CreateTaskDto) {
        return await this.taskService.create(userId, dto.name, dto.description);
    }

    @Put(":id")
    @UseGuards(JwtAuthGuard)
    @HttpCode(201)
    async update(@Param("id") taskId: number, @Body() dto: UpdateTaskDto) {
        return await this.taskService.update(taskId, dto.name, dto.description, dto.status);
    }

    @Delete(":id")
    @UseGuards(JwtAuthGuard)
    @HttpCode(204)
    async delete(@Param("id") taskId: number) {
        await this.taskService.delete(taskId);
    }

    @Get()
    @UseGuards(JwtAuthGuard)
    async findAllTasksByUser(@GetUser("id") userId: number) {
        return await this.taskService.findAllTasksByUser(userId);
    }
}
export default TaskController;