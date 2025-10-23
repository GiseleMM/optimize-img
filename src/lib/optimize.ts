import sharp from "sharp";

// para guardar el archivo
// export const optimizeImage=async (image: Buffer<ArrayBufferLike>)=>{
//     try {
//         await sharp(image).jpeg({quality:20}).toFile("output.jpg");
        
//     } catch (error) {
//         console.log("error",error);
//     }
// }
// optimizeImage("escritorio.png");

export const optimizeImage=async (image: Buffer<ArrayBufferLike>)=>{
  return await sharp(image).jpeg({quality:40,mozjpeg:true}).toBuffer();
  
}