import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Lists } from './lists/lists';
import { Messages } from './messages/messages';
import { UsersComponent } from './users/users.component';
import { authGuard } from './_guards/auth-guard';
import { NotFoundComponent } from './errors/not-found/not-found';
import { TestErrors } from './errors/test-errors/test-errors';
import { ServerError } from './errors/server-error/server-error';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    data: { animation: 'HomePage' }
  },

  {
    path: 'members',
    component: UsersComponent,
    canActivate: [authGuard],
    data: { animation: 'MembersPage' }
  },

  {
    path: 'lists',
    component: Lists,
    canActivate: [authGuard],
    data: { animation: 'ListsPage' }
  },

  {
    path: 'messages',
    component: Messages,
    canActivate: [authGuard],
    data: { animation: 'MessagesPage' }
  },

  {
    path: 'errors',
    component: TestErrors,
    data: { animation: 'ErrorsPage' }
  },

  {
    path: 'server-error',
    component: ServerError,
    data: { animation: 'ServerErrorPage' }
  },

  {
    path: 'not-found',
    component: NotFoundComponent,
    data: { animation: 'NotFoundPage' }
  },

  {
    path: '**',
    component: NotFoundComponent,
    data: { animation: 'NotFoundPage' }
  }
];