import { Experience } from '../models/index.js';

export const getExperience = async (req, res, next) => {
  try {
    const experience = await Experience.findAll({ order: [['sort_order', 'ASC']] });
    res.json(experience);
  } catch (error) {
    next(error);
  }
};

export const createExperience = async (req, res, next) => {
  try {
    const exp = await Experience.create(req.body);
    res.status(201).json(exp);
  } catch (error) {
    next(error);
  }
};

export const updateExperience = async (req, res, next) => {
  try {
    const exp = await Experience.findByPk(req.params.id);
    if (!exp) return res.status(404).json({ message: 'Experience not found.' });
    await exp.update(req.body);
    res.json(exp);
  } catch (error) {
    next(error);
  }
};

export const deleteExperience = async (req, res, next) => {
  try {
    const exp = await Experience.findByPk(req.params.id);
    if (!exp) return res.status(404).json({ message: 'Experience not found.' });
    await exp.destroy();
    res.json({ message: 'Experience deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
