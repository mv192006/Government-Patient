
import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../App';
import { MedicalRecord } from '../types';

const MyRecords: React.FC = () => {
  const { user } = useAuth();
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({ description: '', fileName: '' });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('shms_records');
    if (saved) {
      const all = JSON.parse(saved);
      setRecords(all.filter((r: any) => r.patientId === user?.id));
    }
  }, [user]);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    // Auto-fill title if empty
    if (!formData.fileName) {
      setFormData(prev => ({ ...prev, fileName: file.name }));
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fileName) return;

    const newRecord: MedicalRecord = {
      id: Math.random().toString(36).substr(2, 9),
      patientId: user!.id,
      fileName: formData.fileName,
      fileType: selectedFile ? selectedFile.type || 'Document' : 'PDF / Image',
      uploadDate: new Date().toISOString().split('T')[0],
      description: formData.description
    };

    const updated = [newRecord, ...records];
    setRecords(updated);
    
    const allSaved = localStorage.getItem('shms_records');
    const existing = allSaved ? JSON.parse(allSaved) : [];
    localStorage.setItem('shms_records', JSON.stringify([newRecord, ...existing]));

    setIsUploading(false);
    setFormData({ description: '', fileName: '' });
    setSelectedFile(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Health Vault</h1>
          <p className="text-slate-500 font-medium">Your secure medical records and diagnostic history</p>
        </div>
        <button 
          onClick={() => setIsUploading(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-black flex items-center justify-center space-x-3 transition-all shadow-xl shadow-indigo-100 transform hover:-translate-y-1"
        >
          <i className="fas fa-cloud-arrow-up"></i>
          <span>Add New Record</span>
        </button>
      </div>

      {isUploading && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-xl w-full p-8 md:p-12 relative animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => {
                setIsUploading(false);
                setSelectedFile(null);
              }} 
              className="absolute top-8 right-8 w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors"
            >
              <i className="fas fa-times"></i>
            </button>
            
            <h2 className="text-3xl font-black text-slate-900 mb-2">Upload Record</h2>
            <p className="text-slate-500 font-medium mb-10">Select a file to save to your secure vault.</p>
            
            <form onSubmit={handleUpload} className="space-y-6">
              <div 
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`
                  border-3 border-dashed rounded-[2rem] p-10 text-center cursor-pointer transition-all duration-300 group
                  ${isDragging ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-200 bg-slate-50 hover:border-indigo-400 hover:bg-white'}
                  ${selectedFile ? 'border-green-400 bg-green-50/20' : ''}
                `}
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={onFileChange}
                  className="hidden" 
                  accept=".pdf,.jpg,.jpeg,.png"
                />
                
                {selectedFile ? (
                  <div className="animate-in fade-in zoom-in-90">
                    <div className="w-20 h-20 rounded-3xl bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-100">
                      <i className="fas fa-file-check text-3xl"></i>
                    </div>
                    <p className="text-lg font-black text-slate-800 line-clamp-1">{selectedFile.name}</p>
                    <p className="text-xs font-bold text-green-500 uppercase tracking-widest mt-1">
                      File Selected ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                    </p>
                    <button 
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFile(null);
                      }}
                      className="mt-4 text-[10px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-600 underline"
                    >
                      Remove File
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="w-20 h-20 rounded-3xl bg-white text-slate-300 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-slate-200 group-hover:text-indigo-500 group-hover:scale-110 transition-all duration-500">
                      <i className="fas fa-file-arrow-up text-3xl"></i>
                    </div>
                    <p className="text-xl font-black text-slate-800">Click to select files or drag and drop</p>
                    <p className="text-sm font-medium text-slate-400 mt-2">PDF, JPG or PNG (Max 10MB)</p>
                  </>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Document Title</label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. Blood Test Report May 2026"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 font-bold transition-all"
                    value={formData.fileName}
                    onChange={(e) => setFormData({...formData, fileName: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Notes (Optional)</label>
                  <textarea 
                    rows={3}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 font-medium transition-all resize-none"
                    placeholder="Add details about this record..."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  ></textarea>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={!formData.fileName || !selectedFile}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-5 rounded-[1.5rem] mt-4 shadow-xl shadow-indigo-200 transition-all transform hover:-translate-y-1 active:scale-[0.98]"
              >
                Complete Upload
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Record Name</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">File Type</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Saved On</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {records.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <i className="fas fa-folder-open text-3xl text-slate-200"></i>
                    </div>
                    <p className="text-lg font-bold text-slate-800">Your vault is empty</p>
                    <p className="text-sm text-slate-400 font-medium">Upload your first health document today.</p>
                  </td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                          <i className="fas fa-file-medical text-lg"></i>
                        </div>
                        <div>
                          <p className="text-sm font-black text-slate-900 mb-0.5">{record.fileName}</p>
                          <p className="text-xs text-slate-400 font-medium truncate max-w-[240px]">{record.description || 'No additional notes provided'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-3 py-1.5 bg-slate-100 text-slate-500 rounded-xl text-[10px] font-black uppercase tracking-widest">
                        {record.fileType.split('/')[1] || record.fileType}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-xs font-black text-slate-700">{new Date(record.uploadDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="w-10 h-10 bg-white border border-slate-200 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm">
                          <i className="fas fa-eye text-xs"></i>
                        </button>
                        <button className="w-10 h-10 bg-white border border-slate-200 text-slate-400 rounded-xl hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 transition-all shadow-sm">
                          <i className="fas fa-trash-can text-xs"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyRecords;
