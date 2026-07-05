import express from "express";
import cors from "cors";

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174",
        "http://tanmayshirbhayye.tech:5174"
    ]
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

console.log("server is start");

app.get("/api/hello", (req, res) => {
    res.send("hello world");
})
const PORT = 3000;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`server is running on port ${PORT}`);
})

export default app;