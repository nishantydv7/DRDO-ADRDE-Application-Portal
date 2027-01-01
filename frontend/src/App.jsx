import { useState } from 'react';
import StepOne from './components/StepOne';
import StepTwo from './components/StepTwo';
import './styles/form.css';

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});

  return (
    <div className="app-wrapper">
      <header>
        <h1>Summer Internship Application Form</h1>
      </header>

      <main>
        {step === 1 && <StepOne formData={formData} setFormData={setFormData} nextStep={() => setStep(2)} />}
        {step === 2 && <StepTwo formData={formData} prevStep={() => setStep(1)} />}
      </main>

      <footer>
        <h3>Contact - DRDO ADRDE</h3>
        <p>DRDO Advanced Systems Laboratory</p>
        <p>Email: adrde@drdo.in | Phone: +91-1234-567890</p>
        <p>Address: ADRDE, Agra, Uttar Pradesh - 282001, India</p>
      </footer>
    </div>
  );
}

export default App;
