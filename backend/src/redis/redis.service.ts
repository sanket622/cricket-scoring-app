import { Injectable } from '@nestjs/common';
import { createClient, RedisClientType } from 'redis';

@Injectable()
export class RedisService {
  private client: RedisClientType;

  constructor() {
    this.client = createClient();
    this.client.connect();
  }

  async setCommentary(matchId: string, commentary: any[]): Promise<void> {
    await this.client.set(`match:${matchId}:commentary`, JSON.stringify(commentary.slice(-10)));
  }

  async getCommentary(matchId: string): Promise<any[]> {
    const data = await this.client.get(`match:${matchId}:commentary`);
    return data ? JSON.parse(data) : [];
  }
}