function ProductCard({ product, onSelect }) {
    const productImage = product.image;

    function handleClick(event) {
        onSelect(product, event.currentTarget);
    }

    return (
        <button
            className="product-card"
            type="button"
            aria-label={product.name}
            onClick={handleClick}
        >
            <img
                className="product-card-image"
                src={productImage.src}
                alt={productImage.label}
            />
        </button>
    );
}

export default ProductCard;
