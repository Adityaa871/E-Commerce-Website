const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
    {
        name: "Iphone",
        img:"https://images.unsplash.com/photo-1729331435024-90762a474330?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGklMjBwaG9uZSUyMDE3fGVufDB8fDB8fHww",
        price: 80000,
        desc: "mehnga h bhai sahab"
    },
    {
        name:"Mac book air",
        img: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFjJTIwYm9va3xlbnwwfHwwfHx8MA%3D%3D",
        price:200000,
        desc: "aukat mein raho lala"
    },
    {
        name:"head phone",
        img: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aGVhZCUyMHBob25lfGVufDB8fDB8fHww",
        price:20000,
        desc:"gana suno aram se"
    },
]

async function seedDB(){
    await Product.insertMany(products);
    console.log("Data seeded successfully");
}
module.exports = seedDB;