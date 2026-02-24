import React from 'react';
import { ArrowRight, Star, ShieldCheck, Globe } from 'lucide-react';
import Button from '../components/Button';
import Card, { CardImage, CardContent, CardHeader } from '../components/Card';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section section flex items-center justify-center">
                <div className="container grid grid-cols-2 gap-2xl items-center">
                    <div className="hero-content flex-col gap-md animate-fade-in">
                        <span className="badge text-primary bg-accent/20 delay-100">Preserving Tribal Heritage</span>
                        <h1 className="text-4xl md:text-5xl font-serif text-secondary-dark delay-200">
                            Authentic Handicrafts,<br /> <span className="text-primary italic">Direct from the Artisans</span>
                        </h1>
                        <p className="text-lg text-muted delay-300">
                            Discover premium, handcrafted treasures that carry the soul of traditional cultures. Every purchase directly empowers indigenous communities and preserves centuries-old weaving and crafting techniques.
                        </p>
                        <div className="flex gap-md mt-sm delay-300">
                            <Button size="lg" icon={ArrowRight}>Explore Collection</Button>
                            <Button variant="outline" size="lg">Read Our Story</Button>
                        </div>

                        <div className="features flex gap-lg mt-xl pt-lg border-t border-border delay-300">
                            <div className="flex items-center gap-xs">
                                <ShieldCheck className="text-secondary" size={20} />
                                <span className="text-sm font-medium">100% Authentic</span>
                            </div>
                            <div className="flex items-center gap-xs">
                                <Star className="text-secondary" size={20} />
                                <span className="text-sm font-medium">Verified Artisans</span>
                            </div>
                            <div className="flex items-center gap-xs">
                                <Globe className="text-secondary" size={20} />
                                <span className="text-sm font-medium">Global Shipping</span>
                            </div>
                        </div>
                    </div>

                    <div className="hero-visual delay-200 animate-fade-in">
                        <div className="image-composition">
                            <img src="https://picsum.photos/seed/hero/800/800" alt="Tribal Artisan Weaving" className="main-image shadow-lg" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Section */}
            <section className="featured-section section bg-surface-hover">
                <div className="container">
                    <div className="flex justify-between items-end mb-xl">
                        <div className="max-w-md">
                            <h2 className="text-3xl text-secondary-dark">Curated Masterpieces</h2>
                            <p className="text-muted mt-sm">Hand-selected items representing the pinnacle of traditional craftsmanship.</p>
                        </div>
                        <Button variant="ghost" icon={ArrowRight}>View All</Button>
                    </div>

                    <div className="grid grid-cols-3 gap-lg">
                        <Card>
                            <CardImage src="https://picsum.photos/seed/basket/600/400" alt="Handwoven Basket" />
                            <CardContent>
                                <CardHeader title="Intricate Cane Basket" subtitle="By the Naga Weavers Collective" />
                                <p className="text-sm text-muted mb-md">A masterpiece of precision, perfect for modern home decor.</p>
                                <div className="flex justify-between items-center mt-auto pt-md border-t border-border">
                                    <span className="font-semibold text-lg text-primary">$120.00</span>
                                    <Button size="sm" variant="outline">Add to Cart</Button>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardImage src="https://picsum.photos/seed/pottery/600/400" alt="Traditional Pottery" />
                            <CardContent>
                                <CardHeader title="Terracotta Water Vessel" subtitle="By Artisan K. Sharma" />
                                <p className="text-sm text-muted mb-md">Hand-spun organic clay, fired in traditional wood kilns.</p>
                                <div className="flex justify-between items-center mt-auto pt-md border-t border-border">
                                    <span className="font-semibold text-lg text-primary">$85.00</span>
                                    <Button size="sm" variant="outline">Add to Cart</Button>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardImage src="https://picsum.photos/seed/textile/600/400" alt="Embroidered Textile" />
                            <CardContent>
                                <CardHeader title="Banjar Embroidery Throw" subtitle="By Rabari Women's Co-op" />
                                <p className="text-sm text-muted mb-md">Vibrant colors and mirror-work native to the Gujarat region.</p>
                                <div className="flex justify-between items-center mt-auto pt-md border-t border-border">
                                    <span className="font-semibold text-lg text-primary">$210.00</span>
                                    <Button size="sm" variant="outline">Add to Cart</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
