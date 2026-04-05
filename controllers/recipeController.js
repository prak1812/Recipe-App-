const Recipe = require('../models/Recipe');
const { validationResult } = require('express-validator');

const sendError = (res, statusCode, message) => {
  return res.status(statusCode).json({ success: false, error: message });
};

exports.createRecipe = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
      });
    }

    const recipe = await Recipe.create(req.body);

    return res.status(201).json({
      success: true,
      message: 'Recipe created successfully',
      data: recipe,
    });
  } catch (error) {
    if (error.code === 11000) return sendError(res, 400, 'Recipe with this title already exists');
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return sendError(res, 400, messages.join('. '));
    }
    return sendError(res, 500, 'Server error while creating recipe');
  }
};

exports.getAllRecipes = async (req, res) => {
  try {
    const { category, difficulty, search, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [recipes, total] = await Promise.all([
      Recipe.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Recipe.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      count: recipes.length,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
      data: recipes,
    });
  } catch (error) {
    return sendError(res, 500, 'Server error while fetching recipes');
  }
};

exports.getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return sendError(res, 404, `Recipe not found with ID: ${req.params.id}`);

    return res.status(200).json({ success: true, data: recipe });
  } catch (error) {
    if (error.name === 'CastError') return sendError(res, 400, `Invalid ID format: ${req.params.id}`);
    return sendError(res, 500, 'Server error while fetching recipe');
  }
};

exports.updateRecipe = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
      });
    }

    const recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!recipe) return sendError(res, 404, `Recipe not found with ID: ${req.params.id}`);

    return res.status(200).json({
      success: true,
      message: 'Recipe updated successfully',
      data: recipe,
    });
  } catch (error) {
    if (error.name === 'CastError') return sendError(res, 400, `Invalid ID format: ${req.params.id}`);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return sendError(res, 400, messages.join('. '));
    }
    return sendError(res, 500, 'Server error while updating recipe');
  }
};

exports.deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndDelete(req.params.id);
    if (!recipe) return sendError(res, 404, `Recipe not found with ID: ${req.params.id}`);

    return res.status(200).json({
      success: true,
      message: 'Recipe deleted successfully',
      data: {},
    });
  } catch (error) {
    if (error.name === 'CastError') return sendError(res, 400, `Invalid ID format: ${req.params.id}`);
    return sendError(res, 500, 'Server error while deleting recipe');
  }
};