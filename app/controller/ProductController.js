const Product = require('../model/product')
const Category = require('../model/category')
const mongoose = require('mongoose')
const fs = require('fs')
const path = require('path')



class ProductController {
    async homepage(req, res) {
        try {
            const allcategories = await Category.find()
            const allproducts = await Product.aggregate([
                {
                    $lookup: {
                        from: "categories",
                        localField: "categoryId",
                        foreignField: "_id",
                        as: "category"
                    }
                },
                { $unwind: "$category" },
                {
                    $project: {
                        name: 1,
                        brand: 1,
                        price: 1,
                        categoryName: "$category.categoryName",
                        image: 1,
                        createdAt: 1
                    }
                }
            ])

            res.render('homepage', {
                title: "Homepage",
                message: req.flash('message'),
                data: allproducts,
                categories: allcategories
            })
        }
        catch (error) {
            console.log(error)
        }
    }

    async category(req,res){
        try{
            const categories = await Category.find()

            res.render('category',{
                title: 'Category Page',
                message: req.flash('message'),
                categories
            })
        }
        catch(error){
            console.log(error)
        }
    }

    async categoryAdd(req, res) {
        try {
            res.render('categoryAdd', {
                title: "Category Addpage",
                message: req.flash('message'),
            })
        }
        catch (error) {
            console.log(error)
        }
    }

    async categoryCreate(req, res) {
        try {
            const { categoryName } = req.body;

            if (!categoryName) {
                req.flash('message', "All input fields required")
                return res.redirect('/category/addpage')
            }

            const newCategory = new Category({
                categoryName
            })

            const category = await newCategory.save()
            if (category) {
                req.flash('message', 'Category saved')
                res.redirect('/')
            }

        } catch (error) {
            console.log(error);
        }
    }

    async categoryEditpage(req, res) {
        try {
            const category = await Category.findById(req.params.id)
            res.render('categoryEdit', {
                title: "Category Edit page",
                message: req.flash('message'),
                category
            })
        }
        catch (error) {
            console.log(error)
        }
    }

    async categoryEdit(req, res) {
        try {
            const id = req.params.id
            const category = await Category.findById(id)
            if (category) {
                const result = await Category.findByIdAndUpdate(id, req.body)
                if (result) {
                    req.flash('message', "Product Data updated successfully")
                    res.redirect('/')
                }
            }
        }
        catch (error) {
            console.log(error)
        }
    }


    async productAdd(req, res) {
        try {
            const categories = await Category.find()
            res.render('productAdd', {
                title: "Product Addpage",
                message: req.flash('message'),
                categories
            })
        }
        catch (error) {
            console.log(error)
        }
    }

    async createProduct(req, res) {
        try {
            const { name, brand, price, categoryId } = req.body

            if (!name || !brand || !price || !categoryId) {
                req.flash('message', 'All input fields required')
                return res.redirect('/product/addpage')
            }

            const data = new Product({
                name, brand, price, categoryId
            })

            if (req.file) {
                data.image = req.file.path
            }

            const result = await data.save()
            if (result) {
                req.flash('message', 'Product saved')
                return res.redirect('/')
            }

        } catch (error) {
            console.log(error)
        }
    }



    async getproductData(req, res) {
        try {
            const categories = await Category.find()
            const categoryId = new mongoose.Types.ObjectId(req.params.id)
            const category = await Category.findById(categoryId)

            const products = await Product.aggregate([
                {
                    $match: { categoryId: categoryId }
                },
                {
                    $lookup: {
                        from: "categories",
                        localField: "categoryId",
                        foreignField: "_id",
                        as: "categoryDetails"
                    }
                },
                {
                    $unwind: "$categoryDetails"
                }, {
                    $project: {
                        name: 1,
                        brand: 1,
                        price: 1,
                        image: 1,
                        categoryName: "$categoryDetails.categoryName"
                    }
                }
            ])

            res.render('categoryProducts', {
                title: `${category.categoryName} Products`,
                message: req.flash('message'),
                products,
                categories,
                category,
            })
        }
        catch (error) {
            console.log(error)
        }
    }

    async productUpdatePage(req, res) {
        const id = req.params.id
        const product = await Product.findById(id)
        const categories = await Category.find()

        res.render('productEdit', {
            title: "Edit Page",
            product,
            categories
        })
    }

    async updateProduct(req, res) {
        try {
            const id = req.params.id
            const product = await Product.findById(id)

            if (product.image) {
                const ProductImageName = path.basename(product.image)
                const ProductImagePath = path.join(__dirname, "../../uploads", ProductImageName)

                fs.unlink(ProductImagePath, (error) => {
                    if (error) {
                        console.log("Failed to delete image")
                    }
                    else {
                        console.log("Image Deleted sucessfully")
                    }
                })

                if (req.file) {
                    product.image = req.file.path
                    await product.save()
                }

                const result = await Product.findByIdAndUpdate(id, req.body)
                if (result) {
                    req.flash('message', "Product Data updated successfully")
                    res.redirect('/')
                }

            }
        }
        catch (error) {
            console.log(error)
        }
    }

    async deleteProduct(req, res) {
        try {
            const id = req.params.id
            const product = await Product.findById(id)

            if (product.image) {
                const ProductImageName = path.basename(product.image)
                const ProductImagePath = path.join(__dirname, '../../uploads', ProductImageName)

                fs.unlink(ProductImagePath, (error) => {
                    if (error) {
                        console.log('Failed to delete image')
                    }
                    else {
                        console.log('Image deleted successfully')
                    }
                })

                if (await Product.findByIdAndDelete(id)) {
                    req.flash('message', "Data deleted successfully")
                    res.redirect('/')
                }
            }
        }
        catch (error) {
            console.log(error)
        }
    }
}

module.exports = new ProductController()