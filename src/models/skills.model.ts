import { Schema, model, models } from "mongoose";

export interface ISkill extends Document {
  name:String;
  category?:String;
  description:String;
}

const skillSchema = new Schema<ISkill>({
  name: { type: String, required: true },
  category: { type: String },
  description: { type: String, required: true },
},{timestamps:true});

const Skill = models.Skill || model("Skill", skillSchema);