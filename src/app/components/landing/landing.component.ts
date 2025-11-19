import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-landing',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './landing.component.html',
    styleUrls: ['./landing.component.css']
})
export class LandingComponent {
    features = [
        {
            title: 'Length Conversion',
            description: 'Convert between meters, kilometers, miles, feet, and more with precision.'
        },
        {
            title: 'Weight Conversion',
            description: 'Easily convert kilograms, pounds, ounces, and other weight units.'
        },
        {
            title: 'Temperature Conversion',
            description: 'Switch between Celsius, Fahrenheit, and Kelvin instantly.'
        },
        {
            title: 'Digital Storage',
            description: 'Convert bytes, kilobytes, megabytes, gigabytes, and terabytes.'
        }
    ];
}
