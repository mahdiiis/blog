import { useState } from "react";
/**
 * 
 * @param {boolean} initial 
 */

export function useToggle(initial=false) {  //{/* 1 */}  //---
    const [state,setState] = useState(initial) 
    const toggle = ()=>setState(v=>!v)
    return [state,toggle]
}