import { useRef,useState } from "react";
import { documents,validateFiles } from "../utils/formValidation";
import { submitForm } from "../api/submitForm";

export default function StepTwo({formData,files,setFiles,prevStep,onSuccess}) {
  const [errors,setErrors]=useState({});
  const [confirmed,setConfirmed]=useState(false);
  const [busy,setBusy]=useState(false);
  const [progress,setProgress]=useState(null);
  const [serverError,setServerError]=useState("");
  const [uncertain,setUncertain]=useState(false);
  const lock=useRef(false);
  const formRef=useRef(null);
  function changeFiles(event,key,multiple){
    const chosen=Array.from(event.target.files||[]);
    event.target.value="";
    if(!chosen.length)return;
    const issue=validateFiles(chosen,multiple);
    if(issue){setErrors(p=>({...p,[key]:issue}));return;}
    setFiles(p=>({...p,[key]:chosen}));
    setErrors(p=>({...p,[key]:""}));
  }
  function removeFile(key,index){
    setFiles(p=>({...p,[key]:p[key].filter((_,i)=>i!==index)}));
    setErrors(p=>({...p,[key]:""}));
  }
  async function submit(e){
    e.preventDefault();
    if(lock.current||uncertain)return;
    const found={};
    for(const [key,,multiple] of documents){const err=validateFiles(files[key]||[],multiple);if(err)found[key]=err;}
    if(!confirmed)found.confirmed="Confirm that you used entirely fictional information and sample files.";
    setErrors(found);
    if(Object.keys(found).length){formRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();return;}
    lock.current=true; setBusy(true);setServerError("");setProgress(null);
    try{
      const receipt=await submitForm(formData,files,event=>{if(Number.isFinite(event.total)&&event.total>0)setProgress(Math.min(100,Math.round(event.loaded/event.total*100)));});
      onSuccess(receipt);
    }catch(err){
      if(!err.response && (err.code==="ECONNABORTED"||err.code==="ERR_NETWORK")){
        setUncertain(true);
        setServerError("The connection ended before confirmation was received. Submission status is unknown. Do not submit again unless you have checked the previous result.");
      }else{
        setServerError("Submission could not be completed. Your details and files are still here. Please try again.");
      }
    }finally{lock.current=false;setBusy(false);}
  }
  return <form ref={formRef} className="form-step" onSubmit={submit} noValidate>
    <div className="step-heading"><h2 id="step-title" tabIndex={-1}>Upload sample documents</h2><p>PDF, JPG or PNG only, up to 5 MB per file. Never upload actual identity documents.</p></div>
    <div className="form-grid upload-grid">
      {documents.map(([key,label,multiple])=><div className="field upload-card" key={key}>
        <label htmlFor={key}>{label} <span className="required" aria-hidden="true">*</span></label>
        <p className="hint" id={key+"-hint"}>{multiple?"Up to 10 sample files":"One sample file"} · PDF, JPG, PNG · 5 MB max/file</p>
        <input type="file" id={key} name={key} accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" multiple={multiple} disabled={busy||uncertain} onChange={e=>changeFiles(e,key,multiple)} aria-required="true" aria-invalid={!!errors[key]} aria-describedby={key+"-hint"+(errors[key]?" "+key+"-error":"")}/>
        {(files[key]||[]).length>0?<ul className="file-list" aria-label={label+" selected files"}>{files[key].map((file,i)=><li key={file.name+"-"+i}><span className="file-name"><strong>✓</strong> {file.name} <small>({Math.max(1,Math.round(file.size/1024))} KB)</small></span><button type="button" className="text-button" onClick={()=>removeFile(key,i)} disabled={busy||uncertain} aria-label={"Remove "+file.name}>Remove</button></li>)}</ul>:<p className="hint">No file selected</p>}
        {errors[key]&&<p className="field-error" role="alert" id={key+"-error"}>{errors[key]}</p>}
      </div>)}
    </div>
    <section className="summary" aria-labelledby="review-title"><h3 id="review-title">Review before submitting</h3><dl><div><dt>Applicant</dt><dd>{formData.firstName} {formData.lastName}</dd></div><div><dt>College / course</dt><dd>{formData.college} · {formData.course==="Other"?formData.customCourse:formData.course}</dd></div><div><dt>Location</dt><dd>{formData.city==="Other"?formData.customCity:formData.city}, {formData.state}</dd></div><div><dt>Sample documents</dt><dd>{documents.filter(([key])=>files[key]?.length).length} of 6 categories selected</dd></div></dl></section>
    <label className="confirm-check"><input type="checkbox" name="confirmed" checked={confirmed} onChange={e=>{setConfirmed(e.target.checked);setErrors(p=>({...p,confirmed:""}));}} disabled={busy||uncertain} aria-invalid={!!errors.confirmed} aria-describedby={errors.confirmed?"confirmed-error":undefined}/> I confirm this is dummy data, not a real application.</label>
    {errors.confirmed&&<p className="field-error" id="confirmed-error" role="alert">{errors.confirmed}</p>}
    {serverError&&<p className="error-box" role="alert">{serverError}</p>}
    {busy&&<div className="submit-status" role="status" aria-live="polite">{progress===null?"Preparing submission…":progress<100?`Uploading files… ${progress}%`:"Files uploaded. Waiting for server confirmation…"}{progress!==null&&<progress max="100" value={progress} aria-label="Upload progress"/>}<p className="hint">The free hosting service may take up to a minute to start. Please wait.</p></div>}
    <div className="form-buttons"><button type="button" className="secondary" onClick={prevStep} disabled={busy||uncertain}>← Back</button><button type="submit" disabled={busy||uncertain}>{busy?"Submitting…":"Submit demo application"}</button></div>
  </form>;
}
