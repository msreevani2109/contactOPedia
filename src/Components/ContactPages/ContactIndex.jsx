import React, { useState } from "react";
import FavoriteContacts from "./FavoriteContacts";
import GeneralContacts from "./GeneralContacts";
import AddContact from "./AddContact";
import AddRandomContact from "./AddRandomContact";

const ContactIndex = () => {
  const [contactList, setContactList] = useState([
    {
      id: 1,
      name: "narendra",
      email: "ngkupam@gmail.com",
      phone: "9946740717",
      isFavorite: true,
    },
    {
      id: 2,
      name: "sreevani",
      email: "msreevani@google.com",
      phone: "9766460244",
      isFavorite: true,
    },
    {
      id: 3,
      name: "anonymous",
      email: "anonymous@gmail.com",
      phone: "9999999999",
      isFavorite: false,
    },
  ]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  function handleUpdateClick(contact) {
    console.log(contact);
    setSelectedContact(contact);
    setIsUpdating(true);
  }
  function handleToggleFavorite(contact) {
    setContactList((prev) => {
      return prev.map((c) => {
        if (c.id == contact.id) {
          return { ...c, isFavorite: !c.isFavorite };
        } else {
          return c;
        }
      });
    });
  }
  function handleUpdateContact(contact) {
    setContactList((prev) => {
      return prev.map((c) => {
        if (c.id === contact.id) {
          return {
            ...c,
            name: contact.name,
            email: contact.email,
            phone: contact.phone,
          };
        } else {
          return c;
        }
      });
    });
    setSelectedContact(null);
    setIsUpdating(false);
    return {
      status: "success",
      message: "Contact updated successfully",
    };
  }
  function handleRemoveAll() {
    setContactList([]);
  }
  function handleAddContact(contact) {
    //validation

    if (contact.name && contact.email && contact.phone) {
      const duplicateRecord = contactList.filter((i) => {
        if (i.name === contact.name && i.phone == contact.phone) {
          return true;
        }
      });
      if (duplicateRecord.length > 0) {
        return { status: "error", message: "Duplicate record" };
      }
      const newFinalContact = {
        ...contact,
        id:
          contactList.length > 0
            ? contactList[contactList.length - 1].id + 1
            : 1,
        isFavorite: false,
      };
      // setContactList((prev) => {
      //   return prev.concat(newFinalContact);
      // });
      setContactList((prev) => [...prev, newFinalContact]);
      const response = {
        status: "success",
        message: "Contact created successfully",
      };
      return response;
    }
  }
  function handleAddRandomContact(contact) {
    //validation
      const newFinalContact = {
        ...contact,
        id:
          contactList.length > 0
            ? contactList[contactList.length - 1].id + 1
            : 1,
        isFavorite: false,
      };
      setContactList((prev) => [...prev, newFinalContact]);
      const response = {
        status: "success",
        message: "Contact created successfully",
      };
      return response;
    }
  }
  function handleDelete(cid) {
    setContactList((prev) => prev.filter((obj) => obj.id !== cid));
    console.log("after deletion", contactList);
  }
  function handleCancelUpdateContact() {
    setSelectedContact(null);
    setIsUpdating(false);
  }
  return (
    <div className="container" style={{ minHeight: "85vh" }}>
      <div className="py-3">
        <div className="row py-2">
          <div className="col-4 offset-2">
            <AddRandomContact handleAddRandomContact={handleAddRandomContact} />
          </div>
          <div className="col-4 offset-2">
            <button
              className="btn btn-danger form-control"
              onClick={handleRemoveAll}>
              Remove All
            </button>
          </div>
        </div>
      </div>
      <div className="py-2">
        <div className="col-12">
          <AddContact
            handleAddContact={handleAddContact}
            handleCancelUpdateContact={handleCancelUpdateContact}
            selectedContact={selectedContact}
            isUpdating={isUpdating}
            handleUpdateContact={handleUpdateContact}
          />
        </div>
      </div>
      <div className="py-2">
        <div className="col-12">
          <FavoriteContacts
            favoriteClick={handleToggleFavorite}
            handleDelete={handleDelete}
            contactList={contactList?.filter((c) => c.isFavorite == true)}
            handleUpdateClick={handleUpdateClick}
          />
        </div>
      </div>
      <div className="py-2">
        <div className="col-12">
          <GeneralContacts
            favoriteClick={handleToggleFavorite}
            handleDelete={handleDelete}
            contactList={contactList?.filter((c) => c.isFavorite == false)}
            handleUpdateClick={handleUpdateClick}
          />
        </div>
      </div>
    </div>
  );
};

export default ContactIndex;
