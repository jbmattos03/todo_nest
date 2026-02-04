import { Module } from "@nestjs/common";
import TaskService from "./task.service";
import TaskController from "./task.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import User from "src/users/user.entity";
import Task from "./task.entity";
import { AuthModule } from "src/auth/auth.module";

@Module({
    imports: [TypeOrmModule.forFeature([Task, User]), AuthModule],
    controllers: [TaskController],
    providers: [TaskService],
    
})
export default class TaskModule {};
