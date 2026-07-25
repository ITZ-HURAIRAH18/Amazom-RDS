const sequelize = require('../config/database');
const User = require('./User');
const Todo = require('./Todo');

User.hasMany(Todo, { foreignKey: 'user_id' });
Todo.belongsTo(User, { foreignKey: 'user_id' });

const initDB = async () => {
  await sequelize.sync({ alter: false });
  console.log('Database synced');
};

module.exports = { sequelize, User, Todo, initDB };