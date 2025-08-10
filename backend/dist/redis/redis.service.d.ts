export declare class RedisService {
    private client;
    constructor();
    setCommentary(matchId: string, commentary: any[]): Promise<void>;
    getCommentary(matchId: string): Promise<any[]>;
}
