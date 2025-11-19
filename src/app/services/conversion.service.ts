import { Injectable } from '@angular/core';

export type UnitCategory = 'length' | 'weight' | 'temperature' | 'digital';

export interface Unit {
  code: string;
  name: string;
  factor?: number; // Factor relative to base unit (e.g., meter, gram, bit)
}

@Injectable({
  providedIn: 'root'
})
export class ConversionService {

  private units: Record<UnitCategory, Unit[]> = {
    length: [
      { code: 'm', name: 'Meters', factor: 1 },
      { code: 'km', name: 'Kilometers', factor: 1000 },
      { code: 'cm', name: 'Centimeters', factor: 0.01 },
      { code: 'mm', name: 'Millimeters', factor: 0.001 },
      { code: 'mi', name: 'Miles', factor: 1609.34 },
      { code: 'yd', name: 'Yards', factor: 0.9144 },
      { code: 'ft', name: 'Feet', factor: 0.3048 },
      { code: 'in', name: 'Inches', factor: 0.0254 }
    ],
    weight: [
      { code: 'kg', name: 'Kilograms', factor: 1000 },
      { code: 'g', name: 'Grams', factor: 1 },
      { code: 'mg', name: 'Milligrams', factor: 0.001 },
      { code: 'lb', name: 'Pounds', factor: 453.592 },
      { code: 'oz', name: 'Ounces', factor: 28.3495 }
    ],
    temperature: [
      { code: 'C', name: 'Celsius' },
      { code: 'F', name: 'Fahrenheit' },
      { code: 'K', name: 'Kelvin' }
    ],
    digital: [
      { code: 'B', name: 'Bytes', factor: 1 },
      { code: 'KB', name: 'Kilobytes', factor: 1024 },
      { code: 'MB', name: 'Megabytes', factor: 1024 * 1024 },
      { code: 'GB', name: 'Gigabytes', factor: 1024 * 1024 * 1024 },
      { code: 'TB', name: 'Terabytes', factor: 1024 * 1024 * 1024 * 1024 }
    ]
  };

  getUnits(category: UnitCategory): Unit[] {
    return this.units[category];
  }

  convert(value: number, from: string, to: string, category: UnitCategory): number {
    if (category === 'temperature') {
      return this.convertTemperature(value, from, to);
    }

    const fromUnit = this.units[category].find(u => u.code === from);
    const toUnit = this.units[category].find(u => u.code === to);

    if (!fromUnit || !toUnit || fromUnit.factor === undefined || toUnit.factor === undefined) {
      throw new Error('Invalid units for conversion');
    }

    // Convert to base unit then to target unit
    const baseValue = value * fromUnit.factor;
    return baseValue / toUnit.factor;
  }

  private convertTemperature(value: number, from: string, to: string): number {
    let celsius: number;

    // Convert to Celsius first
    switch (from) {
      case 'C': celsius = value; break;
      case 'F': celsius = (value - 32) * 5 / 9; break;
      case 'K': celsius = value - 273.15; break;
      default: throw new Error('Invalid temperature unit');
    }

    // Convert from Celsius to target
    switch (to) {
      case 'C': return celsius;
      case 'F': return (celsius * 9 / 5) + 32;
      case 'K': return celsius + 273.15;
      default: throw new Error('Invalid temperature unit');
    }
  }
}
