import React, { useState } from "react";
import Card from "./components/Card";

const App = () => {

  const [userName, setUserName] = useState('')
  const [userRole, setUserRole] = useState('')
  const [imageURL, setImageURL] = useState('')
  const [userDes, setUserDes] = useState('')
  const localData = JSON.parse(localStorage.getItem('all-users')) || []
const [allUsers, setAllUsers] = useState(localData)



  const submitHendler = (e) => {
    e.preventDefault()
    const oldUsers = [...allUsers]
    oldUsers.push({ userName, userRole, userDes, imageURL })
    setAllUsers(oldUsers)
    localStorage.setItem('all-users',JSON.stringify(oldUsers))
    setImageURL('')
    setUserName('')
    setUserDes('')
    setUserRole('')

  }
  const deletHandler = (idx) => {
    const copyUsers = [...allUsers]
    copyUsers.splice(idx, 1)
    setAllUsers(copyUsers)
    localStorage.setItem('all-users',JSON.stringify(copyUsers))

  }
  return (
    <div className="h-screen bg-black text-white pl-3">
      <form onSubmit={(e) => {
        submitHendler(e)
      }} className=" flex flex-wrap justify-center p-2 ">
        <input
          value={userName}
          onChange={(e) => {
            setUserName(e.target.value)
          }}
          className=" bg-gray-900 text-5 text-white border-2 px-5 py-2 rounded w-[45%] m-1" type="text" placeholder="Enter your Name" />
        <input
          value={imageURL}
          onChange={(e) => {
            setImageURL(e.target.value)
          }}
          className=" bg-gray-900 text-5 text-white border-2 px-5 py-2 rounded w-[45%] ml-2 m-1" type="text" placeholder="Image Url" />
        <input
          value={userRole}
          onChange={(e) => {
            setUserRole(e.target.value)
          }}
          className=" bg-gray-900 text-5 text-white border-2 px-5 py-2 rounded w-[45%] m-1 m-1" type="text" placeholder="Enter post" />
        <input
          value={userDes}
          onChange={(e) => {
            setUserDes(e.target.value)
          }}
          className=" bg-gray-900 text-5 text-white border-2 px-5 py-2 rounded w-[45%] ml-2 m-1" type="text" placeholder="Enter Description" />
        <button className="px-7 py-2 cursor-pointer active:scale-99 bg-emerald-700 rounded m-4 w-[91%]">Create User</button>

      </form>
      <div className="px-6 py-2 gap-4 flex flex-wrap">

        {allUsers.map((elem, idx) => (
          <Card
            key={idx}
            elem={elem}
            idx={idx}
            deletHandler={deletHandler}
          />
        ))}


      </div>
    </div>
  );
}

export default App;