// Database connection configuration factory
export default () => {
    const isTest = (process.env.NODE_ENV ?? "").toLowerCase() === "test";

    const host = isTest ? process.env.TEST_DB_HOST : process.env.DB_HOST;
    const port = isTest ? process.env.TEST_DB_PORT : process.env.DB_PORT;
    const name = isTest ? process.env.TEST_DB_NAME : process.env.DB_NAME;
    const username = isTest ? process.env.TEST_DB_USER : process.env.DB_USER;
    const password = isTest ? process.env.TEST_DB_PASSWORD : process.env.DB_PASSWORD;

    return {
        database: {
            host: host || "localhost",
            port: parseInt(port || "3306", 10),

            // The following attributes are mandatory
            name: name,
            username: username,
            password: password,
        }
    }
    
};