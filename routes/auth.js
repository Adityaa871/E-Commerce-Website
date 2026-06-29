const express = require('express');
const User = require('../models/User')
const router = express.Router();
const passport = require('passport');


// to show the form to register a user
router.get('/register', (req,res)=>{
    res.render('auth/signup');
});

// to actually registera user in DB

router.post('/register', async(req,res)=>{
    let {email, password,username} = req.body;
    const user = new User({email, username});
    const newuser= await User.register(user, password);
    res.redirect('/login');
    
});

// to get login form 
router.get('/login' , (req,res)=>{
    res.render('auth/login');
});

// to actually login via the database

router.post('/login',  passport.authenticate('local', {
     failureRedirect: '/login'}), 
    (req,res)=>{
        console.log(req.user);
        req.flash('success', `Welcome back, ${req.user.username}!`);
        res.redirect("/products");
});

// logout ki baat
router.get('/logout', (req,res)=>{
    ()=>{
        req.logout();
    }
    req.flash('success', "Kal aana");
    res.redirect('/login');
})




module.exports = router;