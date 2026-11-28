import React, { useState } from 'react';
import MailInputField from './MailInputField';
import MultiLineInputField from './MultiLineInputField';
import Button from './Button';
import '../Styles/FeedbackForm.css';
import { createFeedback } from '../services/api.js';

export default function FeedbackForm({ onSuccess }) {
  const [form, setForm] = useState({
    studentEmail: '',
    companyName: '',
    roundNo: 1,
    numberOfQuestions: 0,
    subjects: '',
    topics: '',
    questions: '',
    constraints: '',
    advice: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (field) => (event) => {
    const value = field === 'roundNo' || field === 'numberOfQuestions' ? Number(event.target.value) : event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!form.studentEmail || !form.companyName) {
      setError('Please enter at least student email and company name.');
      return;
    }

    try {
      await createFeedback(form);
      setMessage('Feedback submitted successfully.');
      setError('');
      setForm({
        studentEmail: '',
        companyName: '',
        roundNo: 1,
        numberOfQuestions: 0,
        subjects: '',
        topics: '',
        questions: '',
        constraints: '',
        advice: ''
      });
      if (typeof onSuccess === 'function') {
        onSuccess();
      }
    } catch (err) {
      setError(err.message || 'Unable to submit feedback');
      setMessage('');
    }
  };

  return (
    <div className="feedback-form-panel">
      <h2>Add Feedback</h2>
      {message && <div className="form-success">{message}</div>}
      {error && <div className="form-error">{error}</div>}
      <MailInputField type="text" placeholder="student@example.com" title="Student Email" value={form.studentEmail} onChange={handleChange('studentEmail')} />
      <MailInputField type="text" placeholder="Company Name" title="Company Name" value={form.companyName} onChange={handleChange('companyName')} />
      <MailInputField type="number" placeholder="Round Number" title="Round No" value={form.roundNo} onChange={handleChange('roundNo')} />
      <MailInputField type="number" placeholder="Number of Questions" title="No. of Questions" value={form.numberOfQuestions} onChange={handleChange('numberOfQuestions')} />
      <MultiLineInputField placeholder="Enter subjects covered" title="Subjects" value={form.subjects} onChange={handleChange('subjects')} />
      <MultiLineInputField placeholder="Enter topics" title="Topics" value={form.topics} onChange={handleChange('topics')} />
      <MultiLineInputField placeholder="Enter questions asked" title="Questions" value={form.questions} onChange={handleChange('questions')} />
      <MultiLineInputField placeholder="Enter round constraints" title="Round Constraints" value={form.constraints} onChange={handleChange('constraints')} />
      <MultiLineInputField placeholder="Enter advice" title="Advice" value={form.advice} onChange={handleChange('advice')} />
      <Button label="Submit Feedback" variant="primary" onClick={handleSubmit} />
    </div>
  );
}
