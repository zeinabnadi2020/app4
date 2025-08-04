import { Component, signal } from '@angular/core';

import { Footer } from './components/footer/footer';

import { Navbar } from './components/navbar/navbar';
import { Location } from "./components/location/location";
import { RouterOutlet } from '@angular/router';
import { Router } from 'express';
@Component({
  selector: 'app-root',
  imports: [ Footer, Navbar, Location,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app4');
}
