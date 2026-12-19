export const trimString = (str) => str.trim();
export const findSubstring = (str, sub) => str.includes(sub);
export const matchPattern = (str, regex) => str.match(regex);
export const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);
export const reverseString = (str) => str.split('').reverse().join('');
