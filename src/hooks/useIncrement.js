import { useState,useCallback } from "react";
// fonction useIncrement  => tab[compteur,fonction d'incrementation,fonction décrementation]

        // sending result in array then destruct
// export function useIncrement(initial = 0){
//     const [value,setValue] = useState(initial)
//     return [
//             value,
//             ()=>setValue(v=>v+1),
//             ()=>setValue(v=>v-1)
//         ]
// }    

        // sending result in obj then destruct
// export function useIncrement(initial = 0){
//     const [value,setValue] = useState(initial)
//     return {
//         count:value, 
//         // increment :()=>setValue((value)=>{
//         //     value = value+1
//         //     return value
//         // }),
//         increment :()=>setValue(v=>v+1),
//         decrement : ()=>setValue(v=>v-1)
//     }
// }   

        // recieving unitials in obj then destruct
    // Permet de créer un compteur avec valeur initiale, min et max optionnels.
    // Si min/max ne sont pas fournis, le compteur n'a pas de limite (grâce à Infinity).
    // Usage flexible : on peut limiter ou non l'incrémentation/décrémentation selon les besoins.
    //3️⃣ So the purpose isn’t logic — it’s performance and stability
            // ✅ useCallback = same function reference between renders
            // ❌ Not using it = new function each render → possible unnecessary re-renders

            // Your value check (v < max ? v + 1 : v) ensures correctness of state update,
            // but useCallback ensures React.memo / children don’t re-render every time.
export function useIncrement({
        base= 0,
        max=Infinity,
        min=-Infinity
                }){
        const [value,setValue] = useState(base)
        return {
                count : value,
                increment : useCallback(()=> setValue(v=> v<max ? v+1 : v),[max]),
                decrement : useCallback(()=> setValue(v=> v>min ? v-1 : v),[min])
        }
}
