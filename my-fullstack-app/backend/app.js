const express= require('express')
const cors = require('cors');
const path= require('path')
const multer= require('multer')
const dotenv= require('dotenv')
dotenv.config();

const mongoose= require('mongoose')

const app= express()
app.use(cors());
app.use(express.json())
app.use('/uploads',express.static(path.join(__dirname,'uploads')))

const storage= multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,'uploads/')
    },
    filename: function(req,file,cb){
        cb(null, Date.now()+ '-'+ file.originalname);
    }
})
const upload = multer({storage: storage})
app.locals.upload= upload;
const uploadRoutes= require('./routes/upload')
app.use('/upload',uploadRoutes)
mongoose.connect(process.env.URI)
.then(()=>{
    console.log('✅ Connected to MongoDB via Mongoose');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`))
})
.catch((err)=>{
       console.error('❌ MongoDB connection failed:', err);
    process.exit(1);
}
)
