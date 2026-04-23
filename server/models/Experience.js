import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Experience = sequelize.define('Experience', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false,
  },
  organization: DataTypes.STRING(200),
  description: DataTypes.TEXT,
  highlights: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  start_date: DataTypes.STRING(20),
  end_date: DataTypes.STRING(20),
  sort_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
}, {
  tableName: 'experience',
  timestamps: true,
  underscored: true,
});

export default Experience;
