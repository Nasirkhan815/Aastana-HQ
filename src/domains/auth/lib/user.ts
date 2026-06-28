export type UserStatus = "active" | "pending" | "suspended" | "disabled"
export type UserRole = "super_admin" | "admin" | "editor" | "researcher" | "volunteer" | "moderator" | "viewer"

export interface UserProfile {
  id: string
  displayName: string | null
  avatarUrl: string | null
  bio: string | null
  role: UserRole
  status: UserStatus
  preferredLanguage: string
  theme: string
  timezone: string
  lastLogin: Date | null
  createdAt: Date
  updatedAt: Date
}

export function isActiveUser(status: UserStatus): boolean {
  return status === "active"
}

export function isPendingUser(status: UserStatus): boolean {
  return status === "pending"
}

export function isSuspendedUser(status: UserStatus): boolean {
  return status === "suspended"
}

export function isDisabledUser(status: UserStatus): boolean {
  return status === "disabled"
}
