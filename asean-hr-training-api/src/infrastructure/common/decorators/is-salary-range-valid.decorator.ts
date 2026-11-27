/* eslint-disable @typescript-eslint/no-unused-vars */
import { CreateJobTemplateDto } from '@presentations/dtos/job-template';
import { ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';

@ValidatorConstraint({ name: 'IsSalaryRangeValid', async: false })
export class IsSalaryRangeValid implements ValidatorConstraintInterface {
  validate(_, args: ValidationArguments): boolean {
    const createJobTemplateDto = args.object as CreateJobTemplateDto;
    const { salaryRangeFrom, salaryRangeTo } = createJobTemplateDto;
    if (salaryRangeFrom === null || salaryRangeFrom === undefined) return false;
    if (salaryRangeTo === null || salaryRangeTo === undefined) return false;
    return +salaryRangeFrom <= +salaryRangeTo;
  }

  defaultMessage(args: ValidationArguments): string {
    if (args.property === 'salaryRangeFrom')
      return 'The start point of the salary range (salaryRangeFrom) must be less than or equal to the end point (salaryRangeTo).';
    return 'The end point of the salary range (salaryRangeTo) must be greater than or equal to the start point (salaryRangeFrom).';
  }
}
