import { useState, useEffect } from "react";

const stateCityMap = {
  Maharashtra: ["Mumbai", "Pune", "Nagpur"],
  Karnataka: ["Bengaluru", "Mysuru", "Hubli"],
  UttarPradesh: ["Lucknow", "Kanpur", "Agra"],
  TamilNadu: ["Chennai", "Coimbatore", "Madurai"],
  Delhi: ["New Delhi"],
  Other: ["Other"],
};

const StepOne = ({ formData, setFormData, nextStep }) => {
  const [localData, setLocalData] = useState(formData);
  const [cities, setCities] = useState([]);

  useEffect(() => {
    const selectedCities = stateCityMap[localData.state] || [];
    setCities(selectedCities);
  }, [localData.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if ((name === "phone" || name === "cgpa") && !/^\d*\.?\d*$/.test(value)) return;
    if (name === "pincode" && !/^\d{0,6}$/.test(value)) return;

    setLocalData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    const requiredFields = [
      "firstName", "lastName", "dob", "email", "phone", "gender", "address",
      "college", "course", "currentYear", "graduationYear", "cgpa",
      "state", "city", "pincode"
    ];

    for (let field of requiredFields) {
      if (
        !localData[field] ||
        (field === "city" && localData.city === "Other" && !localData.customCity) ||
        (field === "course" && localData.course === "Other" && !localData.customCourse)
      ) {
        alert("Please fill all required fields before continuing.");
        return;
      }
    }

    setFormData(localData);
    nextStep();
  };

  return (
    <div className="form-step">
      <h2>Step 1: Personal & Academic Details</h2>
      <div className="form-grid">
        <div className="dual-input">
          <input
            name="firstName"
            placeholder="First Name"
            onChange={handleChange}
            value={localData.firstName || ""}
          />
          <input
            name="lastName"
            placeholder="Last Name"
            onChange={handleChange}
            value={localData.lastName || ""}
          />
        </div>
        <input
  type="date"
  name="dob"
  onChange={handleChange}
  value={localData.dob || ""}
/>


        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          value={localData.email || ""}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          value={localData.phone || ""}
        />

        <div className="gender-group">
  {[
    { label: "Male", icon: "♂" },
    { label: "Female", icon: "♀" },
    { label: "Other", icon: "⚧" }
  ].map((g) => (
    <label
      key={g.label}
      className={`gender-option ${
        localData.gender === g.label ? "selected" : ""
      }`}
    >
      <span className="gender-icon">{g.icon}</span>
      {g.label}
      <input
        type="radio"
        name="gender"
        value={g.label}
        checked={localData.gender === g.label}
        onChange={handleChange}
      />
    </label>
  ))}
</div>


        <input
          name="address"
          placeholder="Address"
          onChange={handleChange}
          value={localData.address || ""}
        />

        <select
          name="state"
          onChange={handleChange}
          value={localData.state || ""}
        >
          <option value="">Select State</option>
          {Object.keys(stateCityMap).map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>

        <select
          name="city"
          onChange={handleChange}
          value={localData.city || ""}
        >
          <option value="">Select City</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>

        {localData.city === "Other" && (
          <input
            name="customCity"
            placeholder="Enter Custom City"
            onChange={handleChange}
            value={localData.customCity || ""}
          />
        )}

        <input
          name="pincode"
          placeholder="Pincode"
          onChange={handleChange}
          value={localData.pincode || ""}
        />

        <input
          name="college"
          placeholder="College Name"
          onChange={handleChange}
          value={localData.college || ""}
        />

        <select
          name="course"
          onChange={handleChange}
          value={localData.course || ""}
        >
          <option value="">Select Course</option>
          <option value="B.Tech">B.Tech</option>
          <option value="M.Tech">M.Tech</option>
          <option value="B.Sc">B.Sc</option>
          <option value="M.Sc">M.Sc</option>
          <option value="Other">Other</option>
        </select>

        {localData.course === "Other" && (
          <input
            name="customCourse"
            placeholder="Enter Custom Course"
            onChange={handleChange}
            value={localData.customCourse || ""}
          />
        )}

        <select
          name="currentYear"
          onChange={handleChange}
          value={localData.currentYear || ""}
        >
          <option value="">Current Year of Course</option>
          <option value="First Year">First Year</option>
          <option value="Second Year">Second Year</option>
          <option value="Third Year">Third Year</option>
          <option value="Fourth Year">Fourth Year</option>
        </select>

        <select
          name="graduationYear"
          onChange={handleChange}
          value={localData.graduationYear || ""}
        >
          <option value="">Year of Graduation</option>
          {Array.from({ length: 10 }, (_, i) => {
            const year = new Date().getFullYear() + i;
            return (
              <option key={year} value={year}>
                {year}
              </option>
            );
          })}
        </select>

        <input
          name="cgpa"
          placeholder="CGPA"
          onChange={handleChange}
          value={localData.cgpa || ""}
        />
      </div>

      <div className="form-buttons">
        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  );
};

export default StepOne;
