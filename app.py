from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
from io import BytesIO
import base64
import os
import requests
import traceback
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

CLOUDFLARE_ACCOUNT_ID = os.getenv("CLOUDFLARE_ACCOUNT_ID")
CLOUDFLARE_API_TOKEN = os.getenv("CLOUDFLARE_API_TOKEN")
MODEL_NAME = "@cf/runwayml/stable-diffusion-v1-5-img2img"

@app.route("/generate", methods=["POST"])
def generate_design():
    try:
        data = request.json

        image_data = data.get("image")
        prompt = data.get("prompt", "")
        color_tone = data.get("color_tone", "")
        furniture = data.get("furniture", "")

        full_prompt = (
            f"Interior design, side walls in {color_tone} color tone, "
            f"with {furniture}. {prompt}"
        ).strip()

        if not image_data:
            return jsonify({"error": "image is required"}), 400

        if image_data.startswith("data:"):
            image_data = image_data.split(",", 1)[1]

        image_bytes = base64.b64decode(image_data)

        if not CLOUDFLARE_ACCOUNT_ID:
            raise Exception("Cloudflare Account ID missing in .env")

        # Cloudflare Workers AI img2img expects image bytes as a list of integers or binary
        # We'll use the JSON interface with the image as a list of ints for simplicity
        headers = {"Authorization": f"Bearer {CLOUDFLARE_API_TOKEN}"}
        url = f"https://api.cloudflare.com/client/v4/accounts/{CLOUDFLARE_ACCOUNT_ID}/ai/run/{MODEL_NAME}"
        
        payload = {
            "prompt": full_prompt,
            "image": list(image_bytes),
            "strength": 0.5
        }
        
        response = requests.post(url, headers=headers, json=payload)
        
        if response.status_code != 200:
            raise Exception(f"Cloudflare API Error: {response.status_code} - {response.text}")
            
        # Cloudflare returns the image directly as binary bytes
        output_image = Image.open(BytesIO(response.content))
        buffered = BytesIO()
        output_image.save(buffered, format="PNG")
        img_str = base64.b64encode(buffered.getvalue()).decode()

        return jsonify({
            "image": img_str,
            "prompt": full_prompt
        })

    except Exception as e:
        error_msg = traceback.format_exc()
        print(f"Error:\n{error_msg}")
        return jsonify({"error": str(e) or "Unknown error", "details": error_msg}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)