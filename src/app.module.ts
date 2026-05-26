import { Module } from '@nestjs/common'
import { AuthModule } from './auth/auth.module'
import { PrismaModule } from './prisma/prisma.module'
import { ReportModule } from './report/report.module'

@Module({
  imports: [PrismaModule, AuthModule, ReportModule],
})
export class AppModule {}
