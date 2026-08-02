const express = require('express');
const router = express.Router();
const {isLoggedIn} = require('../middleware');
const Product = require('../models/Product');
const User = require('../models/User');

// route to see the cart 

router.get('/user/cart', isLoggedIn, async (req,res)=>{
    let user = await User.findById(req.user._id).populate('cart');
    res.render('cart/cart', {user});
})

// route to add the product in DB
router.post('/user/:productId/add', isLoggedIn, async (req,res)=>{
    let {productId}= req.params;
    let userId = req.user._id;
    let product = await Product.findById(productId);
    let user = await User.findById(userId);
    user.cart.push(product);
    await user.save();
    res.redirect('/user/cart');
})

// route to delete a product in cart
router.delete('/user/:productId/delete', isLoggedIn, async (req, res) => {
    const { productId } = req.params;

    const user = await User.findById(req.user._id);

    user.cart = user.cart.filter(
        item => item.toString() !== productId
    );

    await user.save();

    res.redirect('/user/cart');
});

router.get('/user/wishlist', isLoggedIn, async(req,res)=>{
    let user = await User.findById(req.user._id).populate('wishlist');
    res.render('cart/wishlist', {user});
});

// route to add the product in wishlist in db
router.post('/user/:productId/wish', isLoggedIn, async (req,res)=>{
    let {productId}= req.params;
    let userId = req.user._id;
    let product = await Product.findById(productId);
    let user = await User.findById(userId);
    user.wishlist.push(product);
    user.save();
    res.redirect('/user/wishlist');
});

module.exports = router;