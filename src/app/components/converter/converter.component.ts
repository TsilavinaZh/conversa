import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConversionService, Unit, UnitCategory } from '../../services/conversion.service';

@Component({
    selector: 'app-converter',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './converter.component.html',
    styleUrls: ['./converter.component.css']
})
export class ConverterComponent implements OnInit {
    categories: { id: UnitCategory; name: string }[] = [
        { id: 'length', name: 'Length' },
        { id: 'weight', name: 'Weight' },
        { id: 'temperature', name: 'Temperature' },
        { id: 'digital', name: 'Digital' }
    ];

    selectedCategory: UnitCategory = 'length';
    units: Unit[] = [];

    fromUnit: string = '';
    toUnit: string = '';
    fromValue: number = 1;
    toValue: number = 0;

    constructor(private conversionService: ConversionService) { }

    ngOnInit() {
        this.updateUnits();
    }

    selectCategory(category: UnitCategory) {
        this.selectedCategory = category;
        this.updateUnits();
    }

    updateUnits() {
        this.units = this.conversionService.getUnits(this.selectedCategory);
        this.fromUnit = this.units[0].code;
        this.toUnit = this.units[1]?.code || this.units[0].code;
        this.convert();
    }

    convert() {
        this.toValue = this.conversionService.convert(
            this.fromValue,
            this.fromUnit,
            this.toUnit,
            this.selectedCategory
        );
    }

    onFromValueChange() {
        this.convert();
    }

    onUnitChange() {
        this.convert();
    }

    swapUnits() {
        const temp = this.fromUnit;
        this.fromUnit = this.toUnit;
        this.toUnit = temp;
        this.convert();
    }
}
