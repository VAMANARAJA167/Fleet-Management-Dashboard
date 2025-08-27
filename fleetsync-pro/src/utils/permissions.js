// src/utils/permissions.js

// Define permissions for each role
const PERMISSIONS = {
  VIEW_DASHBOARD: 'view_dashboard',
  VIEW_REPORTS: 'view_reports',
  VIEW_ALL_VEHICLES: 'view_all_vehicles',
  EDIT_VEHICLE_STATUS: 'edit_vehicle_status',
  MANAGE_USERS: 'manage_users',
  VIEW_MAINTENANCE: 'view_maintenance'
};

// Define roles and their permissions
const ROLES = {
  admin: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.VIEW_ALL_VEHICLES,
    PERMISSIONS.EDIT_VEHICLE_STATUS,
    PERMISSIONS.MANAGE_USERS,
    PERMISSIONS.VIEW_MAINTENANCE
  ],
  manager: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.VIEW_ALL_VEHICLES,
    PERMISSIONS.EDIT_VEHICLE_STATUS,
    PERMISSIONS.VIEW_MAINTENANCE
  ],
  driver: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.EDIT_VEHICLE_STATUS // Drivers can update their own status
  ]
};

// Function to check if a user has a specific permission
export const hasPermission = (userRole, requiredPermission) => {
  const userPermissions = ROLES[userRole] || [];
  return userPermissions.includes(requiredPermission);
};

// Function to check if a user has any of the required permissions
export const hasAnyPermission = (userRole, requiredPermissions) => {
  const userPermissions = ROLES[userRole] || [];
  return requiredPermissions.some(permission => userPermissions.includes(permission));
};

export default PERMISSIONS;