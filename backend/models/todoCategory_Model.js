const mongoose = require('mongoose');
const { Schema } = mongoose;

const TodoCategorySchema = new Schema({
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "companies",
    required: true,
    index: true, // single field index
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User_Auth",
    required: true,
    index: true, // single field index
  },
  categoryName: {
    type: String,
    required: true,
  },
}, { timestamps: true });

// Compound index: companyId + userId + categoryName
TodoCategorySchema.index({ companyId: 1, userId: 1, categoryName: 1 }, { unique: true });

const TodoCategoryModel = mongoose.model("Todo_category", TodoCategorySchema);
module.exports = TodoCategoryModel;
