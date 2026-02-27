import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ArticlesModule } from './article/article.module';
import { UsersModule } from './users/users.module';
import { AunthModule } from './aunth/aunth.module';

@Module({
  imports: [PrismaModule, ArticlesModule, UsersModule, AunthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
