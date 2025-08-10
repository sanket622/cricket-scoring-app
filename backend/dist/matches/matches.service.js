"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const match_schema_1 = require("./match.schema");
const counter_service_1 = require("../counter/counter.service");
const redis_service_1 = require("../redis/redis.service");
const matches_gateway_1 = require("./matches.gateway");
let MatchesService = class MatchesService {
    constructor(matchModel, counterService, redisService, matchesGateway) {
        this.matchModel = matchModel;
        this.counterService = counterService;
        this.redisService = redisService;
        this.matchesGateway = matchesGateway;
    }
    async startMatch(team1, team2) {
        const matchId = await this.counterService.getNextMatchId();
        const match = new this.matchModel({
            matchId,
            team1,
            team2,
            commentary: [],
        });
        return match.save();
    }
    async addCommentary(matchId, commentaryData) {
        const match = await this.matchModel.findOne({ matchId });
        if (!match)
            throw new Error('Match not found');
        match.commentary.push(commentaryData);
        await match.save();
        await this.redisService.setCommentary(matchId.toString(), match.commentary);
        this.matchesGateway.broadcastCommentary(matchId, commentaryData);
        return match;
    }
    async getMatch(matchId) {
        return this.matchModel.findOne({ matchId });
    }
    async getAllMatches() {
        return this.matchModel.find({ status: 'ongoing' });
    }
};
exports.MatchesService = MatchesService;
exports.MatchesService = MatchesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(match_schema_1.Match.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        counter_service_1.CounterService,
        redis_service_1.RedisService,
        matches_gateway_1.MatchesGateway])
], MatchesService);
//# sourceMappingURL=matches.service.js.map