import { useId } from "react"

// /**
//  * @param {string} placeholder
//  * @param {string} value 
//  * @param {(s:string)=>void} onChange 
//  * @returns 
//  */
// export function Input({placeholder,value,onChange,label,type}){
//     const id = useId()
//     return <div>
//         <label htmlFor={id}>{label}</label>
//         <input 
//             id={id} 
//             // type={`${ type ? type : "text" }`}
//             type={type}
//             className="form-control m-2"
//             value={value}
//             onChange={(e)=>onChange(e.target.value)}
//             placeholder={placeholder}
//             />
//     </div>
// }

export function Input({type,label,...props}) {
    const id = useId()
    const InputComponent = type === 'textarea' ? 'textarea': 'input';
    return <div>
        {label && <label htmlFor={id} className="form-label">{label}</label>}
        <InputComponent 
            className="form-control" 
            id={id} 
            {...props}
        />
    </div>
}