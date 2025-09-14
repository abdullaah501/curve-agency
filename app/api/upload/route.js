import { v2 as cloudinary } from 'cloudinary';
import uniqid from 'uniqid';

export async function POST(req) {
  const formData = await req.formData();

  if (formData.has('file')) {
    const file = formData.get('file'); // Extract file from formData
    const chunks = [];

    // Read the file stream into a buffer
    for await (const chunk of file.stream()) {
      chunks.push(chunk);
    }

    const buffer = Buffer.concat(chunks);

    // Configure Cloudinary
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    // Generate a unique filename
    // const randomId = uniqid();
    // const ext = file.name.split('.').pop(); // Get file extension
    // const newFilename = `${randomId}.${ext}`; // Unique filename with extension

    // Upload to Cloudinary
    try {
      const uploadPromise = new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: process.env.CLOUDINARY_FOLDER || 'uploads',
            public_id: file?.name, // Use the unique ID (filename without extension)
            resource_type: 'auto', // Automatically detect file type
            overwrite: true, // Overwrite if the ID already exists
          },
          (error, result) => {
            if (error) reject(error);
            resolve(result);
          }
        );

        uploadStream.end(buffer); // Send the file buffer to Cloudinary
      });

      const result = await uploadPromise;

      // Return the Cloudinary file URL
      return Response.json({ url: result.secure_url });
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      return Response.json(
        { error: 'Failed to upload file to Cloudinary' },
        { status: 500 }
      );
    }
  }

  return Response.json({ error: 'No file provided' }, { status: 400 });
}
