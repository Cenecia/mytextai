const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Post = sequelize.define('Post', {
  post_text: {
    type: DataTypes.TEXT,
    allowNull: false
  }
}, {
  tableName: 'Posts',
  timestamps: true // This guarantees createdAt and updatedAt automatically
});

module.exports = Post;
