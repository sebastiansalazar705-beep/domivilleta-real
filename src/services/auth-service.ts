import { getDemoUser } from "@/domain/users";
import { getDemoState, saveDemoState } from "./demo-repository";
import type { Role } from "@/types";

export const authService = {
  loginDemo(role: Role) {
    const next = { ...getDemoState(), role };
    saveDemoState(next);
    return getDemoUser(role);
  },

  getCurrentUser() {
    return getDemoUser(getDemoState().role);
  },

  logout() {
    const next = { ...getDemoState(), role: "cliente" as Role };
    saveDemoState(next);
    return getDemoUser("cliente");
  }
};
