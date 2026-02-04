import { IsString, IsOptional } from "class-validator";
import { TaskStatus } from "../task.entity";

class UpdateTaskDto {
    @IsString()
    @IsOptional()
    name?: string | undefined;

    @IsString()
    @IsOptional()
    description?: string | undefined;

    @IsString()
    @IsOptional()
    status?: TaskStatus | undefined;
}
export default UpdateTaskDto;