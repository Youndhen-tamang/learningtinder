import { Schema, model, models } from "mongoose";

export interface ISwipe extends Document {
  swiper: Schema.Types.ObjectId;
  target: Schema.Types.ObjectId;
  isMatch: string;
}

const swipeSchema = new Schema<ISwipe>({
  swiper: { type: Schema.Types.ObjectId, ref: "User", required: true },
  target: { type: Schema.Types.ObjectId, ref: "Skill", required: true },
  isMatch: { type: String,enum:['like','dislike'],required:true  },
},{timestamps:true});

const Swipe = models.Swipe || model("Swipe", swipeSchema);
export default Swipe;