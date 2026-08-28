const { Router } = require('express');
const studentRoutes = require('./AuthRoutes');
const gradesRoutes = require('./GradesRoutes');
const absencesRoutes = require('./AbsencesRoutes');

const routes = Router();

routes.use('/api', studentRoutes);
routes.use('/api', gradesRoutes);
routes.use('/api', absencesRoutes);

module.exports = routes;