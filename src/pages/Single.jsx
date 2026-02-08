import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useFetch } from "../hooks/useFetch.js";
import { Spinner } from "../components/Spinner.jsx";
import { Alert } from "../components/Alert.jsx";
import { Button } from "../components/Button.jsx";
import { useToggle } from "../hooks/useToggle.js";
import { EditPostModal } from "./Single/EditPostModal.jsx";
import { Modal } from "../components/Modal.jsx";  // elemnt dialogue natif du navigateur 

export default function Single ({postId}) {
        const {data:post,loading,errors,setData} = useFetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)

        // useDocumentTitle(post ? post.title : 'Loading...')
        useDocumentTitle(post ?.title) // note 1

        const [isEditing, toggleEditing] = useToggle(false)
        
            // simulatin an error (using error boundaries)
        // throw new Error();
        // lll

        const handleSave = (data)=>{
            setData({
                ...post,
                ...data
            })
            toggleEditing()
        }

        return <>
            {loading && <Spinner/>}
            {errors && <Alert type="danger">{errors.toString()}</Alert>}
            {post && <div className="w-75 mx-auto">
                <h1 className="mb-3">{post.title}</h1>
                <img className="img-fluid img-thumbnail my-3" src={`https://picsum.photos/id/${post.id}/800/600`} />
                <p>{post.body}</p>
                {isEditing && <EditPostModal 
                    post={post} 
                    onClose={toggleEditing}
                    onSave={handleSave}
                />} 
                <Button variant="secondary" onClick={toggleEditing}>Editer l'article</Button>
                <p>
                    <a href={`#post:${post.id + 1}`}>Article suivant</a>
                </p>
            </div>}
        </>  
}

/*
    note 1
    In summary, the error is due to accessing post.title too early before data load; that is common in asynchronous data fetching in React and requires safe checks like optional chaining or conditionals to avoid runtime errors
    Explanation of optional chaining (?.):
        This operator allows safely accessing nested object properties.
        If the object before ?. is null or undefined, it stops and returns undefined instead of throwing an error.
    In summary, the code only attempts to set the document title once post is available, and if post is not yet defined (during loading), it will safely pass undefined instead of causing a crash. This is a recommended practice when working with async data in React components
*/


