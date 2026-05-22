import React, { useState } from 'react';
import { Upload, FileText, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { handleAction } from '../../utils/alert';


export default function FileUploader({ onUpload }) {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  };

  const addFiles = (newFiles) => {
    const updatedFiles = newFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      progress: 0,
      status: 'uploading'
    }));
    setFiles([...files, ...updatedFiles]);
    
    // Simulate upload
    updatedFiles.forEach(fileObj => {
      let prog = 0;
      const interval = setInterval(() => {
        prog += 10;
        setFiles(prev => prev.map(f => f.id === fileObj.id ? { ...f, progress: prog } : f));
        if (prog >= 100) {
          clearInterval(interval);
          setFiles(prev => prev.map(f => f.id === fileObj.id ? { ...f, status: 'completed' } : f));
        }
      }, 200);
    });
  };

  return (
    <div className="uploader-container">
      <div 
        className={`upload-zone ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="upload-content">
          <div className="upload-icon">
            <Upload size={32} />
          </div>
          <h3>Drag and drop files here</h3>
          <p>Supported formats: PDF, Excel, CSV (Max 50MB)</p>
          <button className="btn-primary" onClick={(e) => { e.stopPropagation(); handleAction(); }}>Browse Files</button>
        </div>
      </div>

      <div className="file-list">
        <AnimatePresence>
          {files.map(file => (
            <motion.div 
              key={file.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="file-item"
            >
              <FileText size={24} className="file-icon" />
              <div className="file-info">
                <div className="file-meta">
                  <span className="file-name">{file.file.name}</span>
                  <span className="file-size">{(file.file.size / 1024).toFixed(1)} KB</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${file.progress}%` }}></div>
                </div>
                <div className="file-status">
                  {file.status === 'uploading' ? (
                    <span className="status-text">Uploading... {file.progress}%</span>
                  ) : (
                    <span className="status-text success"><CheckCircle2 size={12} /> Ready for AI Parsing</span>
                  )}
                </div>
              </div>
              <button 
                className="btn-remove" 
                onClick={() => setFiles(files.filter(f => f.id !== file.id))}
              >
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
