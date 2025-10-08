import React from 'react';
import { useParams } from 'react-router';
import useProducts from '../Hooks/useProducts';

const ProductDetails = () => {
    const { id } = useParams()
    const { products, loading, error } = useProducts();
    const product = products.find(p => String(p.id) === id)

    if (loading) return <p>Loading....</p>

    const { name, image, category, description, price } = product || {};

    const handleAddToWishlist = () => {
        const existingList = JSON.parse(localStorage.getItem('wishlist'))
        let updatedList = []
        if (existingList) {
            const isDuplicate = existingList.some(p => p.id === product.id)
            if (isDuplicate) return alert('it is already added')
            updatedList = [...existingList, product]
        } else {
            updatedList.push(product)
        }
        localStorage.setItem('wishlist', JSON.stringify(updatedList))
    }

    return (
        <div className="card w-96 mx-auto bg-base-100 border shadow-sm hover:scale-105 transition ease-in-out">
            <figure className='h-80 overflow-hidden'>
                <img className='w-full object-cover'
                    src={image}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>Description: {description}</p>
                <p>Category: {category}</p>
                <p>Price: ${price}</p>
                <div className="card-actions justify-end">
                    <button onClick={handleAddToWishlist} className="btn btn-outline">Add to wishlist</button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;