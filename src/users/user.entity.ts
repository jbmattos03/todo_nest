import { PrimaryGeneratedColumn, Column, OneToMany, Entity, BaseEntity } from "typeorm";
import Task from "src/tasks/task.entity";

@Entity()
class User extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    // Soft delete
    @Column("boolean", { default: false })
    isDeleted: boolean;

    // Relationship with Task
    @OneToMany(() => Task, tasks => tasks.user)
    tasks: Task[]

    // CreatedAt and updatedAt
    @Column({ default: () => "NOW()" })
    createdAt: Date

    @Column({ default: () => "NOW()" })
    updatedAt: Date
}
export default User;