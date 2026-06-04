import { useState } from "react";

export default function useValidationError(validate: () => void) {
  const [error, setError] = useState("");

  const checkError = () => {
    try {
      validate();
    } catch (err) {
      setError(err.message);
      return;
    }
    setError("");
  };

  return { error, checkError };
}
