import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';
export function IsDateCustom(property: string, validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'IsDateCustom',
      target: object.constructor,
      propertyName: propertyName,
      constraints: [property],
      options: validationOptions,
      validator: {
        // eslint-disable-next-line
        validate(value: any, args: ValidationArguments) {
          const parsed = new Date(value);
          return parsed.toString() !== 'Invalid Date';
        },
      },
    });
  };
}
