import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-download',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './download.component.html',
    styleUrls: ['./download.component.css']
})
export class DownloadComponent {
    platforms = [
        {
            name: 'Windows',
            description: 'Download for Windows 10 and later',
            version: 'v1.0.0',
            size: '45 MB',
            available: true
        },
        {
            name: 'macOS',
            description: 'Download for macOS 11 and later',
            version: 'v1.0.0',
            size: '38 MB',
            available: true
        },
        {
            name: 'Linux',
            description: 'Download for Ubuntu, Fedora, and more',
            version: 'v1.0.0',
            size: '42 MB',
            available: true
        },
        {
            name: 'Android',
            description: 'Get it on Google Play',
            version: 'v1.0.0',
            size: '15 MB',
            available: false
        },
        {
            name: 'iOS',
            description: 'Download on the App Store',
            version: 'v1.0.0',
            size: '18 MB',
            available: false
        }
    ];

    // downloadApp(platform: string) {
    //     alert(`Download for ${platform} will be available soon!`);
    // }
}
