import React, { useState, useEffect } from "react";

function AddContact({
  handleAddContact,
  isUpdating,
  handleCancelUpdateContact,
  selectedContact,
  handleUpdateContact,
}) {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [messages, setMessages] = useState({
    errorMessage: "",
    successMessage: "",
  });
  useEffect(() => {
    if (isUpdating && selectedContact) {
      console.log("selcted contact", selectedContact);
      setFormData({
        name: selectedContact.name,
        email: selectedContact.email,
        phone: selectedContact.phone,
      });
    } else {
      setFormData({ name: "", email: "", phone: "" });
    }
  }, [isUpdating, selectedContact]);
  function handleFormInputChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }
  function handleAddContactForm(formData) {
    //e.preventDefault();
    //const formData = new FormData(e.target);
    const contactData = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      //   newsletter: formData.get("newsletter") === "on",
      //   contactMethod: formData.get("contactMethod"),
      //   interests: formData.getAll("interests"),
    };
    try {
      console.log(contactData);
      let response = undefined;
      //Updating
      if (isUpdating && selectedContact) {
        response = handleUpdateContact({
          id: selectedContact.id,
          isFavorite: selectedContact.isFavorite,
          ...contactData,
        });
      } else {
        //Addig
        response = handleAddContact(contactData);
      }

      if (response.status == "success") {
        setMessages({
          errorMessage: undefined,
          successMessage: response.message,
        });
        if (!isUpdating) {
          setFormData({ name: "", email: "", phone: "" });
        }
      } else {
        setMessages({
          successMessage: undefined,
          errorMessage: response.message
            ? response.message
            : "Error encountered",
        });
      }
    } catch (error) {
      console.log("Error adding contact", error);
      setMessages({
        successMessage: undefined,
        errorMessage: "Error encountered as one or more fields is empty",
      });
    }
  }
  return (
    <div className="border col-12 text-white p-2">
      <form action={handleAddContactForm}>
        <div className="row p-2">
          <div className="col-12 text-white-50 text-center h5">
            {isUpdating ? "Update contact" : "Add a new Contact"}
          </div>
          <div className="col-12 col-md-4 p-1">
            <input
              type="text"
              placeholder="name"
              name="name"
              value={formData.name}
              onChange={handleFormInputChange}
              className="form-control form-control-sm"
            />
          </div>
          <div className="col-12 col-md-4 p-1">
            <input
              type="text"
              placeholder="Email"
              value={formData.email}
              name="email"
              onChange={handleFormInputChange}
              className="form-control form-control-sm"
            />
          </div>
          <div className="col-12 col-md-4 p-1">
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleFormInputChange}
              placeholder="phonenumber"
              className="form-control form-control-sm"
            />
          </div>
          {/* <div className="col-12 p-1">
            <label>
              <input type="checkbox" name="newsletter" className="m-2" />
              Subscribe to newsletter
            </label>
          </div>
          <div className="col-12 p-1">
            Contact Method:
            <div>
              <label>
                <input
                  type="radio"
                  name="contactMethod"
                  value="email"
                  defaultChecked
                />{" "}
                Email
              </label>{" "}
              <label>
                <input type="radio" name="contactMethod" value="phone" /> Phone
              </label>{" "}
              <label>
                <input type="radio" name="contactMethod" value="none" /> None
              </label>
            </div>
          </div>
          <div className="col-12 p-1">
            Interests (Select Any):
            <div>
              <label>
                <input type="checkbox" name="interests" value="sports" /> Sports
              </label>
              {"  "}
              <label>
                <input type="checkbox" name="interests" value="music" /> Music
              </label>
              {"  "}
              <label>
                <input type="checkbox" name="interests" value="movies" /> Movies
              </label>{" "}
              <label>
                <input type="checkbox" name="interests" value="travel" /> Travel
              </label>
            </div>
          </div> */}
          {messages.successMessage && (
            <div className="col-12 text-center text-success">
              {messages.successMessage}
            </div>
          )}
          {messages.errorMessage && (
            <div className=" col-12 text-center text-danger">
              {messages.errorMessage}
            </div>
          )}
          <div className={`${isUpdating ? "col-6" : "col-12"}`}>
            <button className="btn btn-primary btn-sm form-control m-2">
              {isUpdating ? "Update Contact" : "Create Contact"}
            </button>
          </div>
          {isUpdating && (
            <div className="col-6">
              <button
                className="btn btn-danger btn-sm form-control m-2"
                onClick={handleCancelUpdateContact}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

export default AddContact;
