import { Routes } from '@angular/router';
import { HomeComponent } from '../components/home/home.component';
import { AboutComponent } from '../components/about/about.component';
import { ProgramsComponent } from '../components/programs/programs.component';
import { AdmissionsComponent } from '../components/admissions/admissions.component';
import { EventsComponent } from '../components/events/events.component';
import { FacultyComponent } from '../components/faculty/faculty.component';
import { GalleryComponent } from '../components/gallery/gallery.component';
import { CampusLifeComponent } from '../components/campus-life/campus-life.component';
import { FAQComponent } from '../components/faq/faq.component';
import { ContactComponent } from '../components/contact/contact.component';
import { ApplyComponent } from '../components/apply/apply.component';

export const routes: Routes = [
    {
        path:'',
        component:HomeComponent
    },
    {
        path:'About',
        component:AboutComponent
    },
    {
        path:'programs',
        component:ProgramsComponent
    },
    {
        path:'admissions',
        component:AdmissionsComponent
    },
    {
        path:'events',
        component:EventsComponent
    },
    {
        path:'gallery',
        component:GalleryComponent
    },
     {
        path:'faculty',
        component:FacultyComponent
    },
     {
        path:'campuslife',
        component:CampusLifeComponent
    },
    {
        path:'faq',
        component:FAQComponent
    },
    {
        path:'contact',
        component:ContactComponent
    },
     {
        path:'apply',
        component:ApplyComponent
    },
];
