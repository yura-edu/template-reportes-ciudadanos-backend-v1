import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class ReportService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.report.findMany({ orderBy: { createdAt: 'desc' } })
  }

  create(data: any) {
    return this.prisma.report.create({ data })
  }
}
