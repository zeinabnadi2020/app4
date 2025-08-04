import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {
Portfoliosrc: string[] = [
  '/images/portfolio/imgi_1_poert1.png',
  '/images/portfolio/imgi_2_port2.png',
  '/images/portfolio/imgi_3_port3.png',
  '/images/portfolio/imgi_1_poert1.png',
  '/images/portfolio/imgi_2_port2.png',
  '/images/portfolio/imgi_3_port3.png',

];
flag: boolean = true;
modelImg: string = "";
hideModel(element:EventTarget|null,img:HTMLImageElement):void {
if (element== img)return;
this.flag = true;
}
}

