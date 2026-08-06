import { getDemoUser } from "@/domain/users";
import { getDemoState, saveDemoState } from "./demo-repository";
import type { AuthRole, DemoSession, ProviderCapabilities, Role } from "@/types";

const authRoleByRole: Record<Role, AuthRole> = {
  cliente: "CUSTOMER",
  comercio: "MERCHANT",
  domiciliario: "COURIER",
  proveedor: "SERVICE_PROVIDER",
  motocarguero: "CARGO_PROVIDER",
  conductor: "DRIVER",
  admin: "ADMIN"
};

const roleByAuthRole: Record<AuthRole, Role> = {
  CUSTOMER: "cliente",
  MERCHANT: "comercio",
  COURIER: "domiciliario",
  SERVICE_PROVIDER: "proveedor",
  CARGO_PROVIDER: "motocarguero",
  DRIVER: "conductor",
  ADMIN: "admin"
};

const capabilitiesByRole: Record<AuthRole, ProviderCapabilities> = {
  CUSTOMER: { canDeliverFood: false, canCarryPackages: false, canDoErrands: false, canTransportPassengers: false },
  MERCHANT: { canDeliverFood: false, canCarryPackages: false, canDoErrands: false, canTransportPassengers: false },
  COURIER: { canDeliverFood: true, canCarryPackages: false, canDoErrands: false, canTransportPassengers: false },
  SERVICE_PROVIDER: { canDeliverFood: false, canCarryPackages: true, canDoErrands: true, canTransportPassengers: false },
  CARGO_PROVIDER: { canDeliverFood: false, canCarryPackages: true, canDoErrands: true, canTransportPassengers: false },
  DRIVER: { canDeliverFood: false, canCarryPackages: false, canDoErrands: false, canTransportPassengers: true },
  ADMIN: { canDeliverFood: true, canCarryPackages: true, canDoErrands: true, canTransportPassengers: true }
};

export function getDefaultRouteByRole(role: AuthRole) {
  const routes: Record<AuthRole, string> = {
    CUSTOMER: "/servicios",
    MERCHANT: "/comercio/dashboard",
    COURIER: "/domiciliario/home",
    SERVICE_PROVIDER: "/proveedor/home",
    CARGO_PROVIDER: "/proveedor/home",
    DRIVER: "/proveedor/home",
    ADMIN: "/admin/dashboard"
  };
  return routes[role];
}

function createSession(role: AuthRole): DemoSession {
  const appRole = roleByAuthRole[role];
  const user = getDemoUser(appRole);
  return {
    userId: user.id,
    name: user.name,
    role,
    capabilities: capabilitiesByRole[role],
    createdAt: new Date().toISOString()
  };
}

export const authService = {
  loginDemo(role: Role) {
    const next = { ...getDemoState(), role, demoSession: createSession(authRoleByRole[role]) };
    saveDemoState(next);
    return getDemoUser(role);
  },

  loginByAuthRole(role: AuthRole) {
    const appRole = roleByAuthRole[role];
    const next = { ...getDemoState(), role: appRole, demoSession: createSession(role) };
    saveDemoState(next);
    return next.demoSession;
  },

  loginCustomerDemo() {
    return this.loginByAuthRole("CUSTOMER");
  },

  loginMerchantDemo() {
    return this.loginByAuthRole("MERCHANT");
  },

  loginCourierDemo() {
    return this.loginByAuthRole("COURIER");
  },

  loginProviderDemo() {
    return this.loginByAuthRole("CARGO_PROVIDER");
  },

  loginDriverDemo() {
    return this.loginByAuthRole("DRIVER");
  },

  loginAdminDemo() {
    return this.loginByAuthRole("ADMIN");
  },

  getCurrentUser() {
    return getDemoUser(getDemoState().role);
  },

  getCurrentSession() {
    return getDemoState().demoSession;
  },

  logout() {
    const { demoSession, ...state } = getDemoState();
    const next = { ...state, role: "cliente" as Role };
    saveDemoState(next);
    return demoSession;
  }
};

export { authRoleByRole, roleByAuthRole };
