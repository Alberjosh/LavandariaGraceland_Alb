import { Request, Response } from "express";
import { ExportReportService } from "../../services/ExportsReport/ExportReportSertvice";

class ExportReportController {
  async handle(req: Request, res: Response) {
    const service = new ExportReportService();
    await service.execute(res);
  }
}

export { ExportReportController };
