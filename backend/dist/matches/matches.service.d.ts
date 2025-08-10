import { Model } from 'mongoose';
import { Match } from './match.schema';
import { CounterService } from '../counter/counter.service';
import { RedisService } from '../redis/redis.service';
import { MatchesGateway } from './matches.gateway';
export declare class MatchesService {
    private matchModel;
    private counterService;
    private redisService;
    private matchesGateway;
    constructor(matchModel: Model<Match>, counterService: CounterService, redisService: RedisService, matchesGateway: MatchesGateway);
    startMatch(team1: string, team2: string): Promise<Match>;
    addCommentary(matchId: number, commentaryData: any): Promise<Match>;
    getMatch(matchId: number): Promise<Match>;
    getAllMatches(): Promise<Match[]>;
}
