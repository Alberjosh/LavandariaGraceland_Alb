"use client";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { deleteServiceAction } from "@/actions/services";
import { useRouter } from "next/navigation";

interface DeleteButtonProps {
  serviceId: string;
}

export function DeleteButtonService({ serviceId }: DeleteButtonProps) {
  const router = useRouter();

  async function handleDeleteService() {
    if (!window.confirm("Tem a certeza de que pretende excluir/arquivar este serviço?")) return;
    const result = await deleteServiceAction(serviceId);

    if (result.success) {
      router.refresh();
      return;
    }

    if (result.error !== "") {
      console.log(result);
    }
  }

  return (
    <Button onClick={handleDeleteService} variant="destructive">
      <Trash2 className="w-5 h-5" />
    </Button>
  );
}
