const express = require('express');
const Product = require('../models/Product')
const router = express.Router(); // mini instance
const Review = require('../models/Review');
const {isProductAuthor,isSeller, isLoggedIn, validateProduct} = require('../middleware');

router.get('/products', isLoggedIn, async(req,res) =>{
    try{
        const products = await Product.find();
        res.render('products/index', {products}); 
    }catch(e){
        res.status(500).render('error', {err: e.message})
    } 
});

// to show the form for new product
router.get('/product/new',isLoggedIn, isSeller, (req,res) =>{
    res.render('products/new');
})

// to add a new product

router.post('/products', validateProduct,isLoggedIn, isSeller,  async(req,res)=>{
    let {name, img, price, desc} = req.body;
    await Product.create({name, img, price, desc, author: req.user._id});  // database operation
    req.flash('success', 'Product added successfully');
    res.redirect('/products');
});

router.get("/products/search", async(req,res)=>{
    const {search} = req.query;
    const products = await Product.find({
        name: { $regex: search, $options: "i"}
    });
    res.render('products/search',{products, name:search});
})
// to get a particular product
router.get('/products/:id',isLoggedIn, async(req,res)=>{
    let {id} = req.params;
    const foundProduct = await Product.findById(id).populate('reviews');
    res.render('products/show', {foundProduct});
});

// form to edit the product 
router.get('/products/:id/edit',isLoggedIn, isSeller, async(req,res)=>{
    let {id} = req.params;
    const foundProduct = await Product.findById(id);
    res.render('products/edit', {foundProduct});
})

// to actually edit the data in db

router.patch('/products/:id', validateProduct,isLoggedIn, isSeller, async(req,res)=>{
    try{
     let {id} = req.params;
     let {name, img, price, desc} = req.body;
     await Product.findByIdAndUpdate(id, {name, img, price, desc});
     req.flash('success', 'Product edited successfully');
     res.redirect(`/products/${id}`);
    }catch(e){
        res.status(500).render('error', {err: e.message});
    }
});

router.delete('/products/:id',isLoggedIn, isProductAuthor, async(req, res)=>{
    let {id} = req.params;
    const product = await Product.findById(id);
    for(let id of product.reviews){
        await Review.findByIdAndDelete(id);
    }
    const deleteProduct = await Product.findByIdAndDelete(id);
    req.flash('success', 'Product deleted successfully');

    res.redirect('/products');
})



module.exports = router;