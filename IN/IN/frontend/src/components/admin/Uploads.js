import React, { useState } from 'react';
import api from '../../utils/axios';
import './Uploads.css';

const Uploads = () => {
  const [activeTab, setActiveTab] = useState('exams');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage({ type: '', text: '' });
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage({ type: 'error', text: 'Please select a file' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    const formData = new FormData();
    formData.append('file', file);

    try {
      let endpoint = '';
      if (activeTab === 'exams') {
        endpoint = '/api/upload/exams';
      } else if (activeTab === 'classrooms') {
        endpoint = '/api/upload/classrooms';
      } else if (activeTab === 'faculty') {
        endpoint = '/api/upload/faculty';
      }

      const response = await api.post(endpoint, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      // Handle different response formats
      let messageText = response.data.message || 'Upload successful';
      if (activeTab === 'faculty') {
        // Faculty upload returns created, updated, errors
        const created = response.data.created || 0;
        const updated = response.data.updated || 0;
        const errors = response.data.errors || 0;
        const total = created + updated;
        messageText = `${messageText}. ${total} records processed (${created} created, ${updated} updated${errors > 0 ? `, ${errors} errors` : ''}).`;
      } else {
        // Exams and classrooms return count
        const count = response.data.count || 0;
        messageText = `${messageText}. ${count} records processed.`;
      }

      setMessage({
        type: 'success',
        text: messageText
      });
      setFile(null);
      document.getElementById('file-input').value = '';
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Upload failed'
      });
    } finally {
      setLoading(false);
    }
  };

  const getFileFormat = () => {
    if (activeTab === 'exams') {
      return {
        headers: ['Exam Name', 'Exam Date', 'Start Time', 'End Time', 'Subject', 'Room', 'Capacity'],
        example: 'Exam Name,Exam Date,Start Time,End Time,Subject,Room,Capacity\nMidterm Exam,2024-01-15,09:00,11:00,Mathematics,Room 101,50'
      };
    } else if (activeTab === 'classrooms') {
      return {
        headers: ['Room Number', 'Building', 'Capacity', 'Floor', 'Facilities'],
        example: 'Room Number,Building,Capacity,Floor,Facilities\nRoom 101,Main Building,50,1,Projector,Whiteboard'
      };
    } else {
      return {
        headers: ['Name', 'Email', 'Employee ID', 'Department', 'Designation', 'Password'],
        example: 'Name,Email,Employee ID,Department,Designation,Password\nJohn Doe,john@example.com,EMP001,Computer Science,Professor,password123'
      };
    }
  };

  const fileFormat = getFileFormat();

  return (
    <div className="uploads-page">
      <h1>File Uploads</h1>
      
      <div className="upload-tabs">
        <button
          className={`tab ${activeTab === 'exams' ? 'active' : ''}`}
          onClick={() => setActiveTab('exams')}
        >
          📚 Exam Timetable
        </button>
        <button
          className={`tab ${activeTab === 'classrooms' ? 'active' : ''}`}
          onClick={() => setActiveTab('classrooms')}
        >
          🏫 Classrooms
        </button>
        <button
          className={`tab ${activeTab === 'faculty' ? 'active' : ''}`}
          onClick={() => setActiveTab('faculty')}
        >
          👥 Faculty
        </button>
      </div>

      <div className="upload-card">
        <h2>Upload {activeTab === 'exams' ? 'Exam Timetable' : activeTab === 'classrooms' ? 'Classroom Details' : 'Faculty Details'}</h2>
        
        <div className="upload-info">
          <p>Supported formats: CSV, Excel (.xlsx, .xls)</p>
          <p>Required columns: {fileFormat.headers.join(', ')}</p>
        </div>

        <div className="file-upload-area">
          <input
            id="file-input"
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={handleFileChange}
            className="file-input"
          />
          {file && (
            <div className="file-info">
              <span>📄 {file.name}</span>
              <span>{(file.size / 1024).toFixed(2)} KB</span>
            </div>
          )}
        </div>

        {message.text && (
          <div className={`alert alert-${message.type === 'error' ? 'error' : 'success'}`}>
            {message.text}
          </div>
        )}

        <button
          onClick={handleUpload}
          className="btn btn-primary"
          disabled={loading || !file}
        >
          {loading ? 'Uploading...' : 'Upload File'}
        </button>

        <div className="format-example">
          <h3>Example Format:</h3>
          <pre>{fileFormat.example}</pre>
        </div>
      </div>
    </div>
  );
};

export default Uploads;

