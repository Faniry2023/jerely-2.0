import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { EtapSlide } from './test/etap-slide/etap-slide';
import { Dashboard } from './pages/dashboard/dashboard';
import { Fanorona } from './test/fanorona/fanorona';
import { Test } from './pages/test/test';
import { Layout } from './pages/welcome/layout/layout';
import { Home } from './pages/welcome/pages/home/home';
import { Products } from './pages/welcome/pages/products/products';
import { Price } from './pages/welcome/pages/price/price';
import { About } from './pages/welcome/pages/about/about';
import { Contact } from './pages/welcome/pages/contact/contact';
import { Notfound } from './pages/notfound/notfound';
import { Suspended } from './pages/suspended/suspended';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'jerely',
        pathMatch: 'full'
    },
    { path: 'jerely/login', component: Login },
    { path: 'jerely/register', component: Register },
    { path: 'jerely/dashboard', component: Dashboard },
    { path: 'jerely/test', component: EtapSlide },
    { path: 'test', component: Test },
    { path: 'fanorona', component: Fanorona },
    {
        path: 'jerely',
        component: Layout,
        children: [
            { path: '', component: Home, title: 'JERELY' },
            { path: 'produits', component: Products, title: 'Nos produits' },
            { path: 'tarifs', component: Price, title: 'Tarifs' },
            { path: 'a-propos', component: About, title: 'À propos' },
            { path: 'contact', component: Contact, title: 'Contact' },
        ]
    },
    {
        path:'suspended',
        component: Suspended,
    },
    {
        path:'**',
        component: Notfound
    }
];
