import express, {NextFunction, Request, Response} from 'express'
import cors from 'cors'
import "dotenv/config"
import { router } from './routes';
import multer from "multer";



const app = express();
app.use(express.json());//JSON
const upload = multer();
app.post("/order/item", upload.none(), (req, res) => {
  console.log(req.body);
});

app.use(cors());
app.use(router);


app.use((error: Error, _:Request, res: Response, next: NextFunction) => {

    if(error instanceof Error){
        return res.status(400).json({
            error: error.message
        });
    }
    return res.status(500).json({
        error: "Internal server error"
    });
})

const PORT = 3333;

app.listen(PORT, () => {
    console.log("Servidor rodando na porta " + PORT);
})

