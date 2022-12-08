import mongoose from 'mongoose';

const { String, Array } = mongoose.Schema.Types;

const SaveSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      unqiue: true,
    },
    ownerId: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    selection: {
      type: Array,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: 'Saves',
  }
);

// prettier-ignore
export default mongoose.models.Save || mongoose.model("Save", SaveSchema);
