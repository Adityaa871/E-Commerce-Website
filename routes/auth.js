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
    try {
        let {email, password, username, role} = req.body;
        const user = new User({email, username, role});
        const newUser = await User.register(user, password);
        req.login(newUser, function(err){
            if(err){return next(err)}
            req.flash('success', 'Registration successful, Welcome');
            res.redirect('/products');
        });

    } catch (err) {
        req.flash('error', err.message);
        res.redirect('/register');
    }
});

// to get login form 
router.get('/login' , (req,res)=>{
    res.render('auth/login');
});

// to actually login via the database

router.post('/login', passport.authenticate('local', {
    failureRedirect: '/login',
    failureFlash: true
}), (req,res)=>{
    req.flash('success', `Welcome back, ${req.user.username}!`);
    res.redirect('/products');
});

// logout ki baat
router.get('/logout', (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);

        req.flash('success', 'Logged out successfully');
        res.redirect('/login');
    });
});



module.exports = router;