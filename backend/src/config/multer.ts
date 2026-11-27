import multer from "multer";
//import crypto from 'crypto'
//import multer from 'multer'
//import {extname, resolve} from 'path'


//usar o memoryStorage para manter o arquivo e enviar diretamente para o cloudinary...
export default{
    storage: multer.memoryStorage(),
    limits:{
        fileSize: 5 * 1024 * 1024, // 5mb 
    },
    fileFilter: (req: any, file: Express.Multer.File, cb: any) => {
        const allowedMimes = ["image/jpeg", "image/jpg", "image/png"];

        if(allowedMimes.includes(file.mimetype)){
            cb(null, true)
        }else{
            cb(new Error("Formato de arquivo invalido, use apenas JPG, JPEG, PNG"))
        }

    }
}


//usar somente com multer
/*
export default{
    upload(folder: string){
        return{
            storage: multer.diskStorage({
                destination: resolve(__dirname, '..', '..', "tmp", folder),
                
                filename: (request, file, callback) =>{
                    const fileHash = crypto.randomBytes(16).toString("hex");
                    const originalName = file.originalname
                      .toLowerCase()
                        .replace(/\s+/g, "_")
                        .replace(/[()]/g, "")       // remove parênteses
                     .replace(/[^\w.-]/g, "");
                    
                    
                    const fileName = `${fileHash}-${originalName}`

                    return callback(null, fileName)
                }
            })
        }
    }
}*/