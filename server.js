import express from "express";
import dotenv from "dotenv";
import {serve} from "inngest/express";
import {inngest} from "./inngest-client.js";
dotenv.config();
import {greetingFunction, aiFunction} from "./functions.js";


const app = express();
app.use(express.json());

app.use(
    "/api/inngest",
    serve({
        client: inngest,
        functions: [greetingFunction, aiFunction],
        })
    
)

app.get("/", (req, res) => {
    res.send("Hello, World!");
    
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});
