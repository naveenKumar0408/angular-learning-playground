import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: true,
  pure: true,
})
export class TruncatePipe implements PipeTransform {
  //creating a truncate pipe to truncate the string upto a certain length passed as
  //parameter to the pipe and display ... instead of the actual text
  transform(value: string | null | undefined, maxLength = 50, suffix = '...'): string {
    if (!value) return '';
    if (value.length < maxLength) return value;
    return value.slice(0, maxLength).trimEnd() + suffix;
  }
}
