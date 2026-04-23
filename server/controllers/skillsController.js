import { Skill } from '../models/index.js';

export const getSkills = async (req, res, next) => {
  try {
    const skills = await Skill.findAll({ order: [['sort_order', 'ASC']] });
    res.json(skills);
  } catch (error) {
    next(error);
  }
};

export const createSkill = async (req, res, next) => {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json(skill);
  } catch (error) {
    next(error);
  }
};

export const updateSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByPk(req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found.' });
    await skill.update(req.body);
    res.json(skill);
  } catch (error) {
    next(error);
  }
};

export const deleteSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByPk(req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found.' });
    await skill.destroy();
    res.json({ message: 'Skill deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
