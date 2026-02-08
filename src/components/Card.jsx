import { Button } from "../components/Button.jsx";
/**
 * 
 * @param {string} image
 * @param {string} title
 * @param {string} description
 * @param {string} href
 * @param {string} buttonLabel
 * @returns {jsx.Element}
 */
export function Card({image, title, description, href, buttonLabel}) {
        const showButton = !!(href && buttonLabel) // !! force convertit une valeur en boolean
        return (
        <div className="card">
            {image && <img src={image} className="card-img-top" alt=""/>}
            <div className="card-body">
                {title && <h5 className="card-title">{title}</h5>}
                {description && <p className="card-text">{description}</p>}
                {showButton && <Button href={href} variant="primary">{buttonLabel}</Button>}
            </div>
        </div>)
}
