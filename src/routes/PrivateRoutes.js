import { HomeRepairServiceOutlined, People } from '@mui/icons-material';
import React, { lazy } from 'react'

const StudentDashboard = {
    HomeComponent: lazy(() => import('../pages/student-dashboard/Home'))
}

const User = {
    HomeComponent: lazy(() => import('../pages/user/userHome'))
}


const PrivateRoutes = [
    {
        name: 'Dashboard',
        id: 'dashboard',
        path: '/dashboard',
        component: <StudentDashboard.HomeComponent />,
        icon: <HomeRepairServiceOutlined />
    },
    {
        name: 'User',
        id: 'user',
        path: '/user',
        component: <User.HomeComponent />,
        icon: <People />
    },
]

export default PrivateRoutes;