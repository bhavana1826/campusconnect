import { Component } from '@angular/core';
import { ContentService } from '../../service/content.service';
import Swal from 'sweetalert2'
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-apply',
  imports: [FormsModule,CommonModule],
  templateUrl: './apply.component.html',
  styleUrl: './apply.component.scss'
})
export class ApplyComponent {
constructor(public contentService:ContentService){}
onClick(form:any) {
Swal.fire({
  title: "Applied successfully",
  icon: "success",
  draggable: true
});
form.reset();
}
}
