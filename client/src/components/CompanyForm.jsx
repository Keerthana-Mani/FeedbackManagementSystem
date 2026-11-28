import React, { useState } from 'react';
import Button from '../components/Button';
import MailInputField from '../components/MailInputField';
import SelectInputField from '../components/SelectInputField';
import DateInputField from '../components/DateInputField';
import '../Styles/CompanyForm.css';
import { createCompany } from '../services/api.js';

export default function CompanyForm({ onSuccess }) {
  const [companyName, setCompanyName] = useState('');
  const [companyType, setCompanyType] = useState('');
  const [rounds, setRounds] = useState('1');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleCreate = async () => {
    if (!companyName || !companyType || !startDate) {
      setError('Please fill in company name, type, and start date.');
      return;
    }
    try {
      await createCompany({
        name: companyName,
        email: '',
        visitDate: startDate,
        role: companyType,
        status: 'pending',
        rounds: [{ name: `${companyType} Round`, date: startDate }]
      });
      setMessage('Company created successfully.');
      setError('');
      setCompanyName('');
      setCompanyType('');
      setRounds('1');
      setStartDate('');
      setEndDate('');
      if (typeof onSuccess === 'function') {
        onSuccess();
      }
    } catch (error) {
      setError(error.message || 'Failed to create company');
      setMessage('');
    }
  };

  return (
    <div className='container'>
      <h3 className='companyFormTitle'>Enter Company Details</h3>
      {message && <p className='form-success'>{message}</p>}
      {error && <p className='form-error'>{error}</p>}
      <MailInputField
        type='text'
        placeholder='Example Technologies Pvt'
        title='Name of the Company'
        value={companyName}
        onChange={(e) => setCompanyName(e.target.value)}
      />
      <SelectInputField
        title='Type of the Company'
        items={['Technology', 'Finance', 'Consulting', 'Other']}
        value={companyType}
        onChange={(e) => setCompanyType(e.target.value)}
      />
      <MailInputField
        type='number'
        placeholder='2'
        title='No. of Rounds'
        value={rounds}
        onChange={(e) => setRounds(e.target.value)}
      />
      <DateInputField title='Pick Start Date' value={startDate} onChange={(e) => setStartDate(e.target.value)} />
      <DateInputField title='Pick End Date' value={endDate} onChange={(e) => setEndDate(e.target.value)} />
      <Button label='Create Entry' variant='secondary' onClick={handleCreate} />
    </div>
  );
}
