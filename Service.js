const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Service = sequelize.define('Service', {
  nome: DataTypes.STRING,
  valor: DataTypes.FLOAT,
  duracao_estimada: DataTypes.INTEGER
});

module.exports = Service;
