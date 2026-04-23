import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Skill = sequelize.define('Skill', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  category: {
    type: DataTypes.ENUM('Languages', 'ML/DS', 'NLP/GenAI', 'Libraries', 'Tools'),
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  icon: DataTypes.STRING(50),
  proficiency: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: { min: 0, max: 100 },
  },
  sort_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
}, {
  tableName: 'skills',
  timestamps: true,
  underscored: true,
});

export default Skill;
