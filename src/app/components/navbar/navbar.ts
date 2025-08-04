import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';



@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
isScroling: boolean = false;

@HostListener('window:scroll', [])
onWindowScroll() {
  this.isScroling = window.scrollY > 30;
}

}

