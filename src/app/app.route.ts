import { Routes } from '@angular/router';

import { routes as usersRoutes } from './users/users.route';
import { NoTaskComponent } from './tasks/no-task/no-task.component';
import { UserTasksComponent } from './users/user-tasks/user-tasks.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [
    {
        path: '', // <your-domain>/
        component: NoTaskComponent,
    },
    {
        path: 'users/:userId', // <your-domain>/users/<uid>
        component: UserTasksComponent,
        children: usersRoutes,
    },
    {
        path: '**', // <your-domain>/anything-else
        component: NotFoundComponent,
    }
];