import { Component } from '@angular/core';

@Component({
    selector: 'app-testimonials',
    templateUrl: './testimonials.component.html',
    styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent {
    testimonials = [
        {
            name: 'Joe Doe',
            role: 'Product Designer',
            avatar: '/assets/images/joe-avatar.png',
            message: 'NeoGlass helped me speed up design delivery and keep consistency across screens. Amazing kit!'
        },
        {
            name: 'John Smith',
            role: 'Frontend Developer',
            avatar: '/assets/images/john-avatar.png',
            message: 'The UI components are well-built, customizable and look stunning. Love the glassmorphic style!'
        },
        {
            name: 'Emily Carter',
            role: 'Project Manager',
            avatar: '/assets/images/emily-avatar.png',
            message: 'Beautiful UI and smooth developer experience. Worth every cent!'
        }
    ];
}
