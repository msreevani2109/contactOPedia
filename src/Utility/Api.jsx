// const getRandomUser = async () => {
//   const url = new URL("https://randomuser.me/api/");
//   const response = await fetch(url);
//   if (!response.ok) {
//     throw new Error(`HTTP Error!status: ${response.status}`);
//   }
//   const data = await response.json();
//   return data;
// };
// export default getRandomUser;

import axios from "axios";
const getRandomUser = async () => {
  const url = new URL("https://randomuser.me/api/");
  const response = await axios.get(url);
  //console.log(response);
  return response.data;
};
export default getRandomUser;

/* In React , mostly we use axios because that has its own advantages.
axios has the direct endpoints like get,postput and delete
one of the good thing in axios, we do not need to do conversion
we do not need to add condition as response.ok because axios automatically throws the exception.
the response from api returned under data object, so return response.data.
we will be using axios rather than fetch because 
it simplifies the HTTP requests with built-in json parsing and automatic error handling
*/
