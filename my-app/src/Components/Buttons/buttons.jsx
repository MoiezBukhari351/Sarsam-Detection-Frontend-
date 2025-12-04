import React from 'react';
function Buttons({name,onClick}){  
  return(
      <div className='button' >
        <div>
        <button onClick={onClick}>{name}</button>
      </div>
    </div>
  );
}export default Buttons;