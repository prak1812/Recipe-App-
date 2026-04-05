const { body } = require("express-validator");

exports.validateCreateRecipe = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 100 })
    .withMessage("Max 100 chars")
    .trim(),
  body("description")
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ max: 500 })
    .withMessage("Max 500 chars")
    .trim(),
  body("ingredients")
    .isArray({ min: 1 })
    .withMessage("At least one ingredient is required"),
  body("ingredients.*")
    .notEmpty()
    .isString()
    .withMessage("Each ingredient must be a non-empty string"),
  body("instructions")
    .notEmpty()
    .withMessage("Instructions are required")
    .trim(),
  body("category")
    .notEmpty()
    .withMessage("Category is required")
    .isIn([
      "Breakfast",
      "Lunch",
      "Dinner",
      "Dessert",
      "Snack",
      "Beverage",
      "Other",
    ])
    .withMessage(
      "Category must be: Breakfast, Lunch, Dinner, Dessert, Snack, Beverage, or Other",
    ),
  body("prepTime")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Prep time must be a positive number"),
  body("cookTime")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Cook time must be a positive number"),
  body("servings")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Servings must be at least 1"),
  body("difficulty")
    .optional()
    .isIn(["Easy", "Medium", "Hard"])
    .withMessage("Difficulty must be Easy, Medium, or Hard"),
  body("imageUrl")
    .optional()
    .isURL()
    .withMessage("Image URL must be a valid URL"),
];

exports.validateUpdateRecipe = [
  body("title")
    .optional()
    .notEmpty()
    .withMessage("Title cannot be empty")
    .isLength({ max: 100 })
    .trim(),
  body("description")
    .optional()
    .notEmpty()
    .withMessage("Description cannot be empty")
    .isLength({ max: 500 })
    .trim(),
  body("ingredients")
    .optional()
    .isArray({ min: 1 })
    .withMessage("At least one ingredient is required"),
  body("ingredients.*")
    .optional()
    .notEmpty()
    .isString()
    .withMessage("Each ingredient must be a non-empty string"),
  body("instructions")
    .optional()
    .notEmpty()
    .withMessage("Instructions cannot be empty")
    .trim(),
  body("category")
    .optional()
    .isIn([
      "Breakfast",
      "Lunch",
      "Dinner",
      "Dessert",
      "Snack",
      "Beverage",
      "Other",
    ])
    .withMessage(
      "Category must be: Breakfast, Lunch, Dinner, Dessert, Snack, Beverage, or Other",
    ),
  body("prepTime")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Prep time must be a positive number"),
  body("cookTime")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Cook time must be a positive number"),
  body("servings")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Servings must be at least 1"),
  body("difficulty")
    .optional()
    .isIn(["Easy", "Medium", "Hard"])
    .withMessage("Difficulty must be Easy, Medium, or Hard"),
  body("imageUrl")
    .optional()
    .isURL()
    .withMessage("Image URL must be a valid URL"),
];
