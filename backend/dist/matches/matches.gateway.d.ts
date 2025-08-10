import { Server } from 'socket.io';
export declare class MatchesGateway {
    server: Server;
    broadcastCommentary(matchId: number, commentary: any): void;
}
