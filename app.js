const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const recipeRoutes = require('./routes/recipeRoutes');

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Welcome route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: '🍳 Recipe API is running!',
    endpoints: {
      getAllRecipes:  'GET    /api/recipes',
      createRecipe:  'POST   /api/recipes',
      getRecipeById: 'GET    /api/recipes/:id',
      updateRecipe:  'PUT    /api/recipes/:id',
      deleteRecipe:  'DELETE /api/recipes/:id',
    },
  });
});

// Recipe routes
app.use('/api/recipes', recipeRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

module.exports = app;