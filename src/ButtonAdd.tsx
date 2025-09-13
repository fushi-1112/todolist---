import { useState } from 'react';

function buttonAdd() {
    const [count, setCount] = useState(0);
    const [fontSize, setFontSize] = useState(32)
    return (
    <>
    <button onClick={() => {
          setCount((count) => count + 1);
          setFontSize((size) => size + 1); // เพิ่มขนาด 4px
        }}>
          Count {count}
        </button>
    </>
  );
}

export default buttonAdd;