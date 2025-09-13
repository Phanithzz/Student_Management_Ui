import React, { lazy } from 'react'

const StudentDashboard = {
    HomeComponent: lazy(() => import('../pages/student-dashboard/Home'))
}


const PrivateRoutes = [
    {
        name: 'studentDashboard',
        id: 'studentDashboard',
        path: '/dashboard',
        component: <StudentDashboard.HomeComponent />,
    }
]

export default PrivateRoutes;