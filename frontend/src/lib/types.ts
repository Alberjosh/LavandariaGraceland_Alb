
export interface User{
    id: string;
    name: string;
    email: string;
    role: "ADMIN" | "CLIENT" | "STAFF";
    createAt: string;
}

export interface AuthResponse{
    id: string;
    name: string;
    email: string;
    role: "ADMIN" | "CLIENT" | "STAFF";
    token: string;
}




export interface Service {
    id: string;
    name: string;
    description: string;
    banner: string;
    price: number;
    disable: boolean;
    createAt: string;
    updateAt: string;
}

export interface ItemOrderServices {
    id: string;
    amount: number;
    service:{
        id: string;
        name: string;
        price: number;
        description: string;
        banner: string;
    };
}


export interface Order{
    id: string;
    name?: string;
    status: boolean;
    observation: string;
    draft: boolean;
    createAt: string;
    dataEntrega?: string | null;
    payments?: {
        id: string;
        methodPay: string;
        status: string;
        amount: number;
        createAt: string;
    }[];
    itemOrderServices?: ItemOrderServices[];
}

export interface Payments{
    id: string;
    methodPay: string;
    status: string;
    amount: number;
    orderservice_id: string;
    createAt: string;
    orderservice?: {
        id: string;
        name: string;
        observation?: string;
    };
}