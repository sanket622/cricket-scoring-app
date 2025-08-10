import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Counter } from './counter.schema';

@Injectable()
export class CounterService {
  constructor(@InjectModel(Counter.name) private counterModel: Model<Counter>) {}

  async getNextMatchId(): Promise<number> {
    const counter = await this.counterModel.findOneAndUpdate(
      { name: 'matchId' },
      { $inc: { value: 1 } },
      { new: true, upsert: true }
    );
    return counter.value;
  }
}