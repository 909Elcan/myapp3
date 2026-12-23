import React, { useState } from 'react'
import './Students.css'
export default function Students() {

  const [isRegistered, setIsRegistered] = useState(false);

  const [student, setStudent] = useState({
        name: "",
        info: {
            surname: "",
            age: "",
            city: ""
        }
  });


  const RegisterName=(e)=>{
     setStudent({
        ...student,
        name: e.target.value
     });
  };


  const SurnameAdd=(e)=>{
    setStudent({
        ...student,
        info: {
            ...student.info, 
            surname: e.target.value
        }
    })
  }

  const AgeAdd=(e)=>{
    setStudent({
        ...student,
        info: {
            ...student.info,
             age: e.target.value
        }
        
    })
  }

  const CityAdd=(e)=>{
    setStudent({
        ...student,
        info:{
            ...student.info,
            city: e.target.value
        }
    })
  }



  const handleRegister = () => {
    setIsRegistered(true);
  }
  return (
    <div className="container">
        <h1>Student Registration</h1>

      <div className="form">
         <section>
                <label>Name : <input value={student.name} onChange={RegisterName} /></label>
            </section>
            <section>
                <label>Surname : <input value={student.info.surname} onChange={SurnameAdd} /></label>
            </section>
            <section>
                <label>Age : <input type="number" value={student.info.age} onChange={AgeAdd} /></label>
            </section>
            <section>
                <label>City : <input value={student.info.city} onChange={CityAdd} /></label>
         </section>


        <button onClick={handleRegister}>Register</button>
      </div>

     <div className='InfoStudent'  
      style={{ display: isRegistered ? 'block' : 'none' }}>
        
        {isRegistered && (
            <p className="result">
                 <i>{student.name} {student.info.surname}</i>
            <br />
                 Age: {student.info.age}
            <br />
                 City: {student.info.city}
            </p>
        )}
     </div>
        

    </div>
  )
}
