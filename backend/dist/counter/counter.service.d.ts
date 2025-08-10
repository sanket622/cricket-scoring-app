import { Model } from 'mongoose';
import { Counter } from './counter.schema';
export declare class CounterService {
    private counterModel;
    constructor(counterModel: Model<Counter>);
    getNextMatchId(): Promise<number>;
}
