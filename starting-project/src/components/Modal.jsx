import { useNavigate } from "react-router-dom"; 
import classes from "./Modal.module.css"; 

//  Es una function children de la clase de PostsList 
function Modal({children}){
    const navigate = useNavigate();
    
    function closeHandler(){
        navigate('..'); 
    }; 

    return(
        <>
            <div className={classes.backdrop} onClick={closeHandler} ></div>
            {/* Se encuentra ya definida en PostsList por lo que es un elemento hijo */}
            <dialog open className={classes.modal}>
                {children}
            </dialog> 
        </>
    
    ); 
}
export default Modal;
