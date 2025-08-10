import { Document } from 'mongoose';
export declare class Commentary {
    over: number;
    ball: number;
    eventType: string;
    description: string;
    timestamp: Date;
}
export declare class Match extends Document {
    matchId: number;
    team1: string;
    team2: string;
    status: string;
    startTime: Date;
    commentary: Commentary[];
}
export declare const MatchSchema: import("mongoose").Schema<Match, import("mongoose").Model<Match, any, any, any, Document<unknown, any, Match> & Match & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Match, Document<unknown, {}, import("mongoose").FlatRecord<Match>> & import("mongoose").FlatRecord<Match> & {
    _id: import("mongoose").Types.ObjectId;
}>;
