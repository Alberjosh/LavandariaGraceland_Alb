import { RegisterForm } from "@/components/forms/register-form";
import { getUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Register(){

    
        const user = await getUser()
    
        if(user){
            redirect("/dashboard");
        }
    

    return(
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-cyan-50 to-sky-100 px-4 py-10">
            <div className="relative z-10 w-full"><RegisterForm/></div>
        </div>
    )
}