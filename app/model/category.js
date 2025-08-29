const mongoose = require('mongoose')
const Schema = mongoose.Schema

const categorySchema = new Schema({
    categoryName: {
        type: String,
        require: true
    },

    status: {
        type: Boolean,
        default: false,
    },

}, {
    timestamps: true
})

const categoryModel = mongoose.model("category", categorySchema)
module.exports = categoryModel