import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  cart: [
    {
      id: Number,
      title: String,
      price: Number,
      image: String,
      quantity: Number,
    },
  ],

});

export default mongoose.models.User ||
mongoose.model("User", UserSchema);