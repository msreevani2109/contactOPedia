import React from "react";
import Contact from "./Contact";

const FavoriteContacts = ({
  contactList,
  favoriteClick,
  handleDelete,
  handleUpdateClick,
}) => {
  console.log(contactList);
  return (
    <div
      className="col-12 p-2"
      style={{ borderRadius: "10px", backgroundColor: "#323637" }}>
      <div className="text-center text-white-50">Favorites</div>
      <div className="p-2">
        {contactList.map((c, i) => (
          <Contact
            key={i}
            contact={c}
            favoriteClick={favoriteClick}
            handleDelete={handleDelete}
            handleUpdateClick={handleUpdateClick}
          />
        ))}
      </div>
    </div>
  );
};

export default FavoriteContacts;
