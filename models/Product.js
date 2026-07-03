const mongoose = require('mongoose');
const Review = require('./Review');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: true
    },
    img:{
        type: String,
        trim: true,
        // default,

    },
    price:{
        type: Number,
        required: true,
        min: 0
    },
    desc: {
        type: String,
        trim: true,
        required:true
    },
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Review'
        }
    ],
    author:{
         type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
    }
});

// middleware jo BTS mongoDB operations karwwane par use hota h ans iske andar pre And post middleware hote hai which are basically used iver the schema and befoer the model is js class 

productSchema.post('findOneAndDelete', async function(product){
    if(product.reviews && product.reviews.length > 0){
        await Review.deleteMany({_id:{$in:product.reviews}})
    }
})

let Product = mongoose.model('Product', productSchema);

module.exports = Product;