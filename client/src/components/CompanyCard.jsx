import { useState, useEffect } from "react";
import '../Styles/CompanyCard.css';
import { getCompanies } from '../services/api.js';

function CompanyCard() {
  const [companies, setCompanies] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCompanies = async () => {
      try {
        const data = await getCompanies();
        setCompanies(data);
      } catch (err) {
        setError(err.message || 'Unable to fetch companies');
      }
    };
    loadCompanies();
  }, []);

  const toggleCard = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <>
      {error && <p className='form-error'>{error}</p>}
      {companies.length === 0 ? (
        <p className='company-empty'>No companies available yet.</p>
      ) : (
        companies.map((company) => (
          <div className="company-card" key={company._id}>
            <div className="company-header" onClick={() => toggleCard(company._id)}>
              <p className="company-name">{company.name}</p>
              <span className="arrow">{openId === company._id ? "⌄" : "›"}</span>
            </div>
            {openId === company._id && (
              <div className="button-section">
                <p>Status: {company.status}</p>
                <p>Rounds: {company.rounds?.length || 0}</p>
              </div>
            )}
          </div>
        ))
      )}
    </>
  );
}

export default CompanyCard;
