const express = require('express');
const router = express.Router();

const {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
} = require('../controllers/recipeController');

const {
  validateCreateRecipe,
  validateUpdateRecipe,
} = require('../middleware/validateRecipe');

router.route('/')
  .get(getAllRecipes)
  .post(validateCreateRecipe, createRecipe);

router.route('/:id')
  .get(getRecipeById)
  .put(validateUpdateRecipe, updateRecipe)
  .delete(deleteRecipe);

module.exports = router;