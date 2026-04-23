import { Achievement } from '../models/index.js';

export const getAchievements = async (req, res, next) => {
  try {
    const achievements = await Achievement.findAll({ order: [['sort_order', 'ASC']] });
    res.json(achievements);
  } catch (error) {
    next(error);
  }
};

export const createAchievement = async (req, res, next) => {
  try {
    const achievement = await Achievement.create(req.body);
    res.status(201).json(achievement);
  } catch (error) {
    next(error);
  }
};

export const updateAchievement = async (req, res, next) => {
  try {
    const achievement = await Achievement.findByPk(req.params.id);
    if (!achievement) return res.status(404).json({ message: 'Achievement not found.' });
    await achievement.update(req.body);
    res.json(achievement);
  } catch (error) {
    next(error);
  }
};

export const deleteAchievement = async (req, res, next) => {
  try {
    const achievement = await Achievement.findByPk(req.params.id);
    if (!achievement) return res.status(404).json({ message: 'Achievement not found.' });
    await achievement.destroy();
    res.json({ message: 'Achievement deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
