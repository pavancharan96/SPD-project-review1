import React from 'react';
import Card, { CardImage, CardContent, CardHeader } from '../components/Card';
import Button from '../components/Button';
import { Filter, Search } from 'lucide-react';

const Shop = () => {
    return (
        <div className="shop-page section container">
            <div className="flex justify-between items-center mb-xl">
                <h1 className="text-3xl font-serif text-secondary-dark">Curated Collection</h1>
                <div className="flex gap-md">
                    <div className="search-bar flex items-center bg-surface border border-border rounded-md px-sm py-xs">
                        <Search size={18} className="text-muted mr-sm" />
                        <input type="text" placeholder="Search crafts..." className="border-none bg-transparent outline-none text-sm w-48" />
                    </div>
                    <Button variant="outline" icon={Filter}>Filters</Button>
                </div>
            </div>

            <div className="masonry-grid grid grid-cols-4 gap-md">
                {/* Sample Items */}
                {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                    <Card key={item} className="mb-md break-inside-avoid">
                        <CardImage
                            src={`https://picsum.photos/seed/handicraft${item}/600/600`}
                            alt={`Handicraft ${item}`}
                            className={item % 3 === 0 ? "aspect-square" : "aspect-4/3"}
                        />
                        <CardContent>
                            <h3 className="font-serif text-lg mb-xs">Tribal Artifact {item}</h3>
                            <p className="text-xs text-muted mb-md">By Artisan Community</p>
                            <div className="flex justify-between items-center mt-auto">
                                <span className="font-semibold text-primary">${45 + item * 15}.00</span>
                                <Button size="sm" variant="primary">Add to Cart</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Shop;
