import axios from "axios";

export async function submitForm(formData, files, onUploadProgress) {
  const base=import.meta.env.VITE_API_BASE_URL;
  if (!base) throw new Error("Submission service is not configured.");
  const data=new FormData();
  Object.entries(formData).forEach(([key,value])=>{if(value!=null)data.append(key,String(value).trim());});
  Object.entries(files).forEach(([key,values])=>values.forEach(file=>data.append(key,file)));
  const response=await axios.post(`${base.replace(/\/$/,"")}/api/submit-form`,data,{timeout:90000,onUploadProgress});
  if(response.data?.success!==true)throw new Error("The server did not confirm the submission.");
  return response.data;
}
