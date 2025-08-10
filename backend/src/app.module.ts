import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MatchesModule } from './matches/matches.module';
import { CounterModule } from './counter/counter.module';
import { RedisModule } from './redis/redis.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://sanketkumar0068:123@cluster0.6pbos.mongodb.net/scoreBoard?retryWrites=true&w=majority&appName=Cluster0'),
    MatchesModule,
    CounterModule,
    RedisModule,
  ],
})
export class AppModule {}