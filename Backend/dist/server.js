//{auth-->Oauth-->profile-->items-->YourItems}-->Style by AI Tool,Because these feature i have build in my past project also 
// {Massage--->Location-->pament-->Order}--its styling i will do mySelf
import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import connectDB from './Config/db.js';
import authRouter from "./router/auth.router.js";
import profileRoute from "./router/profile.router.js";
import itemsRouter from "./router/items.router.js";
import cors from "cors";
const app = express();
app.use(cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use("/auth/api", authRouter);
app.use("/api", profileRoute);
app.use("/api", itemsRouter);
app.get('/', (req, res) => {
    res.send('server running!');
});
app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});
const startServer = async () => {
    await connectDB();
    const port = Number(process.env.PORT || 3000);
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
};
startServer().catch((error) => {
    console.error('Failed to start server:', error);
    process.exitCode = 1;
});
//# sourceMappingURL=server.js.map