import { Request, Response } from "express";
import { CreateServiceServices } from "../../services/service/CreateServiceServices";

class CreateServiceController{
    async handle(req: Request, res: Response){
        const {name, description, price} = req.body;
        
        
        if(!req.file){
            throw new Error("A imagem do servico e obrigatorio"); 
        }

        const createService = new CreateServiceServices();

        
        //const {originalname, filename: banner} = req.file

        const service = await createService.execute({
            name: name,
            description: description,
            price: parseInt(price),
            imageBuffer: req.file.buffer,
            imageName: req.file.originalname,
            
        });

        res.json(service)
    }
}

export {CreateServiceController}