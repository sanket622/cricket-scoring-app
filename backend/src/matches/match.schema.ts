import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Commentary {
  @Prop({ required: true })
  over: number;

  @Prop({ required: true })
  ball: number;

  @Prop({ required: true })
  eventType: string;

  @Prop()
  description: string;

  @Prop({ default: Date.now })
  timestamp: Date;
}

@Schema()
export class Match extends Document {
  @Prop({ required: true, unique: true })
  matchId: number;

  @Prop({ required: true })
  team1: string;

  @Prop({ required: true })
  team2: string;

  @Prop({ default: 'ongoing' })
  status: string;

  @Prop({ default: Date.now })
  startTime: Date;

  @Prop([Commentary])
  commentary: Commentary[];
}

export const MatchSchema = SchemaFactory.createForClass(Match);