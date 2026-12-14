import { useEffect, useState } from "react";
import Modal from "../../components/Modal.jsx";
import usePdfs from "../../hooks/use-pdfs.js";
import { filterPdfs } from "../../utils/pdf-utils.js";
import "./Home.css";

const API = "http://localhost:8080/";

export default function Home(){
    const {pdfs, loading, enviarPdf, deletarPdf, renomearPdf} = usePdfs();
    const [ordenacao, setOrdenacao] = useState("az");
    const [busca, setBusca] = useState("");
    const [pontos, setPontos] = useState("");
    const [kebabMenu, setKebabMenu] = useState(null);
    const [modalAction, setModalAction] = useState(null);

    const abrirModalDelete = (pdf) => {
        setKebabMenu(null);
        setModalAction({ type: "delete", pdf });
    }

    const abrirModalRename = (pdf) => {
        setKebabMenu(null);
        setModalAction({ type: "rename", pdf });
    }

    useEffect(() => {
        if(!loading) return;

        const intervalo = setInterval(() => {
            setPontos(prev => (prev.length >= 3 ? "" : prev + "."))
        }, 200);

        return () => clearInterval(intervalo);
    });

    useEffect(() => {
        const handleClickOutside = () => {
            setKebabMenu(null);
        };

        document.addEventListener("click", handleClickOutside);

        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, []);

    const sortedPdfs = filterPdfs(pdfs, busca, ordenacao);

    return(
        <>
            <main>
                <div className="content-container">
                    <h1>Biblioteca PDF</h1>
                    {loading ? (
                        <div className="loading-container">
                            <p>Carregando arquivos{pontos}</p>
                        </div>
                    ) : (
                        pdfs.length === 0 ? (
                            <div className="error-container">
                                <h2>Erro</h2>
                                <p>Nenhum arquivo PDF foi encontrado.</p>
                                <p>Tente enviar um arquivo na seção de envio.</p>
                            </div>
                        ) : (
                            <div className="pdfs-container">
                                <div className="filter-container">
                                    <select value={ordenacao} onChange={(e) => setOrdenacao(e.target.value)}>
                                        <option value="az">Ordem alfabética A-Z</option>
                                        <option value="za">Ordem alfabética Z-A</option>
                                        <option value="pag-cres">Ordem crescente de páginas</option>
                                        <option value="pag-decres">Ordem decrescente de páginas</option>
                                    </select>
                                    <input type="search" placeholder="Buscar arquivo..." value={busca} onChange={(e) => setBusca(e.target.value)}/>
                                </div>

                        {sortedPdfs.length === 0 ? (
                            <p>Nenhum arquivo encontrado com o nome "{busca}"</p>
                        ) : (
                            <ul>
                                {sortedPdfs.map((pdf, idx) => (
                                    <li className="pdf-box" key={idx}>
                                        <div className="pdf-menu" onClick={(e) => e.stopPropagation()}>
                                            {kebabMenu === idx && (
                                                <div className="pdf-buttons">
                                                    <button onClick={() => abrirModalRename(pdf)} id="renomear-button">Renomear</button>
                                                    <button onClick={() => abrirModalDelete(pdf)} id="deletar-button">Deletar</button>
                                                </div>
                                            )}
                                            <button className="kebab-menu" onClick={() => setKebabMenu((prev) => (prev === idx ? null : idx))}><img type="image" src={kebabMenu === idx ? "../../cross.svg" : "../../kebab-menu.svg"} /></button>
                                        </div>
                                        <img src={pdf.thumbnail ? pdf.thumbnail : "../../pdf-placeholder.svg"} alt={`Capa de ${pdf.name}`} onError={(e) => {e.target.src = "../../pdf-placeholder.svg"}} />
                                        <div className="pdf-info">
                                            <a href={`${API}${pdf.url}`}>{pdf.name}</a>
                                            <p>{pdf.pages} págs.</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    ))}
                    <div className="upload-file-form">
                        <h2>Enviar arquivo com extensão .pdf</h2>
                        <form onSubmit={enviarPdf}>
                            <input type="file" accept=".pdf" id="upload-file"/>
                            <button type="submit">Enviar</button>
                        </form>
                    </div>
                </div>

                <Modal
                    open={Boolean(modalAction)}
                    onClose={() => setModalAction(null)}
                    modalAction={modalAction}
                    deletarPdf={deletarPdf}
                    renomearPdf={renomearPdf}
                />
            </main>
        </>
    );
}