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
    const [modalIsOpen, setModalIsOpen] = useState(false);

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
        let novoNome = prompt(`Digite o novo nome para ${nomeAntigo}: `);

        fetch(`${API}pdfs/${nomeAntigo}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ newName: novoNome })
        })
        .then(r => r.json())
        .then(data => buscarPdfs())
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

    useEffect(() => {
        if(!loading) return;

        const intervalo = setInterval(() => {
            setPontos(prev => (prev.length >= 3 ? "" : prev + "."))
        }, 200);

        return () => clearInterval(intervalo);
    })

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
                                        <div className="pdf-menu">
                                            {kebabMenu === idx && (
                                                <div className="pdf-buttons">
                                                    <button onClick={() => renameFile(pdf.name)} id="renomear-button">Renomear</button>
                                                    <button onClick={() => setModalIsOpen(true)} id="deletar-button">Deletar</button>
                                                    
                                                    <Modal
                                                        open={modalIsOpen}
                                                        onClose={() => setModalIsOpen(false)}
                                                        title={`Deletar ${pdf.name}?`}
                                                        content={
                                                            <>
                                                                <p>Deseja deletar o arquivo "{pdf.name}"?</p>
                                                                <p>Esta ação deletará o arquivo permanentemente e não poderá ser desfeita.</p>
                                                            </>
                                                        }
                                                        buttons={
                                                            <>
                                                                <button onClick={() => setModalIsOpen(false)}>Cancelar</button>
                                                                <button onClick={() => handleFileDelete(pdf.name)} id="deletar-button">Deletar</button>
                                                            </>
                                                        }
                                                    />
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
            </main>
        </>
    );
}