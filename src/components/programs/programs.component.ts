import { Component } from '@angular/core';
import { ContentService } from '../../service/content.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-programs',
  imports: [CommonModule,RouterModule],
  templateUrl: './programs.component.html',
  styleUrl: './programs.component.scss'
})
export class ProgramsComponent {
constructor(public contentService:ContentService){}
}
