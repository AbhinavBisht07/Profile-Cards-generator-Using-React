import React, { useState } from 'react'
import Card from './components/Card';

const App = () => {
  const [userName, setUserName] = useState("");
  const [imgUrl, setImgUrl] = useState("")
  const [userRole, setUserRole] = useState("");
  const [userDesc, setUserDesc] = useState("");

  const [allUsers, setAllUsers] = useState([]);

  function submitHandler(e) {
    e.preventDefault();
    // console.log("form submitted");
    // console.log(userName, imgUrl, userRole, userDesc);

    setAllUsers([...allUsers, { userName, imgUrl, userRole, userDesc }]);

    setUserName("");
    setImgUrl("");
    setUserRole("");
    setUserDesc("");
  }

  function deleteCardHandler(idx){
    // console.log("Card deleted");
    const copyUsers = [...allUsers];
    console.log(copyUsers);
    copyUsers.splice(idx, 1);
    setAllUsers([...copyUsers]);
  }

  return (
    <div className='h-screen bg-black text-white'>

      <form onSubmit={(e) => {
        submitHandler(e);
      }} className='px-2 py-2 flex flex-wrap'>

        <input
          value={userName}
          onChange={(e) => {
            // console.log(e.target.value);
            setUserName(e.target.value);
          }}
          className='text-xl font-semibold border-2 px-5 py-2 rounded m-2 lg:w-[48%]'
          type="text"
          placeholder='Enter your name' />

        <input
          value={imgUrl}
          onChange={(e) => {
            setImgUrl(e.target.value);
          }}
          className='text-xl font-semibold border-2 px-5 py-2 rounded m-2 lg:w-[48%]'
          type="text"
          placeholder='Profile img URL' />

        <input
          value={userRole}
          onChange={(e) => {
            setUserRole(e.target.value);
          }}
          className='text-xl font-semibold border-2 px-5 py-2 rounded m-2 lg:w-[48%]'
          type="text"
          placeholder='Enter Role' />

        <input
          value={userDesc}
          onChange={(e) => {
            setUserDesc(e.target.value);
          }}
          className='text-xl font-semibold border-2 px-5 py-2 rounded m-2 lg:w-[48%]'
          type="text"
          placeholder='Enter description' />


        <button className='px-5 py-2 bg-emerald-600 rounded m-2 w-[97%] cursor-pointer active:scale-[0.9] transition duration-300 ease-in-out'>Create User</button>
      </form>

      <div className='px-4 py-10 flex flex-wrap gap-4'>
        {allUsers.map(function (elem, idx) {
         return <Card elem={elem} idx={idx} deleteCardHandler={deleteCardHandler} />
        })}
      </div>

    </div>
  )
}

export default App
