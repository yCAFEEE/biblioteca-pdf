import { useEffect, useState } from "react";
import Modal from "../../components/Modal";
import "./Home.css";

const API = "http://localhost:8080/";

export default function Home(){
    const [pdfs, setPdfs] = useState([]);
    const [ordenacao, setOrdenacao] = useState("az");
    const [busca, setBusca] = useState("");
    const [loading, setLoading] = useState(false);
    const [pontos, setPontos] = useState("");
    const [kebabMenu, setKebabMenu] = useState(null);
    const [modalAction, setModalAction] = useState(null);
    const [novoNome, setNovoNome] = useState("");

    const buscarPdfs = () => {
        setLoading(true);
        fetch(`${API}pdfs`)
        .then(r => r.json())
        .then(data => {setPdfs(data), setLoading(false)})
        .catch(err => console.error("Falha ao buscar PDFs", err));
    };

    useEffect(() => {
        buscarPdfs();
    }, []);

    const handleFileUpload = (event) => {
        event.preventDefault();
        const arquivoSelecionado = document.getElementById("upload-file").files[0];

        if(!arquivoSelecionado) return;

        const formData = new FormData();
        formData.append("file", arquivoSelecionado);

        fetch(`${API}pdfs`, {
            method: "POST",
            body: formData
        })
        .then(r => r.json())
        .then(data => buscarPdfs(), document.getElementById("upload-file").value = "")
        .catch(err => console.error("Falha ao enviar arquivo ", err));
    };

    const handleFileDelete = (nomeArquivo) => {
        fetch(`${API}pdfs/${nomeArquivo}`, {
            method: "DELETE"
        })
        .then(r => r.json())
        .then(data => buscarPdfs())
        .catch(err => console.error("Erro ao deletar arquivo", err));
    };

    const renameFile = (nomeAntigo) => {
        fetch(`${API}pdfs/${nomeAntigo}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ newName: novoNome })
        })
        .then(r => r.json())
        .then(data => {setModalAction(null), buscarPdfs()})
        .catch(err => console.error("Erro ao renomear arquivo"));
    };

    const sortedPdfs = pdfs.filter((pdf) => pdf.name.toLowerCase().includes(busca.toLowerCase())).sort((a, b) => {
        switch(ordenacao){
            case "az": return a.name.localeCompare(b.name);
            case "za": return b.name.localeCompare(a.name);
            case "pag-cres": return Number(a.pages) - Number(b.pages);
            case "pag-decres": return Number(b.pages) - Number(a.pages);
            default: return 0;
        }
    });

    const abrirModalDelete = (pdf) => {
        setKebabMenu(null);
        setModalAction({ type: "delete", pdf });
    }

    const abrirModalRename = (pdf) => {
        setKebabMenu(null);
        setNovoNome(pdf.name);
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
                        <form onSubmit={handleFileUpload}>
                            <input type="file" accept=".pdf" id="upload-file"/>
                            <button type="submit">Enviar</button>
                        </form>
                    </div>
                </div>

                <Modal
                    open={Boolean(modalAction)}
                    onClose={() => setModalAction(null)}
                    title={
                        modalAction?.type === "delete" ? `Deletar ${modalAction?.pdf.name}?` : modalAction?.type === "rename" ? `Renomear ${modalAction?.pdf.name}` : ""
                    }
                    content={
                        modalAction?.type === "delete" ? (
                            <>
                                <p>Deseja deletar o arquivo "{modalAction?.pdf.name}"?</p>
                                <p>Esta ação deletará o arquivo permanentemente e não poderá ser desfeita.</p>
                            </>
                        ) : modalAction?.type === "rename" ? (
                            <form className="modal-rename-form">
                                <label htmlFor="modal-input-rename">Novo nome do arquivo</label>
                                <input id="modal-input-rename" type="text" value={novoNome} onChange={(e) => setNovoNome(e.target.value)}/>
                            </form>
                        ) : null
                    }
                    buttons={
                        modalAction?.type === "delete" ? (
                            <>
                                <button onClick={() => setModalAction(null)}>Cancelar</button>
                                <button onClick={() => {setModalAction(null), handleFileDelete(modalAction?.pdf.name)}} id="deletar-button">Deletar</button>
                            </>
                        ) : modalAction?.type === "rename" ? (
                            <>
                                <button onClick={() => setModalAction(null)}>Cancelar</button>
                                <button onClick={() => renameFile(modalAction?.pdf.name)} id="renomear-button">Salvar</button>
                            </>
                        ) : null
                    }
                />
            </main>
        </>
    );
}