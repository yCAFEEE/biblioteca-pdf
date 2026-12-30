export const filterPdfs = (pdfs, busca) => {
    return pdfs.filter(pdf => pdf.name.toLowerCase().includes(busca.toLowerCase()));
}