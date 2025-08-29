const mongoose = require('mongoose')
const Schema = mongoose.Schema

const productSchema = Schema({
    name: {
        type: String,
        required: true
    },
    brand: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image:{
        type:String,
    },
    categoryId: {
        type: Schema.Types.ObjectId,
        ref: "category"
    },


})

const productModel = mongoose.model("product", productSchema)
module.exports = productModel