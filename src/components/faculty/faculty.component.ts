import { Component } from '@angular/core';
import { ContentService } from '../../service/content.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-faculty',
  imports: [CommonModule,RouterModule],
  templateUrl: './faculty.component.html',
  styleUrl: './faculty.component.scss'
})
export class FacultyComponent {
constructor(public contentService:ContentService){}
}
