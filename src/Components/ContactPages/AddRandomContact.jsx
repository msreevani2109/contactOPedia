import React from "react";
import getRandomUser from "../../Utility/Api";

const AddRandomContact = ({ handleAddRandomContact }) => {
  const getRandomConatct = async () => {
    const response = await getRandomUser();
    if (response && response.results && response.results.length > 0) {
      const user = response.results[0];
      const formattedUser = {
        name: `${user.name.first} ${user.name.last}`,
        email: user.email,
        phone: user.phone,
      };
      console.log(formattedUser);
      handleAddRandomContact(formattedUser);
    }
  };
  return (
    <div>
      <button className="btn btn-success" onClick={getRandomConatct}>
        Add Random contact
      </button>
    </div>
  );
};

export default AddRandomContact;
