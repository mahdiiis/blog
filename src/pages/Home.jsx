import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useFetch } from "../hooks/useFetch.js";
import { Spinner } from "../components/Spinner";
import { Alert } from "../components/Alert";
import { Card } from "../components/Card";
// import { ThemeContext } from "../hooks/useTheme";
// import { useContext } from "react";
import { useTheme } from "../hooks/useTheme.jsx";

export function Home () {
    useDocumentTitle("Mon blog")
    const {data,loading,errors} = useFetch("https://jsonplaceholder.typicode.com/posts?_limit=10")
    return <>
        <h1 className="mb-3">Bienvenue sur mon blog</h1>
        {/* <ThemeContext.Provider value="dark"> */} 
        <ThemeSwitcher/>  {/* note 1 // button to toggle theme  */} 
            <div className="row mb-3">
                {loading && <Spinner/>}
                {errors && <Alert type="danger">{errors.toString()}</Alert>}
                {data && <div className="row g-3">
                    {data.map((post)=>(<div key={post.id} className="col-12 col-md-4">
                        {<Card 
                            image={`https://picsum.photos/id/${post.id}/280/188`}
                            title={post.title}
                            description={post.body}
                            href={`#post:${post.id}`}
                            buttonLabel="Voir l'article"
                        />}
                    </div>))}
                </div>}
            </div>
        {/* </ThemeContext.Provider> */}
    </>        
}

function ThemeSwitcher() { // note 1
    // const {toggleTheme} = useContext(ThemeContext)   //using useContext hook
    const {toggleTheme} = useTheme()                    // using custom hook useTheme
    return <button onClick={toggleTheme}>Changer de theme</button>
}





/* note 1
    button to toggle theme so we used the context here to bging the toggleTheme function that we defined in the provider
    we can use the useContext hook to access the context value 
    or
    we can use the custom hook useTheme to access the context value more easily
*/


/*
    attend une valeur qui va etre notre contexte (ici le theme light ou dark)
    all the components inside this provider will be able to access the theme value (dark in this case) ==>override the default value 'light' defined in createContext
    we just tested here the provider but we will move it to App.jsx to make it global for all the application
*/

