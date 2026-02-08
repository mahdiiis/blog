import { useState } from "react";
import { Modal } from "../../components/Modal.jsx"; 
import { Input } from "../../components/Input.jsx"; 
import { Button } from "../../components/Button.jsx"; 
import {Alert} from "../../components/Alert"

export function EditPostModal({post,onClose,onSave}) {
    const [error,setError] = useState(null)
    const [loading,setLoading] = useState(false)

    const handleSubmit = (e)=>{
        e.preventDefault()
        setError(null)
        setLoading(true)

        const data = new FormData(e.target) //FormData permettre de soumettre le formulaire
        fetch(`https://jsonplaceholder.typicode.com/posts/${post.id}`,{
            method : 'PUT',
            body :data
        })
            .then(r=>r.json())  
            .then(r=>{  // note 1
                onSave(Object.fromEntries(data.entries()))  // permet de tarnsfomer un formData sous forme d'object javascript
            })
            .catch((error)=>setError(error))
            .finally(()=>setLoading(false)) 
    }

    return <Modal onClick={onClose}>
        <h1>Editer l'article</h1>
        {error && <Alert type="danger">{error.toString()}</Alert>}
        <form onSubmit={handleSubmit} className="vstack gap-3"> 
            <Input name="title" label="Titre" defaultValue={post.title}/>
            <Input name="body" label="Contenu" type="textarea" defaultValue={post.body} />
            <div className="hstack gap-2 justify-content-end">
                <Button type="button" variant="secondary" onClick={onClose} disabled={loading}>Annuler</Button>
                <Button disabled={loading} type="submit" >Sauvegarder</Button>
            </div>
        </form>
    </Modal>
}


// then ==> lorsque on a des resultats 
// finally ==> whene finishing loading (if we get data or not )

/* note 1
    data.entries() gives you the form data the user submitted.
    r is the server response, which is not needed for updating your local state with user input.
*/