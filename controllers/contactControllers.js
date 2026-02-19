
/* AsyncHandler is Simple middleware for 
handling exceptions inside of async express routes and passing them to your express
**/
const asyncHandler = require('express-async-handler');
const mongoose = require('mongoose');
const Contact = require('../models/contactModel');

//@desc Get all Contacts
//@routes GET /api/contacts
// @access Private
const getContact = asyncHandler(async (req, res) => {
    const contacts = await Contact.find({user_id: req.user.id});
    res.status(200).json(contacts);
})

//@desc get particular Contact by ID
//@routes GET /api/contacts/:id
//@access Private    
const fetchContact = asyncHandler(async (req, res) => {

    // Validate ObjectId format before querying
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.status(404);
        throw new Error("Contact Not Found");
    }

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error("Contact Not Found");
    }
    res.status(200).json(contact);
})

//@desc CreateContacts
//@routes POST /api/contacts
//@access Private
const createContact = asyncHandler(async (req, res) => {
    console.log("The response body is", req.body);
    const { name, email, phoneNumber } = req.body;

    if (!name || !email || !phoneNumber) {
        const error = new Error("All Fields are Required");
        error.statusCode = 400;
        throw error;
    }

    const contactData = await Contact.create({
        name: name,
        email: email,
        phoneNumber: phoneNumber,
        user_id: req.user.id
    });

    res.status(201).json(contactData);
})

//@desc Update Contacts by ID
//@routes PUT /api/contacts/:id
//@access Private
const updateContact = asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.status(404);
        throw new Error("Contact Not Found");
    }

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error("Contact Not Found");
    }

    if(contact.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error("User doesn't have permission to change the other user data");
    }

    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
    )
    res.status(200).json(updatedContact);
})


//@desc Delete Contacts by ID
//@routes DELETE /api/contacts/:id
//@access Private
const deleteContact = asyncHandler(async (req, res) => {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.status(404);
        throw new Error("Contact Not Found");
    }


    if(contact.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error("User doesn't have permission to change the other user data");
    }

    
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error("Contact Not Found");
    }


    res.status(200).json({ message: `Delete Contacts for ${req.params.id}` });
})



module.exports = { getContact, createContact, fetchContact, updateContact, deleteContact };