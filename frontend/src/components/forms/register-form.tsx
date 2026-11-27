"use client"

import { Card, CardHeader, CardTitle, CardContent } from "../ui/card"
import { Label } from "../ui/label";
import { Button } from "@base-ui/react";
import Link from "next/link";
import { useActionState, useEffect } from "react";
import { registerAction } from "@/actions/auth";
import { useRouter } from "next/navigation";


export function RegisterForm(){
    const [state, formAction, isPending] = useActionState(registerAction, null);

    const router = useRouter();

    useEffect(() => {
        if (state?.success && state?.redirectTo){
            router.replace(state.redirectTo);
        }
    }, [state, router]);

    return(
        <Card className="mx-auto w-full max-w-md border border-white/80 bg-white/95 shadow-2xl shadow-slate-300/50 backdrop-blur">
            <CardHeader>
                <CardTitle className="text-center text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
                     Graceland <span className="text-cyan-700">Lavandaria</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form className="space-y-4" action={formAction}>
                    <div className="space-y-2">
                        <Label htmlFor="name" className="font-medium text-slate-700">Nome</Label>
                    <input 
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Digite seu nome"
                    required
                    minLength={3}
                    className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:bg-white"
                    />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email" className="font-medium text-slate-700">Email</Label>
                    <input 
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Digite seu email..."
                    required
                    
                    className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:bg-white"
                    />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password" className="font-medium text-slate-700">Senha</Label>
                    <input 
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Digite sua senha"
                    required
                    minLength={8}
                    className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:bg-white"
                    />
                    </div>
                    <Button type="submit" className="h-11 w-full bg-cyan-700 font-semibold text-white shadow-md shadow-cyan-900/15 hover:bg-cyan-800">
                        {isPending ? "Criando conta..." : "Criar conta"}
                    </Button>
                    <p className="text-center text-sm text-slate-500">
                        Já tem uma conta?{" "}
                        <Link href="/login" className="font-semibold text-cyan-700 hover:text-cyan-900">Faça o login</Link>
                    </p>
                </form>
            </CardContent>
        </Card>
    );
}