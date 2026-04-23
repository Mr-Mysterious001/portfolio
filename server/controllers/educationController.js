import { Education } from '../models/index.js';

export const getEducation = async (req, res, next) => {
  try {
    const education = await Education.findAll({ order: [['sort_order', 'ASC']] });
    res.json(education);
  } catch (error) {
    next(error);
  }
};

export const createEducation = async (req, res, next) => {
  try {
    const edu = await Education.create(req.body);
    res.status(201).json(edu);
  } catch (error) {
    next(error);
  }
};

export const updateEducation = async (req, res, next) => {
  try {
    const edu = await Education.findByPk(req.params.id);
    if (!edu) return res.status(404).json({ message: 'Education entry not found.' });
    await edu.update(req.body);
    res.json(edu);
  } catch (error) {
    next(error);
  }
};

export const deleteEducation = async (req, res, next) => {
  try {
    const edu = await Education.findByPk(req.params.id);
    if (!edu) return res.status(404).json({ message: 'Education entry not found.' });
    await edu.destroy();
    res.json({ message: 'Education entry deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
