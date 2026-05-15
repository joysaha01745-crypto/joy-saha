import React, { useState } from "react";
import { Upload, X, CheckCircle2 } from "lucide-react";
import axios from "axios";
import { toast } from "react-hot-toast";

interface ImageUploadProps {
  onUploadSuccess: (url: string) => void;
  currentImage?: string;
  label?: string;
}

export default function ImageUpload({ onUploadSuccess, currentImage, label = "Upload Image" }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentImage);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Preview
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);

    // Upload
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post("/api/upload", formData, {
        headers: { 
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`
        }
      });
      onUploadSuccess(res.data.url);
      toast.success("Image uploaded successfully");
    } catch (err) {
      toast.error("Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">{label}</label>
      
      <div className={`relative group border-2 border-dashed rounded-3xl overflow-hidden transition-all h-64 flex items-center justify-center ${
        preview ? 'border-transparent' : 'border-gray-200 hover:border-primary/30'
      }`}>
        {preview ? (
          <>
            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
              <label className="bg-white text-headline px-6 py-3 rounded-2xl font-bold text-sm cursor-pointer hover:scale-105 transition-transform flex items-center gap-2">
                <Upload className="w-4 h-4" />
                Change
                <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
              </label>
              <button 
                onClick={() => setPreview(undefined)}
                className="bg-white/20 backdrop-blur-md text-white p-3 rounded-2xl hover:bg-red-500 transition-colors"
                type="button"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </>
        ) : (
          <label className="flex flex-col items-center gap-4 cursor-pointer p-8 w-full h-full justify-center">
            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/5 transition-all">
              <Upload className="w-8 h-8 text-gray-300 group-hover:text-primary transition-colors" />
            </div>
            <div className="text-center">
              <p className="font-bold text-headline">Drop your image here</p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG or WEBP (Max 5MB)</p>
            </div>
            <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
          </label>
        )}

        {uploading && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4 z-20">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="font-bold text-primary animate-pulse">Uploading...</p>
          </div>
        )}
      </div>

      {preview && !uploading && (
        <p className="flex items-center gap-2 text-xs font-bold text-green-500 uppercase tracking-widest px-2">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Ready to save
        </p>
      )}
    </div>
  );
}
