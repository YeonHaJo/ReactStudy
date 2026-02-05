import React, { useState } from 'react';

//function InputBox(props) {
function InputBox({ setTextValue, text, memoInput }) {
  const updateValue = (e) => {
    setTextValue(e.target.value);
  };

  const handlekeyDown = (e) => {
    if (e.key == 'Enter') {
      memoInput();
    }
  };

  return (
    <div className="input-group">
      <input
        onChange={(e) => updateValue(e)}
        value={text}
        onKeyDown={(e) => handlekeyDown(e)}
      />
      <button onClick={memoInput}> input</button>
    </div>
  );
}

export default InputBox;
