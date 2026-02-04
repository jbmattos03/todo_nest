import { JoinColumn, Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import User from "src/users/user.entity";

enum TaskStatus {
    completed = "Completed",
    inProgress = "In Progress",
    notStarted = "Not Started"
}

@Entity()
class Task {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column("text", { nullable: true })
    description: string | undefined; // Optional attribute

    @Column({ default: TaskStatus.notStarted })
    status: TaskStatus;

    // Soft delete
    @Column("boolean", { default: false })
    isDeleted: boolean;

    // Foreign key definition
    @ManyToOne(() => User, (user) => user.tasks)
    @JoinColumn()
    user: User;

    @Column({ nullable: true })
    userId: number; 

    // CreatedAt and updatedAt
    @Column({ default: () => "NOW()" })
    createdAt: Date

    @Column({ default: () => "NOW()" })
    updatedAt: Date
}
export default Task;
export { TaskStatus };