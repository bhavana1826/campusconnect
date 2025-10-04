import { Injectable } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ContentService {
   staticData:any
  constructor(private httpclient:HttpClient){
    this.httpclient.get<any>("json/site.json").subscribe((data)=>{
      console.log(data)
      this.staticData=data
    })
  }
}
