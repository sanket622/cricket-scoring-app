import { MatchesService } from './matches.service';
export declare class MatchesController {
    private matchesService;
    constructor(matchesService: MatchesService);
    startMatch(body: {
        team1: string;
        team2: string;
    }): Promise<import("./match.schema").Match>;
    addCommentary(id: string, body: {
        over: number;
        ball: number;
        eventType: string;
        description?: string;
    }): Promise<import("./match.schema").Match>;
    getMatch(id: string): Promise<import("./match.schema").Match>;
    getAllMatches(): Promise<import("./match.schema").Match[]>;
}
