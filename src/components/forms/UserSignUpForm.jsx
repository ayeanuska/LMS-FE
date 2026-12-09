import React from "react";
import { userSingUpInputes } from "../../assets/form-data/UserAuthInput.js";
import useForm from "../../hooks/useForm";
import { Form } from "react-bootstrap";
import { Button } from "react-bootstrap";
import CustomInput from "../custom-input/CustomInput.jsx";

import { useDispatch } from "react-redux";
import { registerUserAction } from "../../features/users/userAction.js";
import { useNavigate } from "react-router-dom";

const UserSignUpForm = () => {
  const { form, setForm, handleOnChange, passwordErrors } = useForm({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleOnSubmit = async (e) => {
    e.preventDefault();

    const { confirmPassword, ...rest } = form;

    if (confirmPassword !== rest.password) {
      return alert("Password do not match");
    }
    const res = await dispatch(registerUserAction(rest));
    if (res?.status === "success") {
      navigate("/signin");
    }
  };

  console.log(passwordErrors);
  return (
    <div>
      <h3>Join our community !</h3>
      <hr />

      <Form onSubmit={handleOnSubmit}>
        {userSingUpInputes?.map((input) => (
          <CustomInput key={input.name} {...input} onChange={handleOnChange} />
        ))}
        <div className="py-3">
          <ul className="text-danger">
            {passwordErrors.length > 0 &&
              passwordErrors?.map((msg) => <li key={msg}>{msg}</li>)}
          </ul>
        </div>
        <Form.Group className="mb-3 d-grid" controlId="formBasicEmail">
          <Button type="submit" disabled={passwordErrors.length}>
            Sign Up Now
          </Button>
        </Form.Group>
      </Form>
    </div>
  );
};

export default UserSignUpForm;
