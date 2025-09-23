import { Routes } from '@angular/router';
import { Home } from './features/posts/pages/home/home';
import { PictureDetailPage } from './features/posts/pages/picture-detail-page/picture-detail-page';
import { RegisterPage } from './features/authentication/pages/register-page/register-page';
import { LoginPage } from './features/authentication/pages/login-page/login-page';


export const routes: Routes = [
    {path: '', component:Home},
    {path: 'picture/:id', component:PictureDetailPage},
    {path: 'register', component:RegisterPage},
    {path: 'login', component:LoginPage}
];
