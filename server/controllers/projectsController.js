import { Project } from '../models/index.js';

export const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.findAll({ order: [['sort_order', 'ASC']] });
    res.json(projects);
  } catch (error) {
    next(error);
  }
};

export const createProject = async (req, res, next) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
};

export const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    await project.update(req.body);
    res.json(project);
  } catch (error) {
    next(error);
  }
};

export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    await project.destroy();
    res.json({ message: 'Project deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
