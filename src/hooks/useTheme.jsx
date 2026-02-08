import { createContext ,useState ,useContext } from 'react';

const ThemeContext = createContext({   //note 4  note 5 
    theme:'light',
    toggleTheme:()=>{}
}); // note 1

export function useTheme() {
    const {theme,toggleTheme}= useContext(ThemeContext)  //note 5 
    return {
        theme,
        toggleTheme,
        isLighy : theme === 'light',
        isDrak : theme === 'dark'
    }
}

export function ThemeContextProvider({children}) {
    const [theme, setTheme] = useState('light');
    const toggleTheme = ()=>{
        setTheme(theme === 'light' ? 'dark' : 'light')
    }
    return <ThemeContext.Provider value={{
        theme,
        toggleTheme
    }}>
        {children}
        </ThemeContext.Provider>
}

// we will use this context in the Button component to adapt its style according to the theme (light or dark)
// we will provide this context in the App component to make it available to all components in the tree
// we will create a custom hook useTheme to use this context more easily
// 


/*
    so 
    1. we create the context with createContext
    2.we go to Button.jsx to use the context
    3. we go to home.jsx to provide the context (it behaves like a global variable a component tree that wraps its children with ThemeContext.Provider)
    4. we will move the provider to App.jsx to make it global for all the application
    5. we will create a toggle button in App.jsx to switch between light and dark themes
    6. we will create a custom hook useTheme to use this context more easily
    7.we wraped the component tree with ThemeContextProvider in App.jsx to make the context available to all components
    8.so a have possibility to use the context in Home.jsx to create a button to toggle the theme
*/


/*    
        note 5
        we create a button to toggle the theme between light and dark
    we pass the theme value to the ThemeContext.Provider
    so all the components inside this provider will be able to access the theme value
    
*/

/*    note 1
    we create a context for theme (a l'interieur on peut mettre une valeur par défaut)
*/

/*    note 2
    by giving an obj as default value we define the shape of the context
    so when we use the context in a component we know that we will have an obj with theme and toggleTheme properties
    so we can use them directly without checking if they exist
    and we can change default not only inside the provider but also in the createContext whene we call it
*/

/* note 
    as we see in app.jsx we wrapped the component tree with ThemeContextProvider
    so all the components inside this provider will be able to access the theme value (light in this case)
    we can change the value of the theme by using the toggleTheme function defined in the provider (useContext hook that give access to the context value)
*/

/*  
    note 4
    if we pass an object directly to the value prop of the provider
    every time the provider re-renders a new object is created
    so all the components that consume the context(useContext) will re-render even if the theme value didn't change
    to avoid this we can memoize the value object with useMemo hook
    or we can put the context provider higher in the component tree (in main.jsx for example) bc main.jsx is rendered only once.
*/

/*
    note 5 
    ThemeContext is created to hold the theme state (light or dark) and a function to toggle it.
    ThemeContextProvider is a component that uses useState to manage the theme state and provides the theme and toggleTheme function to its children via ThemeContext.Provider.
    Any component wrapped inside ThemeContextProvider can access the theme and toggleTheme function using the useContext hook or a custom hook like useTheme.
    ==> so we use this personalized hook in Button.jsx and Home.jsx to access the theme context more easily. and to hide the implementation details of the context
    ===> so we don't use personalized hook (useTheme) If you change how it works, you must update ALL components
*/

/*
=============================================================
=============================================================
*/

// ## Context Provider and Re-renders

// **Context doesn't prevent re-renders of all children.** Instead:

// 1. **Components that DON'T consume the context** won't re-render when it changes
// 2. **Components that DO consume the context** (via `useTheme()` hook) WILL re-render

// **How it works:**
// - When `toggleTheme()` is called, `setTheme()` updates the state
// - Only components that call `useTheme()` and read the theme value will re-render
// - Components that don't use the context are unaffected

// **Example:**
// ```jsx
// <ThemeContextProvider>  {/* Has toggleTheme button inside */}
//   <Header /> {/* If it uses useTheme() → re-renders */}
//   <Home />   {/* If it doesn't use useTheme() → NOT re-rendered */}
// </ThemeContextProvider>
// ```

// **The optimization:** Context prevents unnecessary re-renders of components that don't need the theme, while only updating components that actually consume it. This is more efficient than prop drilling.


/*
=============================================================
=============================================================
*/

/*
    dans profiler on peut voir que quand on clique sur le bouton pour changer le theme
    seul le bouton est re-rendered (car il utilise le context)
    les autres composants ne sont pas re-rendered (car ils n'utilisent pas le context)
*/
/*
    but if we pass the context value to the div container as we did before in home.jsx
    every time we change the theme all the children of this div will be re-rendered
    even if they don't use the context bc just passing a new prop to a component causes it to re-render 
    so we have to be careful where we put the provider
*/

