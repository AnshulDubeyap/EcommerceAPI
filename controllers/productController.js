const Product = require("../models/productModel");
const uploadToCloudinary = require("../utils/cloudnaryHelper");


// Admin - Seller creates a new product
module.exports.createProductBySeller = async(req, res) => {
    try {
        let { name, description, price, category, brand, tags, isFeatured, stock} = req.body;

        price = Number(price);
        stock = Number(stock);

        if (isNaN(price) || isNaN(stock)) {
            return res.status(400).json({
                message: "Price and stock must be numbers",
            });
        }

        if (!req.files || req.files.length < 1) {
            return res.status(400).json({
                message: "At least one product image is required",
            });
        }

        if(req.files.length > 5) {
            return res.status(400).json({
                message: "You can upload a maximum of 5 images",
            });
        }

        const imageUrls = [];

        for(const file of req.files) {
            const url = await uploadToCloudinary(file);
            imageUrls.push(url);
        }

        const product = await Product.create({
            name,
            description,
            price,
            category,
            brand,
            tags,
            isFeatured,
            stock,
            image: imageUrls,
            sellerId: req.user.id,
        });



        res.status(201).json({ message: "Product created", product });
        
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
}

// Admin - Seller updates a product
module.exports.updateProductBySeller = async(req, res) => {
    try {
        
        const product = await Product.findById(req.params.id);

        if (!product) return res.status(404).json({ message: "Product not found" });

        if (req.body.price) {
            product.price = Number(req.body.price);
        }

        if (req.body.stock) {
            product.stock = Number(req.body.stock);
        }

        delete req.body.image; // Prevent direct image updates

        Object.assign(product, req.body);

        if (req.files && req.files.length > 0) {
            const imageUrls = [];

            for (const file of req.files) {
                const url = await uploadToCloudinary(file);
                imageUrls.push(url);
            }

            product.image = imageUrls;
        }

        await product.save();

        res.status(200).json({ message: "Product updated", product });

    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
};

// Admin - Seller gets all their products
module.exports.getAllProductsBySeller = async (req, res) => {
    try {
        const products = await Product.find({sellerId: req.user.id});
        res.status(200).json({ products });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
};

//Admin - Seller deletes a product
module.exports.deleteProductBySeller = async(req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });

        await Product.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Product deleted" });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }   

};

// Public - Get all products with pagination, filtering, and search
module.exports.getAllProducts = async (req, res) => {
    try {

        let { page = 1, limit = 10, category, brand, minPrice, maxPrice, search, tags, sort} = req.query;

        page = Number(page);
        limit = Number(limit);

        // Build query object
        const query = {};

        if(search) {
            query.name = { $regex: search, $options: 'i' };
        }

        if(category) {
            query.category = category;
        }

        if(brand) {
            query.brand = brand;
        }

        if(minPrice || maxPrice) {
            query.price = {};
            if(minPrice) query.price.$gte = Number(minPrice);
            if(maxPrice) query.price.$lte = Number(maxPrice);
        }

        if (tags) {
            query.tags = { $in: tags.split(',') };
        }

        let sortOption = sort ? {} : { createdAt: -1 };
        if (sort === 'latest') sortOption = { createdAt: -1 };    // newest first
        if (sort === 'oldest') sortOption = { createdAt: 1 };     // oldest first
        if (sort === 'priceLow') sortOption = { price: 1 };       // price ascending
        if (sort === 'priceHigh') sortOption = { price: -1 };     // price descending

        console.log(query);
        
        const products = await Product.find(query)
            .sort(sortOption)
            .skip((page - 1) * limit)
            .limit(limit);
        const total = await Product.countDocuments(query);

        res.status(200).json({
            products,
            total,
            page,
            pages: Math.ceil(total / limit),
        });
        
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
}

// Public - Get product by ID (product details)
module.exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.status(200).json({ product });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
};

// Public - Get featured products
module.exports.getFeaturedProducts = async (req, res) => {
    try {
        const products = await Product.find({ isFeatured: true }).limit(10);
        res.status(200).json({ products });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
}
