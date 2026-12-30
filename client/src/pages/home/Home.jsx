import { useEffect, useState } from "react";
import Modal from "../../components/Modal.jsx";
import usePdfs from "../../hooks/use-pdfs.js";
import { filterPdfs } from "../../utils/pdf-utils.js";
import "./Home.css";

const API = "http://localhost:8080/";

export default function Home(){
    const [ordenacao, setOrdenacao] = useState("alfa-");
    const [tipoOrdenacao, setTipoOrdenacao] = useState("cres");
    const {pdfs, loading, enviarPdf, deletarPdf, renomearPdf} = usePdfs(ordenacao, tipoOrdenacao);
    const [busca, setBusca] = useState("");
    const [pontos, setPontos] = useState("");
    const [kebabMenu, setKebabMenu] = useState(null);
    const [modalAction, setModalAction] = useState(null);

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

    const sortedPdfs = filterPdfs(pdfs, busca);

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
                                    <div className="sort-container">
                                        <select value={ordenacao} onChange={(e) => setOrdenacao(e.target.value)}>
                                            <option value="alfa-">Ordem alfabética</option>
                                            <option value="pag-">Ordem por quantidade de páginas</option>
                                            <option value="data-">Ordem por data de envio</option>
                                            <option value="size-">Ordem por tamanho do arquivo</option>
                                        </select>
                                        <div className="sort-direction">
                                            <label>
                                                <input type="radio" name="sort-type" value="cres" checked={tipoOrdenacao === "cres"} onChange={() => setTipoOrdenacao("cres")}/>
                                                Crescente
                                            </label>
                                            <label>
                                                <input type="radio" name="sort-type" value="decres" checked={tipoOrdenacao === "decres"} onChange={() => setTipoOrdenacao("decres")}/>
                                                Decrescente
                                            </label>
                                        </div>
                                    </div>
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
                                                    <button onClick={() => {setKebabMenu(null), setModalAction({ type: "rename", pdf })}} id="renomear-button">Renomear</button>
                                                    <button onClick={() => {setKebabMenu(null), setModalAction({ type: "properties", pdf })}} id="propriedades-button">Propriedades</button>
                                                    <button onClick={() => {setKebabMenu(null), setModalAction({ type: "delete", pdf })}} id="deletar-button">Deletar</button>
                                                </div>
                                            )}
                                            <button className="kebab-menu" onClick={() => setKebabMenu((prev) => (prev === idx ? null : idx))}><img type="image" src={kebabMenu === idx ? "../../cross.svg" : "../../kebab-menu.svg"} /></button>
                                        </div>
                                        <img src={pdf.thumbnailUrl ? `${API}${pdf.thumbnailUrl}` : "../../pdf-placeholder.svg"} alt={`Capa de ${pdf.name}`} onError={(e) => {e.target.src = "../../pdf-placeholder.svg"}} />
                                        <div className="pdf-info">
                                            <a href={`${API}${pdf.url}`}>{pdf.name}</a>
                                            <p className="pages-count">{pdf.numPages} páginas</p>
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