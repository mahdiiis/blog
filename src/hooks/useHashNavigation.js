import { useState, useEffect } from "react";

// note1 
/*
    useEffect(..., []) ajoute le listener une seule fois au montage et return () => window.removeEventListener(...) le retire au démontage.
    Tant que App est monté, le même handler répond à chaque changement de hash (il n’est pas recréé à chaque événement).
    Si l’effet a des dépendances qui changent, React exécute la cleanup puis ré-exécute l’effet (donc removal + re-add).
    En dev avec StrictMode, React peut monter/démonter deux fois (comportement d’auto-test), ce qui produit des add/remove supplémentaires au démarrage seulement.
*/
    

/**
 * Custom hook to manage URL hash navigation
 * Returns current page based on location.hash
 * @returns {Object} { page: string } - Current page name (lowercase, without #)
 */
export function useHashNavigation() {
  // 1 - Initialize state with current hash
    const [hash, setHash] = useState(location.hash);

  // 2 - Add event listener on mount, remove on unmount
    useEffect(() => {
        const handleHashChange = () => {
        setHash(location.hash);
        };

    window.addEventListener("hashchange", handleHashChange);

    // Cleanup function: remove listener on unmount
    return () => {
        window.removeEventListener("hashchange", handleHashChange);
    };
  }, []); // Empty dependency array = run once on mount

  const cleanedHash = hash.replaceAll("#", "").toLowerCase()

  // Return page name (hash without # and lowercase, default to 'home')
    return {
        page: cleanedHash ? cleanedHash.split(":")[0] : "home", 
        param : cleanedHash.split(':')[1] 
        // page: hash ? hash.replaceAll("#", "").toLowerCase() : "home"
    };

  //   cleanedHash  ? ()=>{
  //   const parts = cleanedHash.split(":");
  //   return{
  //     page: parts[0],
  //     param:parts[1]
  //   }
  // } : ()=>{
  //   return {
  //     page : "Home",
  //     param : null
  //   }
  // }
}