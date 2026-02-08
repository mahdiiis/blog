import { useState,useEffect } from "react";
import { useRefSync } from "../hooks/useRefSync"; // maintenir cette ref a la derniere valeur(a chaque rendu)


// note 2
const emptyObject = {}; // min 33

/**
 * 
 * @param {string} url 
 * @param {FetchEventInit} option 
 */
export function useFetch(url,options={emptyObject} ) {
    const [loading,setLoading] = useState(true)
    const [data,setData] = useState(null)
    const [errors,setErrors] = useState(null)

    const optionRef = useRefSync(options);
    
    // des que le composant est chargé je vais lancer le chargement 
    useEffect(()=>{
        fetch(url,{
            ...optionRef.current,
            // ...options,
            headers: {
                'Accept': 'application/json; charset=UTF-8',
                ...optionRef.current?.headers,
                // ...options?.headers
            }
        }).then(r=>r.json()).then(data=>{
            setData(data)
        }).catch((e)=>{
            setErrors(e)
        }).finally(()=>{
            setLoading(false)
        })
    },[url]);// note 1 2
    return {
        loading,data,errors,setData
    }
}


/*
    note 1
    Why no re-render happens:
URL dependency : useFetch likely has a dependency array like [url]
URL structure stays the same : Even if postId changes, the URL string might be identical in structure
No dependency update : If the dependency doesn't change, the effect doesn't re-run
*/



/*
    setting options as empty object couses multiple requests becouse each time the component re-renders a new object is created(a loop of requests)
    so to avoid that we can make a const obj  (const emptyObject = {}) and give it as default value to options param
    so the reference of options will be the same in each render 
    but if we want to give custom options we will have the same problem again because each time a new object is created in the parent component

    or 

    we can use useRefSync custom hook to keep the same reference of options object across renders
*/
/*
    note 2/ for me if i use options only i get no error but in network i get multiple request for same postId change 
    Why including options in dependency array can cause multiple requests:
Options object identity : In JavaScript, objects are reference types. Even if the contents of the options object are the same, creating a new object (e.g., via an inline object literal) results in a new reference.
Effect re-execution : When options is included in the dependency array, every time the component re-renders and a new options object is created, React sees it as a change in dependencies. This causes the useEffect to re-execute, leading to multiple fetch requests.
Solution - useRefSync : To avoid this, useRefSync can be used to maintain a stable reference to the options object across renders, preventing unnecessary effect executions.
*/
