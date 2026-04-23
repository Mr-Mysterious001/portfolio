import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Project = sequelize.define('Project', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false,
  },
  description: DataTypes.TEXT,
  tech_stack: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  features: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  metrics: DataTypes.STRING(255),
  github_url: DataTypes.STRING(255),
  live_url: DataTypes.STRING(255),
  image_url: DataTypes.STRING(255),
  status: {
    type: DataTypes.ENUM('completed', 'ongoing'),
    defaultValue: 'completed',
  },
  sort_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
}, {
  tableName: 'projects',
  timestamps: true,
  underscored: true,
});

export default Project;
