"use client";

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus, Upload } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select";
import { createServiceAction } from "@/actions/services";
import { useRouter } from "next/navigation";
import Image from "next/image";



export function ServiceForm(){
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [priceValue, setPriceValue] = useState("");
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
   
function convertToCents(value: string): number{
    const numbers = value
    .replace(/\D/g, "");

    return Number(numbers);
}

async function handleCreateService(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);

        if(!imageFile){
            setIsLoading(false);
            return;
        }

        const formData = new FormData();

        const formElement = e.currentTarget;

        const name = (formElement.elements.namedItem("name") as HTMLInputElement)
        ?.value;
        const description = (
            formElement.elements.namedItem("description") as HTMLInputElement
        )?.value;
        const priceInCents = convertToCents(priceValue);

        formData.append("name", name);
        formData.append("description", description);
        formData.append("price", priceInCents.toString());
        formData.append("file", imageFile);

        //const formData = new FormData(e.currentTarget);
        //formData.append("category_id", selectCategory);

        const result = await createServiceAction(formData);

        setIsLoading(false);

        if(result.success) {
            setOpen(false);
            //setIsLoading("");
            router.refresh();
            return;
        }else{
            console.log(result.error);
            alert(result.error);
            
        }
    }

    function formatToKZ(value: string){
        const numbers = value.replace(/\D/g, "");

        if(!numbers) return "";

        const amount = parseInt(numbers) / 100;

        return amount.toLocaleString("pt-PT", {
            style: "currency",
            currency: "AOA",
        });
    }

    function handlePriceChange(e: React.ChangeEvent<HTMLInputElement>){
        const formatted = formatToKZ(e.target.value);
        setPriceValue(formatted);
    }

    function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        return;
      }

      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };

      reader.readAsDataURL(file);
    }
  }

  function clearImage() {
    setImageFile(null);
    setImagePreview(null);
  }

    
    return(
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-brand-primary hover:bg-brand-primary font-semibold">
                    <Plus className="h-5 w-5 mr-2"/>
                    Novo Serviço
                </Button>
            </DialogTrigger>

            <DialogContent className="p-6 bg-app-card text-slate-800 max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>
                        Criar novo Serviço
                    </DialogTitle>
                    <DialogDescription>Criando novo serviço...</DialogDescription>
                </DialogHeader>

                <form className="space-y-4" onSubmit={handleCreateService}>
                    <div>
                        <Label htmlFor="name" className="mb-2">
                            Novo Serviço
                        </Label>
                        <Input id="name" name="name" required placeholder="Digite o nome do Serviço..." className="border-app-border bg-app-background text-slate-800"/>
                    </div>
                    <div>
                        <Label htmlFor="price" className="mb-2">
                            Preço
                        </Label>
                        <Input id="price" name="price" required placeholder="Ex: 35,00" className="border-app-border bg-app-background text-slate-800" value={priceValue} onChange={handlePriceChange}/>
                    </div>
                    <div>
                        <Label htmlFor="description" className="mb-2">
                            Descrição
                        </Label>
                        <Textarea id="description" name="description" required placeholder="Digite o nome do Servico..." className="border-app-border bg-app-background text-slate-800 min-h-[100px]"/>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="file" className="mb-2">
                            Imagem do Serviço
                        </Label>
                        {imagePreview ? (
                        <div className="relative w-full h-48 border rounded-lg overflow-hidden">
                        <Image
                        src={imagePreview}
                        alt="preview da imagem"
                        fill
                        className="object-cover z-10"
                        />

                        <Button type="button" variant="destructive" onClick={clearImage} className="absolute top-2 right-2 z-20">Excluir</Button>
                        </div>
                        ) : (
                <div className="border-2 border-dashed rounded-md p-8 flex flex-col items-center justify-center">
                <Upload className="h-8 w-8 mx-auto text-slate-500 mb-2" />
                <Label htmlFor="file">Clique para selecionar uma imagem</Label>
                <Input
                  id="file"
                  name="file"
                  type="file"
                  accept="image/jpeg,image/jpg,image/png"
                  onChange={handleImageChange}
                  required
                  className="hidden"
                />
              </div>
            )}
            </div>

                    <Button type="submit" disabled={isLoading} className="w-full bg-brand-primary text-white hover:bg-brand-primary">
                        {isLoading ? "Criando..." : "Criar Serviço"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}