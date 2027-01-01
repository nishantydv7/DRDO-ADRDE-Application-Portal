import { useEffect,useRef,useState } from "react";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import "./styles/form.css";

export default function App(){
  const [step,setStep]=useState(1);
  const [formData,setFormData]=useState({});
  const [files,setFiles]=useState({});
  const [receipt,setReceipt]=useState(null);
  const first=useRef(true);
  useEffect(()=>{if(first.current){first.current=false;return;}window.scrollTo({top:0,left:0});document.getElementById("step-title")?.focus({preventScroll:true});},[step,receipt]);
  function reset(){setFormData({});setFiles({});setReceipt(null);setStep(1);}
  return <div className="app-wrapper">
    <header><h1>Summer Internship Application Form</h1><p>ADRDE internship project · Portfolio demonstration</p></header>
    <aside className="demo-notice" role="note"><strong>Unofficial portfolio demo</strong><p>This is not a DRDO application portal. Use fictional details and sample files only. Do not submit real Aadhaar cards, IDs, signatures or other personal documents.</p></aside>
    <nav className="progress-steps" aria-label="Application progress"><ol><li className={step===1&&!receipt?"current":"done"} aria-current={step===1&&!receipt?"step":undefined}><span aria-hidden="true">{step===2||receipt?"✓":"1"}</span> Personal &amp; academic</li><li className={receipt?"done":step===2?"current":""} aria-current={step===2&&!receipt?"step":undefined}><span aria-hidden="true">{receipt?"✓":"2"}</span> Documents &amp; review</li></ol></nav>
    <main>{receipt?<section className="form-step receipt" role="status"><span className="success-mark" aria-hidden="true">✓</span><h2 id="step-title" tabIndex={-1}>Demo application submitted successfully!</h2><p>The backend confirmed the test submission. This is not a real DRDO application.</p>{receipt.applicationId&&<p className="receipt-id">Test reference: <strong>{receipt.applicationId}</strong></p>}<p>All form fields have been cleared from this session.</p><button type="button" onClick={reset}>Start another demo</button></section>:step===1?<StepOne formData={formData} setFormData={setFormData} nextStep={()=>setStep(2)}/>:<StepTwo formData={formData} files={files} setFiles={setFiles} prevStep={()=>setStep(1)} onSuccess={r=>{setReceipt(r);setFormData({});setFiles({});}}/>}</main>
    <footer><h3>Trainee application portal prototype</h3><p>Independent student portfolio demonstration inspired by internship work at DRDO–ADRDE, Agra. Not an official government service.</p></footer>
  </div>;
}
