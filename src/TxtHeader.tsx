// import { useState } from "react";

function TxtHeader({ title, txsize, status }: { title: string; txsize: string, status: boolean }) {
  // const [status] = useState(true); // true = เขียว, false = แดง

  return (
    <h1
      style={{ fontSize: ${txsize}px }}
      className={status ? "green-txt" : "red-txt"}
    >
      {title}
    </h1>
  );
}

export default TxtHeader;