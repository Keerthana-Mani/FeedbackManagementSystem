import React, { useState, useEffect } from 'react';
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi';
import '../Styles/FeedbackList.css';
import Button from './Button';
import MailInputField from './MailInputField.jsx';
import MultiLineInputField from './MultiLineInputField.jsx';
import { getFeedback, createFeedback } from '../services/api.js';

export default function FeedbackList() {
  const [feedbackItems, setFeedbackItems] = useState([]);
  const [selectedMail, setSelectedMail] = useState(null);
  const [newFeedback, setNewFeedback] = useState({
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

  useEffect(() => {
    const loadFeedback = async () => {
      try {
        const data = await getFeedback();
        setFeedbackItems(data);
      } catch (err) {
        setError(err.message || 'Unable to load feedback');
      }
    };
    loadFeedback();
  }, []);

  const handleFormButton = (mail) => {
    setSelectedMail(mail);
    setNewFeedback((prev) => ({ ...prev, studentEmail: mail }));
  };

  const handleSubmit = async () => {
    try {
      await createFeedback(newFeedback);
      setMessage('Feedback submitted successfully.');
      setSelectedMail(null);
      setNewFeedback({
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
      const data = await getFeedback();
      setFeedbackItems(data);
    } catch (err) {
      setError(err.message || 'Failed to submit feedback');
    }
  };

  return (
    <>
      {message && <div className='form-message'>{message}</div>}
      {error && <div className='form-error'>{error}</div>}
      {selectedMail === null ? (
        <div className='FeedbackList'>
          {feedbackItems.length === 0 ? (
            <p>No feedback submissions yet.</p>
          ) : (
            feedbackItems.map((item) => (
              <div
                key={item._id}
                className='FeedbackList-item'
                onClick={() => handleFormButton(item.studentEmail)}
              >
                <div>
                  <p className='mail'>{item.studentEmail}</p>
                  <p className='companyname'>{item.companyName}</p>
                  <p className='roundNo'>Round {item.roundNo}</p>
                </div>
                <FiChevronRight className='goicon' />
              </div>
            ))
          )}
        </div>
      ) : (
        <div className='FeedbackForm-Container'>
          <div className='header'>
            <FiChevronLeft className='icon' onClick={() => setSelectedMail(null)} />
            <div className='company-info'>
              <p className='title'>{selectedMail}</p>
              <p className='round-name'>{newFeedback.companyName || 'New feedback'}</p>
            </div>
          </div>

          <h4 className='res-head'>Feedback</h4>
          <div className='inputList'>
            <MailInputField
              type='text'
              placeholder='Company name'
              title='Company Name'
              value={newFeedback.companyName}
              onChange={(e) => setNewFeedback((prev) => ({ ...prev, companyName: e.target.value }))}
            />
            <MailInputField
              type='number'
              placeholder='0'
              title='No. of Questions'
              value={newFeedback.numberOfQuestions}
              onChange={(e) => setNewFeedback((prev) => ({ ...prev, numberOfQuestions: Number(e.target.value) }))}
            />
            <MailInputField
              type='number'
              placeholder='1'
              title='Round Number'
              value={newFeedback.roundNo}
              onChange={(e) => setNewFeedback((prev) => ({ ...prev, roundNo: Number(e.target.value) }))}
            />
            <MultiLineInputField
              placeholder='OPPS, Networking, etc'
              title='Subjects'
              value={newFeedback.subjects}
              onChange={(e) => setNewFeedback((prev) => ({ ...prev, subjects: e.target.value }))}
            />
            <MultiLineInputField
              placeholder='List the Topics you remember'
              title='Topics'
              value={newFeedback.topics}
              onChange={(e) => setNewFeedback((prev) => ({ ...prev, topics: e.target.value }))}
            />
            <MultiLineInputField
              placeholder='List the Questions you remember'
              title='Questions'
              value={newFeedback.questions}
              onChange={(e) => setNewFeedback((prev) => ({ ...prev, questions: e.target.value }))}
            />
            <MultiLineInputField
              placeholder='Mention the constraints of that round'
              title='Round Constraints'
              value={newFeedback.constraints}
              onChange={(e) => setNewFeedback((prev) => ({ ...prev, constraints: e.target.value }))}
            />
            <MailInputField
              type='text'
              placeholder='Give advice to the juniors'
              title='Advice'
              value={newFeedback.advice}
              onChange={(e) => setNewFeedback((prev) => ({ ...prev, advice: e.target.value }))}
            />
          </div>
          <div className='bntCont'>
            <Button label='Add to Feedback' variant='primary' onClick={handleSubmit} />
          </div>
        </div>
      )}
    </>
  );
}
