import express from 'express';
import { getProjects, getProject, createProject, updateProject, deleteProject } from '../controllers/project.controller.js';
import { validateSchema } from '../middlewares/validator.middleware.js';
import { createProjectSchema } from '../schemas/project.schema.js';

const router = express.Router();

// router.get('/', getProjects);
router.get('/', getProjects);
router.get('/:id', getProject);
router.post('/', validateSchema(createProjectSchema), createProject);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);

export default router;