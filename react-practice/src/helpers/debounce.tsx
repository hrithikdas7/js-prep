import { useEffect, useState } from "react"


export const usedebounce = (val: string, delay: number) => {
    const [input, setInput] = useState(val)

    useEffect(() => {
        let timer = setTimeout(() => setInput(val), delay)

        return () => clearTimeout(timer)

    }, [val, delay])

    return input


}


function debounce <T extends (...args: any[]) => void> (fn :T, delay: number) {

    let timer : ReturnType <typeof setTimeout>
    return function (...args : any[]) {
        clearTimeout(timer)
        timer = setTimeout(() => fn(...args), delay)
    }

}