const API_URL = 'http://localhost:5000'; // Change to your Flask backend URL

export const generateCustomDesign = async (imageData, prompt, colorTone, furniture) => {
    try {
      console.log("Sending request to API...");
      
      const response = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: imageData,
          prompt: prompt,
          color_tone: colorTone,
          furniture: furniture
        }),
      });
      
      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("API response received, status:", response.status);
      console.log("Response contains image data:", !!data.image);
      
      if (data.error) {
        throw new Error(data.error);
      }
      
      // Log the first 50 chars of the response image
      if (data.image) {
        console.log("Image data starts with:", data.image.substring(0, 50));
        console.log("Image data length:", data.image.length);
        return data.image; // Return just the base64 string
      } else {
        throw new Error("No image data in response");
      }
    } catch (error) {
      console.error('Error in API call:', error);
      throw error;
    }
  };