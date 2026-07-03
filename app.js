const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const seedDB = require('./seed');
const ejsMate = require('ejs-mate');
const methodOverride = require('method-override');
const flash = require('connect-flash');
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const passportLocalMongoose = require('passport-local-mongoose');
const User = require('./models/User');

const productRoutes = require('./routes/product');
const reviewRoutes = require('./routes/review');
const authRoutes = require('./routes/auth');
const cartRoutes = require('./routes/cart');



mongoose.connect('mongodb://localhost:27017/ecom')
.then(() => {console.log("DB connected")})
.catch((err) =>{
    console.log("DB error");
    console.log(err);
})



let configSession = {
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  cookie:{
    httpOnly: true,
    expires: Date.now() +24*7* 60*60*100,
    maxAge: 24*7* 60*60*100
  }
};



app.engine("ejs", ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // views folder
app.use(express.static(path.join(__dirname, 'public'))); // public folder
app.use(express.urlencoded({extended: true}));
app.use(methodOverride('_method'));

app.use(session(configSession));

app.use(passport.initialize());
app.use(passport.session());

// use static serialize and deserialize of model for passport session support
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
// seeding data base
// seedDB(); // this commented cuz hame bas ek baar hi run krna hota h baar baar thodi krenge seed data ko

app.use(flash());

app.use((req, res, next) => {
    res.locals.currentUser = req.user;
    res.locals.success = req.flash("success"); // local variable use hora 
    res.locals.error = req.flash("error"); // local variable use hora 
    next();
});

// use static authenticate method of model in LocalStrategy
passport.use(new LocalStrategy(User.authenticate()));


app.use(productRoutes); // so that har incoming request ke liye path check kr liya jaaye
app.use(reviewRoutes);
app.use(authRoutes);
app.use(cartRoutes);




app.listen(8080, () =>{
    console.log("Server connected at 8080");
})