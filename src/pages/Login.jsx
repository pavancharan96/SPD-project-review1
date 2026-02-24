import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRole } from '../context/RoleContext';
import Card, { CardContent, CardHeader } from '../components/Card';
import Button from '../components/Button';
import { Feather, Mail, Lock, LogIn } from 'lucide-react';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { setCurrentRole, ROLES, setIsLoggedIn } = useRole();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        // Simple demo logic: log in based on email domain or just default to Customer
        let assignedRole = ROLES.CUSTOMER;

        if (email.includes('admin')) {
            assignedRole = ROLES.ADMIN;
        } else if (email.includes('artisan')) {
            assignedRole = ROLES.ARTISAN;
        } else if (email.includes('consultant')) {
            assignedRole = ROLES.CONSULTANT;
        }

        setCurrentRole(assignedRole);
        setIsLoggedIn(true);

        // Redirect based on role
        if (assignedRole === ROLES.ADMIN) navigate('/admin');
        else if (assignedRole === ROLES.ARTISAN) navigate('/artisan');
        else if (assignedRole === ROLES.CONSULTANT) navigate('/consultant');
        else navigate('/');
    };

    return (
        <div className="login-page flex items-center justify-center bg-surface-hover w-full min-h-[calc(100vh-4.5rem)]">
            <div className="container max-w-md py-3xl">
                <div className="text-center mb-xl animate-fade-in">
                    <div className="flex justify-center items-center gap-sm font-serif text-3xl text-primary font-bold mb-sm">
                        <Feather size={32} />
                        <span>Roots & Weaves</span>
                    </div>
                    <p className="text-muted">Welcome back! Please enter your details.</p>
                </div>

                <Card glass className="shadow-lg animate-fade-in delay-100">
                    <CardContent className="p-xl">
                        <h2 className="text-2xl font-serif text-secondary-dark mb-lg text-center">Log In</h2>

                        <form onSubmit={handleLogin} className="flex-col gap-md">
                            <div className="input-group">
                                <label className="text-sm font-medium text-text-secondary mb-xs block">Email</label>
                                <div className="input-wrapper flex items-center px-sm bg-surface border border-border rounded-md focus-within:border-primary transition-colors">
                                    <Mail size={18} className="text-muted mr-sm flex-shrink-0" />
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="w-full py-sm bg-transparent border-none outline-none text-sm"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <div className="flex justify-between items-center mb-xs">
                                    <label className="text-sm font-medium text-text-secondary">Password</label>
                                    <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                                </div>
                                <div className="input-wrapper flex items-center px-sm bg-surface border border-border rounded-md focus-within:border-primary transition-colors">
                                    <Lock size={18} className="text-muted mr-sm flex-shrink-0" />
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="w-full py-sm bg-transparent border-none outline-none text-sm"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="demo-hint bg-accent/10 p-sm rounded-md border border-accent/20 mt-xs mb-sm">
                                <p className="text-xs text-secondary-dark font-medium">Demo Login Tricks:</p>
                                <ul className="text-xs text-muted list-disc ml-md mt-xs">
                                    <li>Use <span className="font-semibold">admin@xw.com</span> for Admin role</li>
                                    <li>Use <span className="font-semibold">artisan@xw.com</span> for Artisan role</li>
                                    <li>Use <span className="font-semibold">consultant@xw.com</span> for Consultant</li>
                                    <li>Any other email for Customer role</li>
                                </ul>
                            </div>

                            <Button type="submit" variant="primary" fullWidth size="lg" icon={LogIn}>
                                Sign In
                            </Button>
                        </form>

                        <div className="mt-lg text-center">
                            <p className="text-sm text-muted">
                                Don't have an account? <a href="#" className="text-primary font-medium hover:underline">Sign up</a>
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Login;
