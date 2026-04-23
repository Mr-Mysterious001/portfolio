import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Achievement = sequelize.define('Achievement', {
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
  type: {
    type: DataTypes.ENUM('award', 'certification', 'hackathon'),
    allowNull: false,
  },
  issuer: DataTypes.STRING(200),
  date: DataTypes.STRING(20),
  link: DataTypes.STRING(255),
  sort_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
}, {
  tableName: 'achievements',
  timestamps: true,
  underscored: true,
});

export default Achievement;
