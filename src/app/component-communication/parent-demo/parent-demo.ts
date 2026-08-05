import { Component, signal } from '@angular/core';
import { ChildDemo } from '../child-demo/child-demo';
import { User } from '../../models';

@Component({
  selector: 'app-parent-demo',
  imports: [ChildDemo],
  template: `
    @for (user of users(); track user.id) {
      <app-child-demo
        [user]="user"
        /* [userAge]="user.age" */
        [fullName]="user.email"
        [isSelected]="selectedId() === user.id"
        (userSelected)="onUserSelected($event)"
        (userDeleted)="onUserDeleted($event)"
      ></app-child-demo>
    }
  `,
  styles: ``,
})
export class ParentDemo {
  users = signal<User[]>([
    { id: 1, name: 'Alice', email: 'Smith@test.com', role: 'Admin', age: 30 },
    { id: 2, name: 'Bob', email: 'Jones@test.com', role: 'Editor', age: 35 },
    { id: 3, name: 'Jane', email: 'Doe@test.com', role: 'Viewer', age: 19 },
    { id: 4, name: 'Bruce', email: 'Almighty@test.com', role: 'Editor', age: 23 },
  ]);

  readonly selectedId = signal<number>(0);

  onUserSelected(user: User): void {
    this.selectedId.set(user.id);
  }
  onUserDeleted(id: number): void {
    this.users.set(this.users().filter((x) => x.id !== id));
  }
}
