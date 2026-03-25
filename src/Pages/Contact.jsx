import { useState, useRef } from "react"

function Contact() {

  const firstnameRef = useRef()
  const lastnameRef = useRef()
  const phoneRef = useRef()
  const emailRef = useRef()
  const addressRef = useRef()
  const messageRef = useRef()

  const [errors, setError] = useState({})


  const validateEmail = (email) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$/.test(email);
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const values = {
      firstname: firstnameRef.current.value.trim(),
      lastname: lastnameRef.current.value.trim(),
      email: emailRef.current.value.trim(),
      phone: phoneRef.current.value.trim(),
      address: addressRef.current.value.trim(),
      message: messageRef.current.value.trim(),
    }

    const newErrors = {}

    if(!values.firstname) newErrors.firstname = "First name is required"
    if(!values.lastname) newErrors.lastname = "Last name is required"
    if(!values.email) newErrors.email = "email is required"
    else if(!validateEmail(values.email)) newErrors.email = "Invalid Email Format"
    if(!values.phone) newErrors.phone = "phone is required"
    if(!values.address) newErrors.address = "address is required"
    if(!values.message) newErrors.message = "message is required"

    setError(newErrors)

    if(Object.keys(newErrors).length === 0 ){
      alert("From submitted successfully")
      firstnameRef.current.value = ""
      lastnameRef.current.value = ""
      emailRef.current.value = ""
      phoneRef.current.value = ""
      addressRef.current.value = ""
      messageRef.current.value = ""
    }
  }

  return (
    <div className='h-full dark:text-white dark:bg-zinc-800'>
      <div className='container mx-auto '>
        <h1 className='text-4xl font-bold text-center my-15'>Contact</h1>
        <form action="" className='w-[70%] mx-auto space-y-4 ' onSubmit={handleSubmit}>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4 '>
            <div>
              <input
                type="text"
                placeholder='First Name'
                ref={firstnameRef}
                className='w-full p-3 border border-gray-300 rounded-full outline-none dark:bg-zinc-900' />
                {errors.firstname && <p className="text-red-500 text-sm mt-1">{errors.firstname}  </p>}
            </div>
            <div>
              <input
                type="text"
                placeholder='Last Name'
                ref={lastnameRef}
                className='w-full p-3 border border-gray-300 rounded-full outline-none dark:bg-zinc-900' />
                {errors.lastname && <p className="text-red-500 text-sm mt-1">{errors.lastname}  </p>}
            </div>
            <div>
              <input
                type="text"
                placeholder='Email'
                ref={emailRef}
                className='w-full p-3 border border-gray-300 rounded-full outline-none dark:bg-zinc-900' />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}  </p>}
            </div>
            <div>
              <input
                type="text"
                placeholder='Phone'
                ref={phoneRef}
                className='w-full p-3 border border-gray-300 rounded-full outline-none dark:bg-zinc-900' />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}  </p>}
            </div>
          </div>
          <div>
              <input
                type="text"
                placeholder='address'
                ref={addressRef}
                className='w-full p-3 border border-gray-300 rounded-full outline-none dark:bg-zinc-900' />
                {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}  </p>}
            </div>
            <div>
              <textarea placeholder="Message" ref={messageRef} rows={5} className="w-full p-3 border border-gray-300 rounded-2xl outline-none resize-none dark:bg-zinc-900  "></textarea>
              {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}  </p>}
            </div>
                  
            <button type ="submit" className='px-10 py- rounded-full bg-sky-300 cursor-pointer mt-2 ' >Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Contact