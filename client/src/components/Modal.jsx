import "./Modal.css";

export default function Modal({ open, onClose, title, content }){
    if(!open) return null;

    return(
        <div className="modal-overlay">
            <div className="modal-container">
                <div className="modal-infos">
                    <h2>{title}</h2>
                    <button onClick={onClose}><img src="../cross.svg"/></button>
                </div>

                <div className="modal-content">
                    {content}
                </div>
            </div>
        </div>
    )
}