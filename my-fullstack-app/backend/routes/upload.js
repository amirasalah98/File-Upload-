const express= require('express')
const router= express.Router();
const File= require('../models/uploadSchema')
const fs= require('fs')
const path = require('path')


router.post('/',(req,res,next)=>{
    req.app.locals.upload.single('file')(req, res, async function (err) {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    try{
        const savedFile= await File.create({
            originalName: req.file.originalname,
            fileName: req.file.filename,
            path: req.file.path,
            size: req.file.size,
            mimetype: req.file.mimetype
        })
         res.json({
        message: 'File uploaded and saved to DB successfully',
        file: savedFile
    })
    }catch(dbErr){
        console.error('DB Save Error:', dbErr);
      res.status(500).json({ error: 'Failed to save file metadata' });
    }
   
    })
})
router.get('/', async (req, res) => {
  try {
    const files = await File.find().sort({ createdAt: -1 });
    res.json({ file: files });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch files' });
  }
});
router.delete('/:fileName', async (req, res) => {
const decodedFileName = decodeURIComponent(req.params.fileName);
  console.log('Delete request for:', decodedFileName);

  try {
    // const decodedFileName = decodeURIComponent(req.params.fileName);
const file = await File.findOneAndDelete({ fileName: decodedFileName });

    if (!file) {
      return res.status(404).json({ error: 'File not found in DB' });
    }

    // Delete file from disk
        const absoluteFilePath = path.resolve(__dirname, '..', file.path);

    fs.unlink(absoluteFilePath, (err) => {
      if (err) {
        console.error('File deletion failed:', err);
      } else {
        console.log('File deleted from disk successfully.');
      }
    });


    res.json({ message: 'File deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete file' });
  }
});
module.exports=router