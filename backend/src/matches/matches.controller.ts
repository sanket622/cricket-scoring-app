import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { MatchesService } from './matches.service';

@Controller('matches')
export class MatchesController {
  constructor(private matchesService: MatchesService) {}

  @Post('start')
  async startMatch(@Body() body: { team1: string; team2: string }) {
    return this.matchesService.startMatch(body.team1, body.team2);
  }

  @Post(':id/commentary')
  async addCommentary(
    @Param('id') id: string,
    @Body() body: { over: number; ball: number; eventType: string; description?: string }
  ) {
    return this.matchesService.addCommentary(parseInt(id), body);
  }

  @Get(':id')
  async getMatch(@Param('id') id: string) {
    return this.matchesService.getMatch(parseInt(id));
  }

  @Get()
  async getAllMatches() {
    return this.matchesService.getAllMatches();
  }
}