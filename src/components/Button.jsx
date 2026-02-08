// import { useContext } from "react";
// import { ThemeContext } from "../hooks/useTheme.jsx";  // we can't we export the context directly because we want to hide the implementation details of the context
// import { useTheme } from "../hooks/useTheme.jsx";
/**
 * @param children
 * @param {"primary" | "secondary" | "danger"} variant
 * @returns 
 */

// export function Button({children,variant="primary",...props}) { //Note 1


//             //using the useContent hook to access the context value  
//     // const {theme} = useContext(ThemeContext)   // we can use the context here in the Button component by useContext hook
//     // return <button>{theme}</button>
//             // we can also use the custom hook useTheme to access the context value more easily (look the hook file useTheme.jsx)
//     const {theme} = useTheme()
//     const className = ["btn", `btn-${variant}`, props.className].filter(Boolean).join(" ")
//     const sharedProps = {
//         ...props,
//         className,
//         "data-bs-theme": theme
//     }

//     if(props.href){ // si dans props on a une propriete href on rend un lien
//         return <a {...sharedProps}>
//             {children}
//         </a>
//     }
    
    
//     return <button {...sharedProps}>
//         {children}
//     </button>
// }

export function Button({variant,...props}) {
    const newProps = {
        ...props,
        className: `btn btn-${variant}`
    }
    if(props.href){
        return <a {...newProps}/>
    }
    return <button {...newProps}/>
}

/*
:
- `...props` dans les paramètres est l'opérateur REST : il collecte les propriétés restantes dans un objet `props`.
- `{...props}` en JSX est le SPREAD d'objet : il répartit les paires clé/valeur de l'objet comme attributs HTML (id, href, disabled...).
- Cela ne transforme pas l'objet en tableau.
- Pour étaler un tableau, on utilise le spread d'array : `const newArr = [...arr]`.
*/
