export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  STATE_COORDINATOR: 'state_coordinator',
  DISTRICT_LEAD: 'district_lead',
  COLLEGE_COORDINATOR: 'college_coordinator',
  TRAINER: 'trainer',
  AMBASSADOR: 'ambassador',
};

export const ADMIN_ROLES = [
  ROLES.SUPER_ADMIN,
  ROLES.STATE_COORDINATOR,
  ROLES.DISTRICT_LEAD,
  ROLES.COLLEGE_COORDINATOR,
  ROLES.TRAINER,
];

// Post-login home per role (mirrors backend roleRedirect).
export const ROLE_HOME = {
  [ROLES.SUPER_ADMIN]: '/admin/dashboard',
  [ROLES.STATE_COORDINATOR]: '/state/dashboard',
  [ROLES.DISTRICT_LEAD]: '/district/dashboard',
  [ROLES.COLLEGE_COORDINATOR]: '/college/dashboard',
  [ROLES.TRAINER]: '/trainer/dashboard',
  [ROLES.AMBASSADOR]: '/dashboard',
};

export const roleHome = (role) => ROLE_HOME[role] || '/dashboard';

// Only the user object is cached client-side; auth tokens live in HttpOnly cookies.
export const TOKEN_KEYS = { USER: 'ssap_user' };
