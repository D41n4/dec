import { clsx, type ClassValue } from "clsx";

/**
 * Utility for constructing className strings conditionally
 * Wrapper around clsx for convenient imports
 *
 * @example
 * cn('btn', isActive && 'btn-active', { 'btn-disabled': disabled })
 * // Returns: 'btn btn-active' (if isActive is true and disabled is false)
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
