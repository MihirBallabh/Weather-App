import React from 'react'
export default function Input (props) {
  const handleChange = (e) => {
    props.setCity(e.target.value);
  }
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      props.onSearch();
    }
  }
  
  return (
    <div>
      <input
        type="text"
        placeholder='Enter city name'
        value={props.city}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
    </div>
  )
}
