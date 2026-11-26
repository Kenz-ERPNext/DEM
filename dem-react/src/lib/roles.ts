// Who may use DEM. The server decides from the user's roles (dem/roles.py: System Manager, Admin,
// Accounts Manager, Accounts User, Task Staff) and sends the answer in the boot data.

import { getBoot, type Boot } from "./boot";

export const hasDemAccess = (boot: Boot = getBoot()): boolean => !!boot.has_access;

/** Managers may delete records. */
export const canManage = (boot: Boot = getBoot()): boolean => !!boot.can_manage;
