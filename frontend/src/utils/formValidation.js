export const stateCityMap = {
  "Andaman and Nicobar Islands": ["Sri Vijaya Puram"], "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati"],
  "Arunachal Pradesh": ["Itanagar"], Assam: ["Guwahati", "Dibrugarh"], Bihar: ["Patna", "Gaya", "Bhagalpur"],
  Chandigarh: ["Chandigarh"], Chhattisgarh: ["Raipur", "Bilaspur"], "Dadra and Nagar Haveli and Daman and Diu": ["Daman", "Silvassa", "Diu"],
  Delhi: ["New Delhi", "Delhi"], Goa: ["Panaji", "Margao"], Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
  Haryana: ["Gurugram", "Faridabad", "Panipat"], "Himachal Pradesh": ["Shimla", "Dharamshala"], "Jammu and Kashmir": ["Jammu", "Srinagar"],
  Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad"], Karnataka: ["Bengaluru", "Mysuru", "Hubballi", "Mangaluru"],
  Kerala: ["Thiruvananthapuram", "Kochi", "Kozhikode"], Ladakh: ["Leh", "Kargil"], Lakshadweep: ["Kavaratti"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Jabalpur", "Gwalior", "Sagar"], Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik"],
  Manipur: ["Imphal"], Meghalaya: ["Shillong"], Mizoram: ["Aizawl"], Nagaland: ["Kohima", "Dimapur"],
  Odisha: ["Bhubaneswar", "Cuttack", "Rourkela"], Puducherry: ["Puducherry"], Punjab: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala"],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota"], Sikkim: ["Gangtok"], "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli"],
  Telangana: ["Hyderabad", "Warangal"], Tripura: ["Agartala"], "Uttar Pradesh": ["Lucknow", "Kanpur", "Agra", "Noida", "Varanasi", "Prayagraj"],
  Uttarakhand: ["Dehradun", "Haridwar", "Haldwani"], "West Bengal": ["Kolkata", "Siliguri", "Durgapur"], Other: [],
};
export const citiesFor = state => state ? [...(stateCityMap[state] || []), "Other"] : [];
export const requiredFields = {
  firstName:"First name", lastName:"Last name", dob:"Date of birth", email:"Email", phone:"Phone number",
  gender:"Gender", address:"Address", state:"State / UT", city:"City", pincode:"Pincode", college:"College name",
  course:"Course", currentYear:"Current year", graduationYear:"Graduation year", cgpa:"CGPA"
};
export function validateDetails(d, today = new Date()) {
  const errors = {};
  for (const [k,label] of Object.entries(requiredFields)) if (!String(d[k] ?? "").trim()) errors[k] = label + " is required.";
  const maxDate = new Date(today.getTime() - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  if (d.dob && (!/^\d{4}-\d{2}-\d{2}$/.test(d.dob) || d.dob > maxDate || Number.isNaN(Date.parse(d.dob)))) errors.dob = "Enter a valid date of birth, not a future date.";
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) errors.email = "Enter a valid email address.";
  if (d.phone && !/^\d{10}$/.test(d.phone.trim())) errors.phone = "Enter exactly 10 digits.";
  if (d.pincode && !/^[1-9]\d{5}$/.test(d.pincode.trim())) errors.pincode = "Enter a valid 6-digit PIN code.";
  if (d.cgpa && (!/^\d+(\.\d{1,2})?$/.test(d.cgpa.trim()) || Number(d.cgpa)<0 || Number(d.cgpa)>10)) errors.cgpa = "Enter a CGPA from 0 to 10 (up to two decimals).";
  if (d.state && !Object.hasOwn(stateCityMap,d.state)) errors.state = "Choose a state or union territory.";
  if (d.city && !citiesFor(d.state).includes(d.city)) errors.city = "Choose a city for the selected state.";
  if (d.city === "Other" && !d.customCity?.trim()) errors.customCity = "Enter your city.";
  if (d.course === "Other" && !d.customCourse?.trim()) errors.customCourse = "Enter your course.";
  return errors;
}
export const documents = [
  ["noc","NOC letter",false],["aadhar","Aadhaar sample",false],["collegeid","College ID sample",false],
  ["marksheets","Marksheet samples",true],["signature","Signature sample",false],["police","Police verification sample",false]
];
export const MAX_FILE = 5*1024*1024;
export const MAX_MARKSHEETS = 10;
export const allowedTypes = ["application/pdf","image/jpeg","image/png"];
export function validateFiles(list, multiple=false) {
  if (!list.length) return "Select at least one sample file.";
  if (list.length > (multiple ? MAX_MARKSHEETS : 1)) return multiple ? "Choose up to 10 marksheets." : "Choose only one file.";
  for (const file of list) {
    if (!allowedTypes.includes(file.type)) return "Only PDF, JPG and PNG files are allowed.";
    if (file.size === 0 || file.size > MAX_FILE) return "Each file must be nonempty and no larger than 5 MB.";
  }
  return "";
}
