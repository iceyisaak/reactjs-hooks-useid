import { useId, useState } from "react";

const UniqueID = () => {
  const id = useId();

  return (
    <div>
        <div>
            <label htmlFor={`${id}-email`}>Email</label>
            <input type="email" id={`${id}-email`} />
        </div>
        <div>
            <label htmlFor={`${id}-name`}>Name</label>
            <input type="text" id={`${id}-name`} />
        </div>
    </div>
  );
};

export default UniqueID;