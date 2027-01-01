import { useState, useRef } from "react";
import { stateCityMap, citiesFor, validateDetails } from "../utils/formValidation";

function Field({name,label,error,children,wide=false}) {
  return <div className={`field ${wide?"wide":""}`}>
    <label htmlFor={name}>{label} <span className="required" aria-hidden="true">*</span></label>
    {children}
    {error && <p className="field-error" id={name+"-error"}>{error}</p>}
  </div>;
}

export default function StepOne({formData,setFormData,nextStep}) {
  const [errors,setErrors] = useState({});
  const formRef=useRef(null);
  const change = e => {
    const {name,value}=e.target;
    setFormData(prev => {
      const next={...prev,[name]:value};
      if(name==="state"){next.city="";next.customCity="";}
      if(name==="city" && value!=="Other")next.customCity="";
      if(name==="course" && value!=="Other")next.customCourse="";
      return next;
    });
    setErrors(prev=>{const next={...prev};delete next[name];if(name==="state"){delete next.city;delete next.customCity;}if(name==="city")delete next.customCity;if(name==="course")delete next.customCourse;return next;});
  };
  const props = name=>({id:name,name,value:formData[name]||"",onChange:change,required:true,"aria-invalid":!!errors[name],"aria-describedby":errors[name]?name+"-error":undefined});
  const input=(name,label,extra={},wide=false)=><Field key={name} name={name} label={label} error={errors[name]} wide={wide}><input {...props(name)} {...extra}/></Field>;
  const select=(name,label,options,extra={})=><Field key={name} name={name} label={label} error={errors[name]}><select {...props(name)} {...extra}><option value="">Select {label.toLowerCase()}</option>{options.map(v=><option value={v} key={v}>{v}</option>)}</select></Field>;
  function submit(e){
    e.preventDefault();
    const found=validateDetails(formData);
    setErrors(found);
    if(Object.keys(found).length){const el=formRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`);el?.focus();return;}
    nextStep();
  }
  const now=new Date(), today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  return <form ref={formRef} className="form-step" noValidate onSubmit={submit}>
    <div className="step-heading"><h2 id="step-title" tabIndex={-1}>Personal &amp; academic details</h2><p>All fields marked with * are required. Use fictional details only.</p></div>
    {Object.keys(errors).length>0&&<p className="error-box" role="alert">Please correct the highlighted fields before continuing.</p>}
    <section aria-labelledby="personal-heading"><h3 id="personal-heading">Personal details</h3><div className="form-grid">
      {input("firstName","First name",{autoComplete:"off",placeholder:"e.g. Test"})}
      {input("lastName","Last name",{autoComplete:"off",placeholder:"e.g. Applicant"})}
      {input("dob","Date of birth",{type:"date",max:today})}
      <fieldset className="field gender-field"><legend>Gender <span className="required" aria-hidden="true">*</span></legend><div className="gender-group">{["Male","Female","Other"].map(g=><label className="gender-option" key={g}><input type="radio" name="gender" value={g} checked={formData.gender===g} onChange={change} required aria-invalid={!!errors.gender} aria-describedby={errors.gender?"gender-error":undefined}/>{g}</label>)}</div>{errors.gender&&<p className="field-error" id="gender-error">{errors.gender}</p>}</fieldset>
      {input("email","Email",{type:"email",autoComplete:"off",placeholder:"test@example.invalid"})}
      {input("phone","Phone number",{type:"tel",inputMode:"numeric",maxLength:10,autoComplete:"off",placeholder:"10 digits"})}
    </div></section>
    <section aria-labelledby="address-heading"><h3 id="address-heading">Address</h3><div className="form-grid">
      {input("address","Address",{autoComplete:"off",placeholder:"Example address"},true)}
      {select("state","State / UT",Object.keys(stateCityMap).sort((a,b)=>a==="Other"?1:b==="Other"?-1:a.localeCompare(b)))}
      {select("city","City",citiesFor(formData.state),{disabled:!formData.state})}
      {formData.city==="Other"&&input("customCity","Other city",{placeholder:"Enter city"})}
      {input("pincode","PIN code",{inputMode:"numeric",maxLength:6,placeholder:"6 digits"})}
    </div></section>
    <section aria-labelledby="academic-heading"><h3 id="academic-heading">Academic details</h3><div className="form-grid">
      {input("college","College name",{autoComplete:"off",placeholder:"Example College"},true)}
      {select("course","Course",["B.Tech","M.Tech","B.Sc","M.Sc","Other"])}
      {formData.course==="Other"&&input("customCourse","Other course",{placeholder:"Enter course"})}
      {select("currentYear","Current year",["First Year","Second Year","Third Year","Fourth Year"])}
      {select("graduationYear","Graduation year",Array.from({length:10},(_,i)=>String(now.getFullYear()+i)))}
      {input("cgpa","CGPA",{inputMode:"decimal",placeholder:"0–10"})}
    </div></section>
    <div className="form-buttons"><button type="submit">Next: Documents <span aria-hidden="true">→</span></button></div>
  </form>;
}
