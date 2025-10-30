import Modal from "./Modal";
import "./App.css";
import { use, useState } from "react";
export default function LoanForm() {
  const [InputForm, setInputForm] = useState({
    fullName: "",
    phoneNumber: "",
    age: "",
    isEmployee: false,
    salaryRange: "",
  });
  const [ShowModal, setShowModal] = useState(false);
  const [ErrorMessage, setErrorMessage] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage(null);
    const { phoneNumber, age } = InputForm;
    if (age < 18 || age > 80) {
      setErrorMessage("Age must be at least 18");
    } else if (phoneNumber.length < 10 || phoneNumber.length > 15) {
      setErrorMessage("Phone Number must be between 10 to 15 digits");
    }
    setShowModal(true);
  }
  function onDivClick() {
    if (ShowModal) {
      setShowModal(false);
    }
  }
  // Example: Uncomment and complete this if you want to use isDisabled
  let isDisabled =
    InputForm.fullName === "" ||
    InputForm.phoneNumber === "" ||
    InputForm.age === "";

  return (
    <div className="flex" onClick={onDivClick}>
      <form className="loan-form">
        <h1>Requisting a Loan</h1>
        <hr />
        <label>Full Name:</label>
        <input
          value={InputForm.fullName}
          type="text"
          name="fullName"
          onChange={(e) => {
            setInputForm({ ...InputForm, fullName: e.target.value });
          }}
        />

        <label>phone Number:</label>
        <input
          value={InputForm.phoneNumber}
          type="text"
          name="phoneNumber"
          onChange={(e) => {
            setInputForm({ ...InputForm, phoneNumber: e.target.value });
          }}
        />

        <label>Age:</label>
        <input
          value={InputForm.age}
          type="number"
          name="age"
          onChange={(e) => {
            setInputForm({ ...InputForm, age: e.target.value });
          }}
        />

        <label>Are You A Employee ?</label>
        <input
          className="check"
          type="checkbox"
          name="isEmployee"
          checked={InputForm.isEmployee}
          onChange={(e) =>
            setInputForm({ ...InputForm, isEmployee: e.target.checked })
          }
        />

        <label>Salary:</label>
        <select
          value={InputForm.salaryRange}
          onChange={(e) => {
            setInputForm({ ...InputForm, salaryRange: e.target.value });
          }}
          name="salaryRange"
        >
          <option value="less than 500$">less than 500$</option>
          <option value="between 500$ to 2000$">between 500$ to 2000$</option>
          <option value="above than 2000$">above than 2000$</option>
        </select>

        <button
          onClick={(e) => {
            handleSubmit(e);
          }}
          disabled={isDisabled}
          className={isDisabled ? "disabled-btn" : ""}
          type="submit"
        >
          Submit Application
        </button>
      </form>
      <Modal ErrorMessage={ErrorMessage} ShowModal={ShowModal} />
    </div>
  );
}
