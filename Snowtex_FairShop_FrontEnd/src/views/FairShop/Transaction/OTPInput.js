import React, { useRef, useState, useEffect } from 'react';

const OTPInput = ({ command, onComplete }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);
  
  useEffect(() => {
    if (command?.startsWith('reset')) {
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  }, [command]);

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 1);
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // When all digits are filled, send back the full OTP
    // if (newOtp.every((digit) => digit !== '')) {
    //   onComplete?.(newOtp.join(''));
    // }
    onComplete?.(newOtp.join(''));
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={(ref) => (inputRefs.current[index] = ref)}
          value={digit}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          maxLength={1}
          style={{
            width: '40px',
            height: '40px',
            fontSize: '18px',
            textAlign: 'center',
            border: '1px solid #ccc',
            borderRadius: '4px',
            outline: 'none',
          }}
        />
      ))}
    </div>
  );
};

export default OTPInput;
