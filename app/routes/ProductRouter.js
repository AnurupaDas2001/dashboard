const express = require('express')
const ProductController = require('../controller/ProductController')
const ProductImage = require('../helper/ProductImage')
const router = express.Router()

// homepage
router.get('/',ProductController.homepage)

// category
router.get('/category',ProductController.category)

// category create
router.get('/category/addpage',ProductController.categoryAdd)
router.post('/category/create',ProductController.categoryCreate)

// category edit
router.get('/category/editpage/:id',ProductController.categoryEditpage)
router.post('/category/edit/:id',ProductController.categoryEdit)

// category delete
router.get('/category/delete/:id',ProductController.categoryEdit)


// product create
router.get('/product/addpage',ProductController.productAdd)
router.post('/product/create',ProductImage.single('image'),ProductController.createProduct)

// get product
router.get('/product/category/:id',ProductController.getproductData)

// update product
router.get('/product/updatePage/:id',ProductController.productUpdatePage)
router.post('/product/update/:id',ProductImage.single('image'),ProductController.updateProduct)

// delete product
router.get('/product/delete/:id',ProductController.deleteProduct)

module.exports = router