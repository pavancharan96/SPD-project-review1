import React, { createContext, useContext, useState } from 'react';

const RoleContext = createContext();

export const ROLES = {
    CUSTOMER: 'Customer',
    ARTISAN: 'Artisan',
    ADMIN: 'Admin',
    CONSULTANT: 'Cultural Consultant'
};

export const RoleProvider = ({ children }) => {
    const [currentRole, setCurrentRole] = useState(ROLES.CUSTOMER);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <RoleContext.Provider value={{ currentRole, setCurrentRole, ROLES, isLoggedIn, setIsLoggedIn }}>
            {children}
        </RoleContext.Provider>
    );
};

export const useRole = () => {
    const context = useContext(RoleContext);
    if (!context) {
        throw new Error('useRole must be used within a RoleProvider');
    }
    return context;
};
