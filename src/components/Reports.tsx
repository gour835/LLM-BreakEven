'use client'
import { useEffect } from "react"

export default function Reports({ id }: { id: string }) {
    useEffect(()=>{
        async function clearLocalStorage(){
            localStorage.removeItem(`intakeLines-${id}`);
        }
        clearLocalStorage();
    },[id])
    return (
        <div>reports</div>
    )
}
