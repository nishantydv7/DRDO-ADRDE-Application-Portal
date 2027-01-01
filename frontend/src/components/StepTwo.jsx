import { useState } from 'react';
import axios from 'axios';

const StepTwo = ({ formData, prevStep }) => {
  const [files, setFiles] = useState({
    noc: null,
    aadhar: null,
    collegeid: null,
    marksheets: [],
    signature: null, 
    police: null,
  });

  const handleFileChange = (e) => {
    const { name, files: selectedFiles } = e.target;
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];

    // Handle multiple files for 'marksheets' field
    if (name === 'marksheets') {
      const validFiles = Array.from(selectedFiles).filter(file =>
        allowedTypes.includes(file.type)
      );

      if (validFiles.length !== selectedFiles.length) {
        alert('Only PDF, JPG, and PNG files are allowed for Marksheets.');
        return;
      }

      setFiles((prev) => ({ ...prev, [name]: validFiles }));
    } else {
      // Handle single file uploads
      const file = selectedFiles[0];
if (!file) return;

if (!allowedTypes.includes(file.type)) {
  alert('Only PDF, JPG, and PNG files are allowed.');
  return;
}


      setFiles((prev) => ({ ...prev, [name]: file }));
    }
  };

  const handleSubmit = async () => {
    const requiredDocs = ['noc', 'aadhar', 'collegeid', 'marksheets', 'signature', 'police'];

    // Check if all required documents are uploaded
    for (let doc of requiredDocs) {
      if (!files[doc] || (Array.isArray(files[doc]) && files[doc].length === 0)) {
        alert(`Please upload the ${doc} document.`);
        return;
      }
    }

    const formDataToSubmit = new FormData();

    // Append all fields from StepOne
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
      formDataToSubmit.append(key, value);}
    });

    // Append files
    Object.entries(files).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach(file => formDataToSubmit.append(key, file));
      } else if (value) {
        formDataToSubmit.append(key, value);
      }
    });

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/submit-form`, formDataToSubmit, {
  headers: { "Content-Type": "multipart/form-data" }
});

      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert('Submission failed. Please try again.');
    }
  };

  return (
    <div className="form-step">
      <h2>Step 2: Upload Documents</h2>
      <div className="form-grid">
        {/* File upload inputs */}
        <div className="file-input-wrapper">
          <label htmlFor="noc">Upload NOC Letter</label>
          <input type="file" name="noc" onChange={handleFileChange} />
        </div>
        <div className="file-input-wrapper">
          <label htmlFor="aadhar">Upload Aadhar Card</label>
          <input type="file" name="aadhar" onChange={handleFileChange} />
        </div>
        <div className="file-input-wrapper">
          <label htmlFor="collegeid">Upload College ID</label>
          <input type="file" name="collegeid" onChange={handleFileChange} />
        </div>
        <div className="file-input-wrapper">
          <label htmlFor="marksheets">Upload Marksheets</label>
          <input type="file" name="marksheets" multiple onChange={handleFileChange} />
        </div>
        <div className="file-input-wrapper">
          <label htmlFor="signature">Upload Signature</label>
          <input type="file" name="signature" onChange={handleFileChange} />
        </div>
        <div className="file-input-wrapper">
          <label htmlFor="police">Upload Police Verification</label>
          <input type="file" name="police" onChange={handleFileChange} />
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="form-buttons">
        <button type="button" onClick={prevStep}>Back</button>
        <button type="button" onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
};

export default StepTwo;
