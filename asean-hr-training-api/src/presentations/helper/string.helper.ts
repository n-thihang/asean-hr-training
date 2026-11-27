export class StringHelper {
  static camelToSnakeCase(str: string): string {
    return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
  }

  static capitalize(str: string): string {
    // Split the string into words based on whitespace
    return str
      .split(' ')
      .map(
        (word) =>
          // Capitalize the first letter and make the rest lowercase
          word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
      )
      .join(' '); // Join the words back into a single string
  }

  static removeUnusedSpaces(str: string): string {
    // Trim leading and trailing spaces, and replace multiple spaces with a single space
    return str
      .trim() // Remove leading and trailing spaces
      .replace(/\s+/g, ' '); // Replace multiple spaces with a single space
  }

  static isNullOrEmpty(str: string): boolean {
    return !str || str === '';
  }
}
