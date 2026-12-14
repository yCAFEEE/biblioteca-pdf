import { useEffect, useState } from "react";
import "./Modal.css";

export default function Modal({ open, onClose, modalAction, deletarPdf, renomearPdf }){
    const [nomeNovo, setNomeNovo] = useState("");

    useEffect(() => {
        if(modalAction?.type == "rename"){
            setNomeNovo(modalAction.pdf.name);
        }
    }, [modalAction]);

    if(!open) return null;

    return(
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                <div className="modal-infos">
                    <h2>{modalAction?.type === "delete" ? `Deletar ${modalAction?.pdf.name}?` : modalAction?.type === "rename" ? `Renomear ${modalAction?.pdf.name}` : ""}</h2>
                    <button className="close-modal-button" onClick={onClose}><img className="close-modal-img" src="../cross.svg"/></button>
                </div>
                <hr />

                <div className="modal-content">
                    { modalAction?.type === "delete" ? (
                        <>
                            <p>Deseja deletar o arquivo "{modalAction?.pdf.name}"?</p>
                            <p>Esta ação deletará o arquivo permanentemente e não poderá ser desfeita.</p>
                        </>
                    ) : modalAction?.type === "rename" ? (
                        <form className="modal-rename-form">
                            <label htmlFor="modal-input-rename">Novo nome do arquivo</label>
                            <input id="modal-input-rename" type="text" value={nomeNovo} onChange={(e) => setNomeNovo(e.target.value)}/>
                        </form>
                    ) : null }
                </div>

                <div className="modal-buttons">
                    <button onClick={onClose}>Cancelar</button>
                    { modalAction?.type === "delete" ? (
                        <button onClick={() => {onClose(), deletarPdf(modalAction?.pdf.name)}} id="deletar-button">Deletar</button>
                    ) : modalAction?.type === "rename" ? (
                        <button onClick={() => {onClose(), renomearPdf(modalAction?.pdf.name, nomeNovo)}} id="renomear-button">Salvar</button>
                    ) : null }
                </div>
            </div>
        </div>
    )
}