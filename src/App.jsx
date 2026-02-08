import { useHashNavigation } from "./hooks/useHashNavigation.js";
import { Home } from "./pages/Home" ;
import { Contact } from "./pages/Contact" ;
// import  Single  from "./pages/Single" ;  // no  nees bc we use lazy
import { NotFaound } from "./pages/NotFound";
import { Header } from "./components/Header.jsx";
import {ErrorBoundary} from "react-error-boundary";
import { Alert } from "./components/Alert";
import { lazy } from 'react';
import { Suspense } from 'react';
import { ThemeContextProvider } from "./hooks/useTheme"; // note 5



// 1 un hook personaliser qui renvoie un objet avec la page courante / page est une chaine de caractere representant le hash courant
// 2 {/* creation de systeme de navigation*/} {/* ou changelent de hash   */} header is know in charge of navigation

/*  note-3
  The <ErrorBoundary> component from the react-error-boundary library works 
  by catching JavaScript errors that occur in its child components and displaying a fallback UI 
  instead of crashing the whole application. In your code

  The FallbackComponent prop should be a React component 
  (not a function or string) that will be rendered if an error occurs 
  in any of the children (pageContent in your case)

  The component passed to FallbackComponent 
  (here, PageError) will receive the error object as a prop, 
  so you can display error details to the user
*/ 

function App() {
  const {page,param} = useHashNavigation() // 1
  const pageContent = GetPageContent({page,param})

  return (
        <>
          

          <Header page={page} /> {/* 2*/}

          {/* <ThemeContextProvider> */} {/* we move it to main.jsx */}  
            {/* note 4 */}  
            <div className="container my-3">  
              <ErrorBoundary FallbackComponent={PageError}> {/* note-3 */}
                {pageContent}
              </ErrorBoundary>
            </div>
          {/* </ThemeContextProvider> */}
        </>
        
  );
}

function PageError({error}) {
  return <Alert type="danger">{error.toString()}</Alert>
}

function GetPageContent({page,param}) {
  if(page === 'home'){
    return <Home/>
  }
  if(page === 'contact'){
    return <Contact/>
  }
  if(page === 'post'){
    const SingleLazy = lazy(()=>import('./pages/Single.jsx'))  // note_2
    return <Suspense fallback={<div>Chargement des composants en cours</div>}>
      <SingleLazy postId={param}/> 
    </Suspense>
    // return <Single param={param}/>  

    
  }
  return <NotFaound page={page}/>
}

export default App


/*
  LAZY : dire au composant parent je ne suis encore pret
  on doit entourer ce composant par 
    <Suspence> 
      <SingleLazy postId={param}/> 
    </Suspence>
  
*/ 
/*
  without lazy and sumulating a sloow connection 
  the single fails to load compleatly
  but lazy wait everything to loead

  ===> charger un composant de maniere asyncrone
    seperer un partie de notre arbre js 
*/ 
/*
  note_2 we create a component by importing a module 
  the module imported must be exported default (single in this case)
*/ 



