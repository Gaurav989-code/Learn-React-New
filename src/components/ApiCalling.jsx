import axios from "axios";
import React, { useState } from "react";

const ApiCalling = () => {
  const [data, setData] = useState([]);

  const getData = async () => {
    const response = await axios.get("https://picsum.photos/v2/list");
    console.log(response.data);
    setData(response.data);
  };

  return (
    <div>
      <button onClick={getData}>get data</button>

      <div>
        {data.map((ele, ind) => (
          <div key={ind}>
            <h1>{ele.author}</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApiCalling;
