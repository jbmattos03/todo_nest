export default () => ({
    app: {
        jwtSecret: process.env.JWT_SECRET,
        logLevel: process.env.LOG_LEVEL,
        nodeEnv: process.env.NODE_ENV,
        port: parseInt(process.env.PORT ?? "3000", 10),
    }
});