import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MatchesController } from './matches.controller';
import { MatchesService } from './matches.service';
import { MatchesGateway } from './matches.gateway';
import { Match, MatchSchema } from './match.schema';
import { CounterModule } from '../counter/counter.module';
import { RedisModule } from '../redis/redis.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Match.name, schema: MatchSchema }]),
    CounterModule,
    RedisModule,
  ],
  controllers: [MatchesController],
  providers: [MatchesService, MatchesGateway],
})
export class MatchesModule {}