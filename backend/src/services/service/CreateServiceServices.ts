import prismaClient from "../../prisma/index";
import cloudinary from "../../config/cloudinary";
import { Readable } from "stream";


interface CreateServiceProps{
    name: string;
    description: string;
    price: number;
    imageBuffer: Buffer;
    imageName: string;
}

class CreateServiceServices{
    async execute({name,description, price,  imageBuffer, imageName}: CreateServiceProps){
                
        
        let bannerUrl = "";

        try{
            const result = await new Promise<any>((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream({
                    folder: "services",
                    resource_type: "image",
                    public_id: `${Date.now()}-${imageName.split(".")[0]}`, 
                }, (error, result) => {
                    if(error) reject(error);
                        else resolve(result);
                });

                const bufferStream = Readable.from(imageBuffer)
                bufferStream.pipe(uploadStream);
            });

            //console.log(result);
            bannerUrl = result.secure_url;
            
        }catch(error){
            console.log(error);
            throw new Error("Erro ao fazer o upload a imagem!");
        }

        const service = await prismaClient.service.create({
            data:{
                name: name,
                description: description,
                price: price,
                banner: bannerUrl,
            },
            select:{
                id: true,
                name: true,
                description: true,
                banner: true,
                createAt: true,
            }
        })
        
        return service;
    }
}
export {CreateServiceServices}