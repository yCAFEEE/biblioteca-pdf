export const filterPdfs = (pdfs, busca, ordenacao) => {
    return pdfs.filter(pdf => pdf.name.toLowerCase().includes(busca.toLowerCase())).sort((a, b) => {
        switch(ordenacao){
            case "az": return a.name.localeCompare(b.name);
            case "za": return b.name.localeCompare(a.name);
            case "pag-cres": return Number(a.pages) - Number(b.pages);
            case "pag-decres": return Number(b.pages) - Number(a.pages);
            default: return 0;
        }
    });
}