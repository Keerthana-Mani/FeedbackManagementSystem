import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Company from '../models/Company.js';
import Feedback from '../models/Feedback.js';

const seedData = async () => {
  const hashedPassword = await bcrypt.hash('Password123', 10);
  const sampleUsers = [
    { name: 'Coordinator', email: 'coordinator@feedback.com', password: hashedPassword, role: 'coordinator' },
    { name: 'Placement Cell', email: 'placement@feedback.com', password: hashedPassword, role: 'placement' },
    { name: 'Student', email: 'student@feedback.com', password: hashedPassword, role: 'student' }
  ];

  for (const sampleUser of sampleUsers) {
    const existingUser = await User.findOne({ where: { email: sampleUser.email } });
    if (!existingUser) {
      await User.create(sampleUser);
      console.log(`Seeded user: ${sampleUser.email}`);
    }
  }

  const sampleCompanies = [
    {
      name: 'Soliton Technologies',
      email: 'contact@soliton.com',
      visitDate: new Date(),
      role: 'Technology',
      status: 'confirmed',
      rounds: [{ name: 'Round 1', date: new Date() }, { name: 'Round 2', date: new Date() }]
    },
    {
      name: 'Mr Cooper',
      email: 'hr@mrcooper.com',
      visitDate: new Date(),
      role: 'Finance',
      status: 'pending',
      rounds: [{ name: 'Round 1', date: new Date() }]
    }
  ];

  for (const sampleCompany of sampleCompanies) {
    const existingCompany = await Company.findOne({ where: { name: sampleCompany.name } });
    if (!existingCompany) {
      await Company.create(sampleCompany);
      console.log(`Seeded company: ${sampleCompany.name}`);
    }
  }

  const sampleFeedback = [
    {
      studentEmail: 'student@feedback.com',
      companyName: 'Soliton Technologies',
      roundNo: 2,
      numberOfQuestions: 5,
      subjects: 'Networking, OS',
      topics: 'DNS, process scheduling',
      questions: 'What is TCP? Explain scheduling.',
      constraints: 'Limited time and noisy room',
      advice: 'Prepare the fundamentals and practice mocks',
      status: 'pending'
    },
    {
      studentEmail: 'student@feedback.com',
      companyName: 'Mr Cooper',
      roundNo: 1,
      numberOfQuestions: 3,
      subjects: 'Aptitude',
      topics: 'Logical reasoning, Quant',
      questions: 'Data sufficiency, puzzle questions',
      constraints: 'Strict time pressure',
      advice: 'Solve timed quizzes daily',
      status: 'reviewed'
    }
  ];

  for (const sampleEntry of sampleFeedback) {
    const existingFeedback = await Feedback.findOne({
      where: {
        studentEmail: sampleEntry.studentEmail,
        companyName: sampleEntry.companyName,
        roundNo: sampleEntry.roundNo
      }
    });
    if (!existingFeedback) {
      await Feedback.create(sampleEntry);
      console.log(`Seeded feedback for ${sampleEntry.companyName}`);
    }
  }
};

export default seedData;
