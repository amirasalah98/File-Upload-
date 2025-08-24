const mongoose= require('mongoose')
const fileSchema= new mongoose.Schema({
      originalName: String,
  fileName: String,
  path: String,
  size: Number,
  mimetype: String,
  uploadedAt: {
    type: Date,
    default: Date.now,
  }
})

module.exports= mongoose.model('File',fileSchema)