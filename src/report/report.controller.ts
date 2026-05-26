import { Body, Controller, Get, Post } from '@nestjs/common'
import { ReportService } from './report.service'

@Controller('reportes-ciudadanos')
export class ReportController {
  constructor(private readonly service: ReportService) {}

  @Get()
  findAll() {
    return this.service.findAll()
  }

  @Post()
  create(@Body() body: any) {
    return this.service.create(body)
  }
}
