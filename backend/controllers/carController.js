import Car from "../models/Car.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

// Parse existing image URLs safely from JSON string or array
const parseExistingImages = (value) => {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value.filter((item) => typeof item === "string" && item.trim() !== "");
  }

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed.filter((item) => typeof item === "string" && item.trim() !== "");
      }
    } catch {
      return value.trim() ? [value.trim()] : [];
    }
  }

  return [];
};

// GET ALL CARS (Public)
export const getCars = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status && ["available", "sold"].includes(req.query.status)) {
      filter.status = req.query.status;
    }

    const cars = await Car.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: cars.length,
      cars,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch cars",
    });
  }
};

// GET SINGLE CAR (Public)
export const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: "Car not found",
      });
    }

    res.status(200).json({
      success: true,
      car,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(404).json({
        success: false,
        message: "Car not found",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to fetch car",
    });
  }
};

// CREATE NEW CAR (Admin Only)
export const createCar = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one car image is required",
      });
    }

    const uploadResults = await Promise.all(
      req.files.map((file) => uploadToCloudinary(file.buffer))
    );

    const imageUrls = uploadResults.map((result) => result.secure_url);

    const car = await Car.create({
      brand: req.body.brand,
      model: req.body.model,
      year: Number(req.body.year),
      price: Number(req.body.price),
      kilometers: Number(req.body.kilometers),
      fuel: req.body.fuel,
      transmission: req.body.transmission,
      color: req.body.color,
      owners: Number(req.body.owners),
      location: req.body.location || undefined,
      description: req.body.description,
      status: req.body.status || "available",
      images: imageUrls,
    });

    res.status(201).json({
      success: true,
      message: "Car added successfully",
      car,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE CAR (Admin Only)
export const updateCar = async (req, res) => {
  try {
    const existingCar = await Car.findById(req.params.id);

    if (!existingCar) {
      return res.status(404).json({
        success: false,
        message: "Car not found",
      });
    }

    // Keep selected existing images (or all existing images if not specified)
    let finalImages =
      req.body.existingImages !== undefined
        ? parseExistingImages(req.body.existingImages)
        : existingCar.images;

    // Upload any newly added images to Cloudinary
    if (req.files && req.files.length > 0) {
      const uploadResults = await Promise.all(
        req.files.map((file) => uploadToCloudinary(file.buffer))
      );
      const newImageUrls = uploadResults.map((result) => result.secure_url);
      finalImages = [...finalImages, ...newImageUrls];
    }

    if (finalImages.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one car image is required",
      });
    }

    const updateData = {
      ...req.body,
      images: finalImages,
    };

    delete updateData.existingImages;

    if (req.body.year !== undefined) updateData.year = Number(req.body.year);
    if (req.body.price !== undefined) updateData.price = Number(req.body.price);
    if (req.body.kilometers !== undefined) updateData.kilometers = Number(req.body.kilometers);
    if (req.body.owners !== undefined) updateData.owners = Number(req.body.owners);

    const car = await Car.findByIdAndUpdate(req.params.id, updateData, {
      returnDocument: "after",
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Car updated successfully",
      car,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(404).json({
        success: false,
        message: "Car not found",
      });
    }

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE CAR (Admin Only)
export const deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: "Car not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Car deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(404).json({
        success: false,
        message: "Car not found",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to delete car",
    });
  }
};
