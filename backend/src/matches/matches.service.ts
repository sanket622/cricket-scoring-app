import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Match } from './match.schema';
import { CounterService } from '../counter/counter.service';
import { RedisService } from '../redis/redis.service';
import { MatchesGateway } from './matches.gateway';

@Injectable()
export class MatchesService {
  constructor(
    @InjectModel(Match.name) private matchModel: Model<Match>,
    private counterService: CounterService,
    private redisService: RedisService,
    private matchesGateway: MatchesGateway,
  ) {}

  async startMatch(team1: string, team2: string): Promise<Match> {
    const matchId = await this.counterService.getNextMatchId();
    const match = new this.matchModel({
      matchId,
      team1,
      team2,
      commentary: [],
    });
    return match.save();
  }

  async addCommentary(matchId: number, commentaryData: any): Promise<Match> {
    const match = await this.matchModel.findOne({ matchId });
    if (!match) throw new Error('Match not found');

    match.commentary.push(commentaryData);
    await match.save();

    await this.redisService.setCommentary(matchId.toString(), match.commentary);
    this.matchesGateway.broadcastCommentary(matchId, commentaryData);

    return match;
  }

  async getMatch(matchId: number): Promise<Match> {
    return this.matchModel.findOne({ matchId });
  }

  async getAllMatches(): Promise<Match[]> {
    return this.matchModel.find({ status: 'ongoing' });
  }
}