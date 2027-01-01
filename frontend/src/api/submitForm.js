
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/submit-form`;

export const submitForm = async (formData, files) => {
  const data = new FormData();

  // Append text fields
  Object.entries(formData).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      data.append(key, value);
    }
  });

  // Append files
  Object.entries(files).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach(file => data.append(key, file));
    } else if (value) {
      data.append(key, value);
    }
  });

  try {
    const response = await axios.post(API_URL, data, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });

    return response.data;
  } catch (error) {
    console.error("Form submission error:", error);
    throw error;
  }
};
