/**
 * Vectova Utility Functions
 */

/**
 * Utility to conditionally combine CSS class names.
 * @param  {...string} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
