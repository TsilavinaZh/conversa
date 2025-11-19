import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './about.component.html',
    styleUrls: ['./about.component.css']
})
export class AboutComponent {
    stats = [
        { value: '4+', label: 'Unit Categories' },
        { value: '20+', label: 'Supported Units' },
        { value: '∞', label: 'Conversions' },
        { value: '100%', label: 'Accuracy' }
    ];

    team = [
        {
            name: 'Tendry Tsilavina',
            role: 'Lead Developer',
            description: 'Full-stack developer with expertise in Angular and TypeScript.'
        },
        {
            name: 'Fitiana',
            role: 'Developer',
            description: 'Passionate about creating beautiful and intuitive user experiences.'
        }
    ];
}
