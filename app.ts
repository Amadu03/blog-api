import { config } from "dotenv";
import Express, { type Request, type Response } from "express";
import  morgan  from "morgan";

const app = Express();
config();

app.use(morgan("dev"))
app.get("/", (req: Request, res: Response) => {
	res.send("hello world");
});


console.log(process.env.TOKEN);

export default app;
