import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class MatchesGateway {
  @WebSocketServer()
  server: Server;

  broadcastCommentary(matchId: number, commentary: any) {
    this.server.emit(`match-${matchId}-commentary`, commentary);
  }
}