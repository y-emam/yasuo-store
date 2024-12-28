import multer from 'multer';
import nextConnect from 'next-connect';
import fs from 'fs';

// Set up storage engine for multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = './uploads/';
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath);
        }
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    },
});

const upload = multer({ storage });

const handler = nextConnect();

// Middleware to parse the form data
handler.use(upload.single('image')) // Single image field
    .post((req, res) => {
        // Parse JSON part of the request
        const jsonData = JSON.parse(req.body.jsonData);

        // Access the uploaded file
        const uploadedFile = req.file;

        // Respond with the data
        res.status(200).json({ message: 'Data received successfully', jsonData, file: uploadedFile });
    });

export default handler;