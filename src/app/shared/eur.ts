import { Pipe, PipeTransform } from '@angular/core';

const whole = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 0 });
const cents = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 });

@Pipe({ name: 'eur' })
export class Eur implements PipeTransform {
  transform(value: number): string {
    return (Number.isInteger(value) ? whole : cents).format(value);
  }
}

const nbFmt = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });

@Pipe({ name: 'nb' })
export class Nb implements PipeTransform {
  transform(value: number): string {
    return nbFmt.format(value);
  }
}
