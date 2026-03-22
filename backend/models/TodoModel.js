const mongoose = require('mongoose')


const TodoSchema = new mongoose.Schema(
  {
    companyId: {
      type:  mongoose.Schema.Types.ObjectId,
      ref: "companies",
      required: true,
      index: true,
    },
    userId: {
      type:  mongoose.Schema.Types.ObjectId,
      ref: "User_Auth",
      required: true,
      index: true,
    },

    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
    important: { type: Boolean, default: false },
  },
  { timestamps: true }
);

TodoSchema.index({ companyId: 1, userId: 1, completed: 1 });



const TodoModel = mongoose.model("Todo", TodoSchema)


module.exports = TodoModel