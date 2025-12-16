import React from "react";
import Contact from "./Contact";

const GeneralContacts = ({
  contactList,
  favoriteClick,
  handleDelete,
  handleUpdateClick,
}) => {
  return (
    <div
      className="col-12 p-2"
      style={{ borderRadius: "10px", backgroundColor: "#323637" }}>
      <div className="text-center text-white-50">General Contacts</div>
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

export default GeneralContacts;
