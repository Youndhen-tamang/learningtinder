import { Schema, model, models } from "mongoose";

export interface IMatch extends Document {
  users: Schema.Types.ObjectId[];
}

const matchSchema = new Schema<IMatch>({
  users: [{ type: Schema.Types.ObjectId, ref: "User" }],
},{timestamps:true});

const Match = models.Match || model("Match", matchSchema);
export default Match;