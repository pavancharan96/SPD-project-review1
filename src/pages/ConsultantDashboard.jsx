import React from 'react';
import Card, { CardImage, CardContent, CardHeader } from '../components/Card';
import Button from '../components/Button';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const ConsultantDashboard = () => {
    return (
        <div className="consultant-dashboard section container">
            <div className="mb-xl">
                <h1 className="text-3xl font-serif text-secondary-dark">Cultural Review Queue</h1>
                <p className="text-muted mt-xs">Ensure authenticity and accurate representation of heritage crafts.</p>
            </div>

            <div className="grid grid-cols-3 gap-md mb-xl">
                <Card>
                    <CardContent>
                        <div className="flex justify-between items-center mb-sm">
                            <span className="text-sm text-muted">Pending Reviews</span>
                            <AlertCircle size={16} className="text-accent" />
                        </div>
                        <h3 className="text-2xl font-semibold">12</h3>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <div className="flex justify-between items-center mb-sm">
                            <span className="text-sm text-muted">Approved This Week</span>
                            <CheckCircle size={16} className="text-primary" />
                        </div>
                        <h3 className="text-2xl font-semibold">45</h3>
                    </CardContent>
                </Card>
            </div>

            <div className="review-items flex-col gap-lg">
                <h3 className="font-sans font-semibold mb-sm">Action Required</h3>

                {[1, 2].map(item => (
                    <Card key={item} className="flex-row">
                        <div className="w-1/3 flex-shrink-0">
                            <CardImage
                                src={`https://picsum.photos/seed/review${item}/400/300`}
                                alt="Review Item"
                                className="h-full object-cover"
                            />
                        </div>
                        <CardContent className="flex-1 justify-between">
                            <div>
                                <div className="flex justify-between items-start mb-sm">
                                    <CardHeader title={`Traditional Craft Submission #${item}`} subtitle="Submitted by Artisan P. Kumar" className="mb-0" />
                                    <span className="badge bg-yellow-100 text-yellow-800">Needs Review</span>
                                </div>
                                <p className="text-sm text-muted mb-md">
                                    "This artifact description claims origins from the Warli tribe but references techniques common to the Bhil community. Need verification of the motif meanings."
                                </p>
                            </div>

                            <div className="flex gap-md pt-md border-t border-border mt-auto">
                                <Button variant="primary" icon={CheckCircle}>Approve Authenticity</Button>
                                <Button variant="outline" icon={XCircle}>Request Changes</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default ConsultantDashboard;
