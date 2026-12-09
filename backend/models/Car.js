import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    brand: {
      type: String,
      required: [true, "Car brand is required"],
      trim: true,
    },

    model: {
      type: String,
      required: [true, "Car model is required"],
      trim: true,
    },

    year: {
      type: Number,
      required: [true, "Manufacturing year is required"],
    },

    price: {
      type: Number,
      required: [true, "Car price is required"],
      min: 1,
    },

    kilometers: {
      type: Number,
      required: [true, "Kilometers driven is required"],
      min: 0,
    },

    fuel: {
      type: String,
      required: true,
      enum: ["Petrol", "Diesel", "Electric", "CNG", "Hybrid"],
    },

    transmission: {
      type: String,
      required: true,
      enum: ["Manual", "Automatic"],
    },

    color: {
      type: String,
      required: true,
      trim: true,
    },

    owners: {
      type: Number,
      required: true,
      min: 1,
    },

    location: {
      type: String,
      default: "Pollachi, Tamil Nadu",
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    images: {
      type: [String],
      required: true,
      validate: {
        validator: (images) => images.length > 0,
        message: "At least one car image is required",
      },
    },

    status: {
      type: String,
      enum: ["available", "sold"],
      default: "available",
    },
  },
  {
    timestamps: true,
  }
);

const Car = mongoose.model("Car", carSchema);

export default Car;