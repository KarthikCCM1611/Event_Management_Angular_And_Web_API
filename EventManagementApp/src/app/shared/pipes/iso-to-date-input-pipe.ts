import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'isoToDateInput',
})
export class IsoToDateInputPipe implements PipeTransform {

  transform(value: string | Date | null | undefined, ...args: unknown[]): unknown {

    if (!value) return '';

    // If it's already a string like "2026-02-09T00:00:00"
    if (typeof value === 'string') {
      return value.includes('T') ? value.split('T')[0] : value;
    }

    // If it's a Date object
    return value.toISOString().substring(0, 10);
  }

}
