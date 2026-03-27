const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerDoc = require('./swagger.json');
const zugarRoutes = require('./src/routes');
const { errorHandler } = require('./src/middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Swagger UI
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Zugar API Docs',
}));

// Routes
app.use('/zugar', zugarRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({
    name: 'Zugar Mock API Server',
    version: '1.0.0',
    docs: `http://localhost:${PORT}/docs`,
    apis: {
      zugar: ['markets', 'points', 'rewards', 'referral', 'events', 'auth', 'leaderboard'],
    },
  });
});

// Error handling
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Zugar Mock API running on http://localhost:${PORT}`);
  console.log(`Swagger docs: http://localhost:${PORT}/docs`);
});
