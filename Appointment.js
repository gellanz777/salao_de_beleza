const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Service = require('./Service');

const Appointment = sequelize.define('Appointment', {
  cliente_nome: DataTypes.STRING,
  data_inicio: DataTypes.DATE,
  data_fim: DataTypes.DATE,
  tempo_real: DataTypes.FLOAT,
  valor_cobrado: DataTypes.FLOAT
});

Service.hasMany(Appointment);
Appointment.belongsTo(Service);

module.exports = Appointment;
