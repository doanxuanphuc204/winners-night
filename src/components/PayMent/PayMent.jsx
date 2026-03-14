import { useState } from "react";
import styles from "./styles.module.scss";

function InputField({ label, placeholder, value, onChange, error }) {
  const { inputGroup, inputError, errorText } = styles;

  return (
    <div className={inputGroup}>
      <label>{label}</label>

      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={error ? inputError : ""}
      />

      {error && <p className={errorText}>{error}</p>}
    </div>
  );
}

export default function Register() {
  const {
    register,

    form,
    button,
    Numberscount,
    label,
    counterBox,
    counts,
    price,
    plus,
    minus,
  } = styles;
  const [count, setCount] = useState(1);
  const handleCountCre = () => {
    return setCount(count + 1);
  };
  const handleCountInc = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",
    title: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email";

    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.company.trim()) newErrors.company = "Company is required";
    if (!formData.title.trim()) newErrors.company = "Title is required";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validateErrors = validate();

    if (Object.keys(validateErrors).length > 0) {
      setErrors(validateErrors);
      return;
    }

    console.log("Form data:", formData);
    alert("Register Success!");
  };

  return (
    <section className={register}>
      <form className={form} onSubmit={handleSubmit}>
        <InputField
          label="First Name"
          placeholder="Your first name"
          value={formData.firstName}
          onChange={(v) => handleChange("firstName", v)}
          error={errors.firstName}
        />

        <InputField
          label="Last Name"
          placeholder="Your last name"
          value={formData.lastName}
          onChange={(v) => handleChange("lastName", v)}
          error={errors.lastName}
        />

        <InputField
          label="Email"
          placeholder="Email address"
          value={formData.email}
          onChange={(v) => handleChange("email", v)}
          error={errors.email}
        />

        <InputField
          label="Company"
          placeholder="Company name"
          value={formData.company}
          onChange={(v) => handleChange("company", v)}
          error={errors.company}
        />

        <InputField
          label="Phone"
          placeholder="Phone number"
          value={formData.phone}
          onChange={(v) => handleChange("phone", v)}
          error={errors.phone}
        />

        <InputField
          label="Title"
          placeholder="Your Title"
          value={formData.company}
          onChange={(v) => handleChange("company", v)}
          error={errors.company}
        />
        <div className={Numberscount}>
          <p className={label}>Number of Attendee(s)</p>

          <div className={counterBox}>
            <span className={counts}>{count}</span>
            <span className={price}>{180 * count} USD</span>{" "}
          </div>

          <button type="button" className={plus} onClick={handleCountCre}>
            +
          </button>

          <button type="button" className={minus} onClick={handleCountInc}>
            -
          </button>
        </div>
        <div className={styles.checkbox}>
          <input type="checkbox" />
          <p>
            By confirming this statement, I hereby acknowledge the accuracy of
            my information and agree to complete my payment of fee.
          </p>
        </div>

        <div className={styles.checkbox}>
          <input type="checkbox" />
          <p>
            Click here if you are a winner of the 2026 Asia Architecture Design
            Awards or the 2026 Asia Hospitality Awards.
          </p>
        </div>
        <button className={button}>PAYMENT</button>
      </form>
    </section>
  );
}
