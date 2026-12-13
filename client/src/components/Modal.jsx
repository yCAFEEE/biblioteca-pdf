import "./Modal.css";

export default function Modal({ open, onClose, title, content, buttons }){
    if(!open) return null;

    return(
        <div className="modal-overlay">
            <div className="modal-container">
                <div className="modal-infos">
                    <h2>{title}</h2>
                    <button className="close-modal-button" onClick={onClose}><img className="close-modal-img" src="../cross.svg"/></button>
                </div>
                <hr />

                <div className="modal-content">
                    {content}
                </div>

                <div className="modal-buttons">
                    {buttons}
                </div>
            </div>
        </div>
    )
}