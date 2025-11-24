import express, { Request, Response } from 'express';
import cors from 'cors';

// Add type definitions for Express request and response objects
type RequestHandler = (req: Request, res: Response) => void;

const app = express();
app.use(cors());

app.get("/message", (_req: Request, res: Response) => {
    res.json({
        message: "Hello Cruel World!"
    })
});

const PORT = process.env.PORT || 3232;

app.listen(PORT, () => console.log("Server running on port: " + PORT));