import * as path from "path";

// Create factory for Type ORM connection options
function createTypeOrmOptions(db: {
    host: string;
    port: number;
    username: string;
    password: string;
    name: string;
}) {
    return {
        type: "mariadb",
        host: db.host,
        port: db.port,
        username: db.username,
        password: db.password, 
        database: db.name,
        entities: [path.resolve(__dirname, "..", "**", "*.entity{.ts,.js}")],
        synchronize: true,
        timezone: "-03:00",
    } as import("typeorm").ConnectOptions;
}
export { createTypeOrmOptions };