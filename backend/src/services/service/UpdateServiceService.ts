import prismaClient from "../../prisma/index";
import cloudinary from "../../config/cloudinary";
import { Readable } from "stream";
interface Props { service_id: string; name?: string; description?: string; price?: number; imageBuffer?: Buffer; imageName?: string; }
class UpdateServiceService {
  async execute({ service_id, name, description, price, imageBuffer, imageName }: Props) {
    const existing = await prismaClient.service.findUnique({ where: { id: service_id } });
    if (!existing) throw new Error("Serviço não encontrado.");
    let banner: string | undefined;
    if (imageBuffer && imageName) {
      const result = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder: "services", resource_type: "image", public_id: `${Date.now()}-${imageName.split(".")[0]}` }, (error, uploaded) => error ? reject(error) : resolve(uploaded));
        Readable.from(imageBuffer).pipe(stream);
      });
      banner = result.secure_url;
    }
    return prismaClient.service.update({
      where: { id: service_id },
      data: { ...(name ? { name: name.trim() } : {}), ...(description ? { description: description.trim() } : {}), ...(price !== undefined ? { price } : {}), ...(banner ? { banner } : {}) },
      select: { id: true, name: true, description: true, price: true, banner: true, disable: true, createAt: true, updateAt: true },
    });
  }
}
export { UpdateServiceService };
