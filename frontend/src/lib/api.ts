//console.log("API_URL:", process.env.NEXT_PUBLIC_API_URL)

export function getApiUrl() {
   return  process.env.NEXT_PUBLIC_API_URL!;
}

const baseUrl = getApiUrl();

interface FetchOptions extends RequestInit{
    token?: string;
    cache?: "force-cache" | "no-store";

    next?: {
        revalidate?: false | 0 | number;
        tags?: string[];
    };
}




export async function apiClient<T>(
  endpoint: string, 
  options: FetchOptions = {}
): Promise<T> {
    const { token, ...fetchOptions } = options;

    const headers: Record<string, string> = {
        ...(fetchOptions.headers as Record<string, string>),
    };


    if(token){
        headers["Authorization"] = `Bearer ${token}`;
    }

    if(!(fetchOptions.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${baseUrl}${endpoint}`, {
        ...fetchOptions,
        headers,
    })

    if(!response.ok){
        const error = await response.json().catch(() => ({
            error: "Erro HTTP: " + response.status,
        }));

        throw new Error(error.error || "Erro requisicao");
        
    }

    return response.json();
}

