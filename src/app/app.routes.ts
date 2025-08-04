import { Routes } from '@angular/router';
import { Component } from '@angular/core';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Portfolio } from './components/portfolio/portfolio';
import { Contact } from './components/contact/contact';

export const routes: Routes = [
    {path:'', component: Home },
    {path: 'about', component: About},
    {path:'portfolio',component:Portfolio},
    {path:'contact',component:Contact},
    {path: '**', redirectTo: '/home' }

];
