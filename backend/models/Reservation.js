const mongoose = require("mongoose")

const ReservationSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  date: String,
  message: String
})

module.exports = mongoose.model("Reservation", ReservationSchema)