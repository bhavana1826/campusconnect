import { Component } from '@angular/core';
import { ContentService } from '../../service/content.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-campus-life',
  imports: [CommonModule,RouterModule],
  templateUrl: './campus-life.component.html',
  styleUrl: './campus-life.component.scss'
})
export class CampusLifeComponent {
constructor(public contentService:ContentService){}
}
