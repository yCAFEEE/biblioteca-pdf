import { useEffect, useState } from "react";

const API = "http://localhost:8080/";

export default function usePdfs(){
    const [pdfs, setPdfs] = useState([]);
    const [loading, setLoading] = useState(false);

    const buscarPdfs = () => {
        setLoading(true);
        fetch(`${API}pdfs`)
        .then(r => r.json())
        .then(data => {setPdfs(data), setLoading(false)})
        .catch(err => console.error("Falha ao buscar PDFs", err));
    };
    
    const enviarPdf = (event) => {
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
    
    const deletarPdf = (nomeArquivo) => {
        fetch(`${API}pdfs/${nomeArquivo}`, {
            method: "DELETE"
        })
        .then(r => r.json())
        .then(data => buscarPdfs())
        .catch(err => console.error("Erro ao deletar arquivo", err));
    };

    const renomearPdf = (nomeAntigo, nomeNovo) => {
        fetch(`${API}pdfs/${nomeAntigo}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ newName: nomeNovo })
        })
        .then(r => r.json())
        .then(data => {buscarPdfs()})
        .catch(err => console.error("Erro ao renomear arquivo"));
    };

    useEffect(() => {
        buscarPdfs();
    }, []);

    return{pdfs, loading, buscarPdfs, enviarPdf, deletarPdf, renomearPdf};
}