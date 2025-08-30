import { model, models, Schema,Document } from "mongoose";


export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  skillsOffered: string[];
  skillsNeeded: string[];
  location?: string;
  matches: Schema.Types.ObjectId[];
  bio?: string;
  verifyCode:string;
  verifyCodeExpiry:Number;
  isverified:Boolean;
}
const userSchema = new Schema<IUser>({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  skillsOffered: [String],
  skillsNeeded: [String],
  location: {
    type: String,
  },
  matches: [{ type: Schema.Types.ObjectId, ref: "User" }],
  bio: { type: String },
  isverified:{
    type:Boolean,
    default:false,
  },
  verifyCode: {type:String},
  verifyCodeExpiry:{type:Number},

},{
  timestamps: true,
});


const User = models.User || model("User", userSchema);

export default User