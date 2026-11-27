import ExcelJS from "exceljs";
import prisma from "../../prisma/index";

class ExportReportService {
  async execute(res: any) {
    const payments = await prisma.payment.findMany({
      include: {
        orderservice: true,
      },
    });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Relatório");

    // Cabeçalho
    worksheet.columns = [
      { header: "Pedido", key: "orderId", width: 25 },
      { header: "Cliente", key: "client", width: 25 },
      { header: "Método", key: "method", width: 20 },
      { header: "Valor (AOA)", key: "amount", width: 15 },
      { header: "Status", key: "status", width: 15 },
      { header: "Data", key: "date", width: 20 },
    ];

    // Estilo do cabeçalho
    worksheet.getRow(1).font = { bold: true };

    // Dados
    payments.forEach((payment) => {
      worksheet.addRow({
        orderId: payment.orderservice_id,
        client: payment.orderservice?.name || "N/A",
        method: payment.methodPay,
        amount: payment.amount / 100,
        status: payment.status,
        date: payment.createAt.toLocaleString(),
      });
    });

    // Total
    const total = payments.reduce((sum, p) => sum + p.amount, 0);

    worksheet.addRow({});
    worksheet.addRow({
      client: "TOTAL",
      amount: total / 100,
    });

    // Resposta
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=relatorio.xlsx"
    );

    await workbook.xlsx.write(res);
    res.end();
  }
}

export { ExportReportService };