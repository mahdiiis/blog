export function  activeClassIf(condition,className)  {
    // return `${className} ${condition ? 'active' : ''}`

    if(!condition){ 
        return className
    }
    // here we pass the first if so the return didn't block the execution and condition is true
    if(!className){
        return 'active'
    }
    return `${className} active`
}