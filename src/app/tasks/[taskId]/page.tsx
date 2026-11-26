import { useParams, useSearchParams } from "next/navigation"


// const params = useParams()
// const searchParams = useSearchParams()

export default function page({
    params,
    searchParams,
}: {
    params: Promise<{ taskId: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
    }) {
    
    
    
    
}