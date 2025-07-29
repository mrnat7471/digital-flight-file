import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export async function generateFlightReportPDF(data: Record<string, string>, flightId: string) {
    const pdfContainer = document.getElementById('pdf-template')
    if (!pdfContainer) return

    const canvas = await html2canvas(pdfContainer, {
        scale: 2,
        useCORS: true,
    })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const imgProps = pdf.getImageProperties(imgData)
    const pdfWidth = 210
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save(`FlightReport_${flightId}.pdf`)
}
