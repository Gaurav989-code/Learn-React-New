import React from "react";

const LocalStorage = () => {
  //   localStorage.clear();

  // localStorage.setItem('user','gaurav')
  // const user = localStorage.getItem('user')
  // console.log(user);

  // localStorage.removeItem('user')

  //   const user = {
  //     username: "gaurav",
  //     age: "18",
  //     city: "sangamner",
  //   };
  //   localStorage.setItem("user",JSON.stringify(user));

  const user1 = JSON.parse(localStorage.getItem("user"));
  console.log(user1);

  return <div>loacalstorage</div>;
};

export default LocalStorage;
