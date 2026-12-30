import { useEffect, useState } from "react";
import "./Modal.css";

const API = "http://localhost:8080/";

export default function Modal({ open, onClose, modalAction, deletarPdf, renomearPdf }){
    const [nomeNovo, setNomeNovo] = useState("");

    const { type, pdf } = modalAction || {};

    useEffect(() => {
        if(type === "rename"){
            setNomeNovo(modalAction.pdf.name);
        }
    }, [modalAction]);

    if(!open) return null;

    return(
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                <div className="modal-infos">
                    <h2>
                        {type === "delete" ? `Deletar ${pdf.name}?`
                        : type === "rename" ? `Renomear ${pdf.name}`
                        : type === "properties" ? `Propriedades de ${pdf.name}`
                        : ""}
                    </h2>
                    <button className="close-modal-button" onClick={onClose}><img className="close-modal-img" src="../cross.svg"/></button>
                </div>
                <hr />

                <div className="modal-body">
                    <div className="modal-content">
                        { type === "delete" ? (
                            <>
                                <p>Deseja deletar o arquivo "{pdf.name}"?</p>
                                <p>Esta ação deletará o arquivo permanentemente e não poderá ser desfeita.</p>
                            </>
                        ) : type === "rename" ? (
                            <form className="modal-rename-form">
                                <label htmlFor="modal-input-rename">Novo nome do arquivo</label>
                                <input id="modal-input-rename" type="text" value={nomeNovo} onChange={(e) => setNomeNovo(e.target.value)}/>
                            </form>
                        ) : type === "properties" ? (
                            <>
                                <p>Nome: <b>{pdf.name}</b></p>
                                <p>Quantidade de páginas: <b>{pdf.numPages}</b></p>
                                <p>Data de envio: <b>{pdf.uploadDate}</b></p>
                                <p>Tamanho: <b>{pdf.size / 1000000 < 1 ? `${(pdf.size / 1000).toFixed(2)}KB` : `${(pdf.size / 1000000).toFixed(2)}MB`}</b></p>
                                <p>URL de acesso: <a href={`${API}${pdf.url}`}>{API}{pdf.url}</a></p>
                                <p>URL da capa: <a href={`${API}${pdf.thumbnailUrl}`}>{API}{pdf.thumbnailUrl}</a></p>
                            </>
                        ) : null }
                    </div>

                    <div className="modal-buttons">
                        <button onClick={onClose}>{type === "properties" ? "Fechar" : "Cancelar"}</button>
                        { type === "delete" ? (
                            <button onClick={() => {onClose(), deletarPdf(pdf.id)}} id="deletar-button">Deletar</button>
                        ) : type === "rename" ? (
                            <button onClick={() => {onClose(), renomearPdf(pdf.id, nomeNovo)}} id="renomear-button">Salvar</button>
                        ) : null }
                    </div>
                </div>
            </div>
        </div>
    )
}