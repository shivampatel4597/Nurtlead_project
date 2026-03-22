import React, { useRef, useState, useEffect } from 'react';
import { ImageUp } from 'lucide-react';

const Imageupload = ({ handleProfileImage, initialImage }) => {
  const imageInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(initialImage || null);

  // Keep preview in sync if initialImage changes (e.g., after fetching user)
  useEffect(() => {
    if (initialImage) {
      setPreview(initialImage);
    }
  }, [initialImage]);

  const handleInput = () => {
    if (imageInputRef.current) {
      imageInputRef.current.value = null; // reset input
    }
    imageInputRef.current.click();
  };

  const handleInputTrigger = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      handleProfileImage(selectedFile);
      console.log(selectedFile);
    }
  };

  return (
    <div className="flex items-center gap-10">
      <button
        type="button"
        onClick={handleInput}
        className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden"
      >
        {preview ? (
          <img
            src={preview}
            alt="Profile Preview"
            className="w-full h-full object-cover rounded-full"
          />
        ) : (
          <ImageUp color="gray" />
        )}
      </button>
      {file && <h1 className="text-sm">{file.name}</h1>}
      <input
        onChange={handleInputTrigger}
        type="file"
        accept="image/*"
        ref={imageInputRef}
        className="hidden"
      />
    </div>
  );
};

export default Imageupload;
