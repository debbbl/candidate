import React, { useState, ChangeEvent } from "react";
import { Button, TextField } from "@mui/material";
import api from "../api/supabase";

const JobApplication = () => {
  const [resume, setResume] = useState<File | null>(null);

  const handleUpload = async () => {
    if (!resume) return;
    const formData = new FormData();
    formData.append("resume", resume);
    await api.post("/apply", formData);
    alert("Resume uploaded!");
  };

  // Add the event type here
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setResume(e.target.files?.[0] || null);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Upload Resume</h2>
      <TextField type="file" onChange={handleFileChange} />
      <Button onClick={handleUpload} variant="contained" sx={{ mt: 2 }}>
        Submit
      </Button>
    </div>
  );
};

export default JobApplication;