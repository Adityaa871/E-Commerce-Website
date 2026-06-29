const express = require('express');
const Review = require('../models/Review')
const router = express.Router(); // mini instance
const Product = require('../models/Product');
const {validateReview} = require('../middleware'); 

router.post('/products/:id/review', validateReview,  async(req,res)=>{
    try{
    let {id} = req.params;
    let {rating, comment} = req.body;
    const product = await Product.findById(id);
    const review = new Review({rating, comment});

    product.reviews.push(review);
    await review.save();
    await product.save();
    req.flash('success','Review added successfully');
    res.redirect(`/products/${id}`);
    }catch(error){
         res.status(500).render('error', {err: error.message});
    }
})

// jab hum ek product ko show krenge tabhi uske reviews ko show krenge


module.exports = router;