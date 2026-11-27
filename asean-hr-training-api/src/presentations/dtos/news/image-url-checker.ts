import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
  ValidatorConstraintInterface,
  ValidatorConstraint,
} from 'class-validator';

@ValidatorConstraint({ async: false }) // No need for async if the validation is synchronous
export class ImageUrlCheckerConstraint implements ValidatorConstraintInterface {
  validate(value: any) {
    if (typeof value !== 'string') return false;

    // Regex patterns for file URLs and cloud URLs
    const fileUrlPattern = /^file:\/\//;
    const cloudUrlPattern = /^(https?:\/\/)(.*\.(amazonaws\.com|googleapis\.com|azureedge\.net))/;

    // Check if the URL matches either pattern
    return fileUrlPattern.test(value) || cloudUrlPattern.test(value);
  }

  defaultMessage(args: ValidationArguments) {
    // Returning a custom error message
    return `${args.property} must be a valid URL from a file or cloud storage`;
  }
}

export function ImageUrlChecker(validationOptions?: ValidationOptions) {
  return function (object: unknown, propertyName: string) {
    registerDecorator({
      name: 'isUrlFromFileOrCloud',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: ImageUrlCheckerConstraint,
    });
  };
}
