import { Component } from '@angular/core';
import { ContentService } from '../../service/content.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-events',
  imports: [CommonModule,RouterModule],
  templateUrl: './events.component.html',
  styleUrl: './events.component.scss'
})
export class EventsComponent {
  constructor(public contentService: ContentService) {}
}
