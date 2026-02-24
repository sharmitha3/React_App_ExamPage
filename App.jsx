import { useEffect, useRef, useState } from "react";

function ExamPage() {

  const [isSubmitted, setIsSubmitted] = useState(false);

  const inputRef = useRef(null);

  const timerRef = useRef(0);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      timerRef.current += 1;
      console.log("time:", timerRef.current);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = () => {
    setIsSubmitted(true); 
    alert("exam submitted ");
  };

  return (
    <div>
      <h2>Online Examination</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="answer"
      />

      <br /><br />

      <button
        onClick={handleSubmit}
        disabled={isSubmitted}
      >
        Submit
      </button>
    </div>
  );
}
export default ExamPage;
