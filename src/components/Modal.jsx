import { useRef,useEffect } from "react";
import { createPortal } from "react-dom";

export function Modal({children,onClose}) {
    
    const dialogRef = useRef(null)

    useEffect (()=>{
        dialogRef.current.showModal()  // . Think of dialogRef.current as a pointer to the DOM element, and showModal() is a method on that element .
    },[])

    const handleClose = (e)=>{  // renvois que la focntion handleClose when onCancel or onClose event is triggered
        e.preventDefault()
        onClose?.() // meme code (onClose && onClose())
    }

    // those 2 evente onCancel and onClose are native events of the dialog element the launch the handleClose function
    return createPortal(  // note 1
        <dialog 
                style={{width:'90vw',maxWidth:'600px'}}
                ref ={dialogRef} 
                onCancel ={handleClose} 
                onClose = {handleClose}>    
        {children}
    </dialog>,document.body
    )
}

/* note 1
En résumé, createPortal sert à rendre le <dialog> modal dans un endroit indépendant du DOM parent, ce qui facilite son affichage au-dessus du reste de la page sans affecter la structure ou les styles du parent.​

The second argument in createPortal(children, document.body) specifies where in the DOM the modal (or any portal content) should be rendered. 
Using document.body means the modal will be appended directly to the <body> element of your HTML page, outside of your main React app container.
*/ 