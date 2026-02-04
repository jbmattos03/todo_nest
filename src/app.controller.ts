import { Controller, Get } from "@nestjs/common";

@Controller()
class AppController {
    @Get("/")
    async greeting() {
        return "Todo API is running";
    }
}
export default AppController;