import express, { Request, Response, urlencoded } from "express";
import cors from "cors";
import multer from "multer";
import { optimizeImage } from "./lib/optimize";
const app = express();

//set up server
app.use(cors());
app.use(express.static("public"));
app.use(express.json());
app.use(urlencoded({ extended: true }));


const storage = multer.memoryStorage();
const upload = multer({ storage });

app.post("/upload", upload.single("image"), async (req: Request, res: Response) => {
    console.log(req.body);
    console.log(req.file);
    if (!req.file || !req.file.buffer) return res.json({ success: false, message: "Can't read file" })

    const buffer = req.file.buffer;//Buffer<ArrayBufferLike>

    console.log(buffer);
    try {
        const bufferImg = await optimizeImage(buffer);
        res.set("Content-type", "image/jpeg");
        res.set("Content-Disposition", "attachment;filename=image-optimized.jpg");
        res.send(bufferImg);

    } catch (error) {
        console.log(error);
        res.json({ success: false, msg: `${(error as any).message}` });

    }
    res.json({ success: true, msg: "img optimized" });
})

app.listen(8888, () => console.log("server run on http://localhost:8888"));