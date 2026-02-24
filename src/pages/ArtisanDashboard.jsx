import React from 'react';
import Card, { CardContent } from '../components/Card';
import Button from '../components/Button';
import { Package, Plus, TrendingUp, Search } from 'lucide-react';

const ArtisanDashboard = () => {
    return (
        <div className="artisan-dashboard section container">
            <div className="flex justify-between items-center mb-xl">
                <div>
                    <h1 className="text-3xl font-serif text-secondary-dark">Artisan Portal</h1>
                    <p className="text-muted mt-xs">Manage your listings and fulfill orders.</p>
                </div>
                <Button variant="primary" icon={Plus}>Add New Item</Button>
            </div>

            <div className="grid grid-cols-3 gap-md mb-xl">
                <Card>
                    <CardContent>
                        <div className="flex justify-between items-center mb-sm">
                            <span className="text-sm text-muted">Total Sales</span>
                            <TrendingUp size={16} className="text-primary" />
                        </div>
                        <h3 className="text-2xl font-semibold">$1,250.00</h3>
                        <p className="text-xs text-green-600 mt-xs">+15% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <div className="flex justify-between items-center mb-sm">
                            <span className="text-sm text-muted">Active Listings</span>
                            <Package size={16} className="text-secondary" />
                        </div>
                        <h3 className="text-2xl font-semibold">24</h3>
                        <p className="text-xs text-muted mt-xs">3 drafts pending</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <div className="flex justify-between items-center mb-sm">
                            <span className="text-sm text-muted">Orders to Fulfill</span>
                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                        </div>
                        <h3 className="text-2xl font-semibold">4</h3>
                        <p className="text-xs text-muted mt-xs">2 express shipping</p>
                    </CardContent>
                </Card>
            </div>

            <div className="mb-md">
                <h3 className="font-sans font-semibold mb-md">Your Listings</h3>
                <div className="bg-surface border border-border rounded-lg overflow-hidden">
                    <div className="p-md border-b border-border flex justify-between items-center bg-surface-hover">
                        <div className="search-bar flex items-center bg-surface border border-border rounded-md px-sm py-xs">
                            <Search size={16} className="text-muted mr-sm" />
                            <input type="text" placeholder="Search products..." className="border-none bg-transparent outline-none text-sm w-64" />
                        </div>
                        <div className="flex gap-sm">
                            <Button variant="ghost" size="sm">Filter</Button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-border text-sm text-muted">
                                    <th className="p-md font-medium">Product</th>
                                    <th className="p-md font-medium">Price</th>
                                    <th className="p-md font-medium">Stock</th>
                                    <th className="p-md font-medium">Status</th>
                                    <th className="p-md font-medium text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[1, 2, 3].map(item => (
                                    <tr key={item} className="border-b border-border hover:bg-surface-hover transition-colors">
                                        <td className="p-md flex items-center gap-md">
                                            <img src={`https://picsum.photos/seed/thumb${item}/80/80`} alt="thumb" className="w-10 h-10 rounded-md object-cover" />
                                            <span className="font-medium text-sm">Handwoven Shawl {item}</span>
                                        </td>
                                        <td className="p-md text-sm">$85.00</td>
                                        <td className="p-md text-sm">12</td>
                                        <td className="p-md">
                                            <span className="badge">Active</span>
                                        </td>
                                        <td className="p-md text-right">
                                            <Button variant="ghost" size="sm">Edit</Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArtisanDashboard;
