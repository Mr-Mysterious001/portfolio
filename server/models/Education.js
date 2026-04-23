import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Education = sequelize.define('Education', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  institution: {
    type: DataTypes.STRING(200),
    allowNull: false,
  },
  degree: DataTypes.STRING(100),
  field: DataTypes.STRING(100),
  grade: DataTypes.STRING(50),
  start_year: DataTypes.STRING(10),
  end_year: DataTypes.STRING(10),
  sort_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
}, {
  tableName: 'education',
  timestamps: true,
  underscored: true,
});

export default Education;
