const Product = require('./models/Product');
const {productSchema, reviewSchema} = require('./schema');

const validateProduct = (req,res,next) =>{
    let {name,img, price, desc} = req.body;
    const {error} = productSchema.validate({name,img, price, desc});
    if(error){
        return res.status(400).render('error', {
            err : error.message
        });
    }
    next();
}

const validateReview = (req, res, next)=>{
    let {rating, comment} = req.body;
    const {error} = reviewSchema.validate({rating, comment});
    if(error){
        return res.status(400).render('error', {err : error.message});
    }
    next();
}

// we have to show the products only when the user is logged in 
// so we have to make a middle ware for it 

const isLoggedIn = (req,res,next)=>{
    if(!req.isAuthenticated()){
       req.flash('error', 'You are not logged in, please login first');
       return res.redirect('/login'); 
    }
    next();
}

const isSeller = (req,res,next)=>{
    if(!req.user.role){
        req.flash('error', 'You are not authorised');
        return res.redirect('/products');
    }else if(req.user.role != 'seller'){
        req.flash('error', 'You are not authorised');
        return res.redirect('/products');
    }
    next();
}

const isProductAuthor = async (req,res,next)=>{
    let {id} = req.params; // product id 
    let product = await Product.findById(id);
    if (!product.author.equals(req.user._id)){
         req.flash('error', 'You are not authorised user to do that.');
        return res.redirect('/products');
    }
    next();
}


module.exports = {isProductAuthor, isSeller, isLoggedIn, validateProduct, validateReview};
