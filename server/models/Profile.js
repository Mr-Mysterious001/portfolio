import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Profile = sequelize.define('Profile', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  title: DataTypes.STRING(200),
  subtitle: DataTypes.STRING(200),
  bio: DataTypes.TEXT,
  summary: DataTypes.TEXT,
  location: DataTypes.STRING(200),
  email: DataTypes.STRING(100),
  phone: DataTypes.STRING(20),
  linkedin: DataTypes.STRING(255),
  github: DataTypes.STRING(255),
  resume_url: DataTypes.STRING(255),
  avatar_url: DataTypes.STRING(255),
}, {
  tableName: 'profile',
  timestamps: true,
  underscored: true,
});

export default Profile;
