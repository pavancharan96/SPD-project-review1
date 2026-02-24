import React from 'react';
import { Activity, Users, DollarSign, AlertCircle } from 'lucide-react';
import Card, { CardContent } from '../components/Card';

const AdminDashboard = () => {
    return (
        <div className="admin-dashboard section container">
            <div className="mb-xl">
                <h1 className="text-3xl font-serif text-secondary-dark">Platform Overview</h1>
                <p className="text-muted mt-xs">Monitor transactions, users, and platform health.</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-4 gap-md mb-xl">
                <Card>
                    <CardContent className="flex-row items-center gap-md">
                        <div className="p-sm bg-primary/10 rounded-full text-primary">
                            <Activity size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-muted">Daily Active Users</p>
                            <h3 className="text-2xl font-semibold">1,248</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="flex-row items-center gap-md">
                        <div className="p-sm bg-secondary/10 rounded-full text-secondary">
                            <DollarSign size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-muted">Revenue (Today)</p>
                            <h3 className="text-2xl font-semibold">$3,450</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="flex-row items-center gap-md">
                        <div className="p-sm bg-accent/20 rounded-full text-accent">
                            <Users size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-muted">New Artisans</p>
                            <h3 className="text-2xl font-semibold">12</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="flex-row items-center gap-md">
                        <div className="p-sm bg-red-100 rounded-full text-red-600">
                            <AlertCircle size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-muted">Pending Issues</p>
                            <h3 className="text-2xl font-semibold">5</h3>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-2 gap-lg">
                <Card>
                    <CardContent>
                        <h3 className="font-sans font-semibold mb-md">Recent Transactions</h3>
                        <ul className="flex-col gap-sm">
                            {[1, 2, 3, 4].map(i => (
                                <li key={i} className="flex justify-between items-center py-sm border-b border-border last:border-0">
                                    <div>
                                        <p className="text-sm font-medium">Order #{8400 + i}</p>
                                        <p className="text-xs text-muted">2 mins ago</p>
                                    </div>
                                    <span className="font-semibold text-primary">+${120 + i * 15}.00</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent>
                        <h3 className="font-sans font-semibold mb-md">Platform Alerts</h3>
                        <ul className="flex-col gap-sm">
                            <li className="flex items-start gap-sm py-sm border-b border-border">
                                <AlertCircle size={16} className="text-red-500 mt-xs" />
                                <div>
                                    <p className="text-sm font-medium">Payment Gateway Latency</p>
                                    <p className="text-xs text-muted">Experiencing delays in regional processing.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-sm py-sm">
                                <Users size={16} className="text-primary mt-xs" />
                                <div>
                                    <p className="text-sm font-medium">New Community Onboarded</p>
                                    <p className="text-xs text-muted">Bhil artisan collective forms submitted for review.</p>
                                </div>
                            </li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default AdminDashboard;
