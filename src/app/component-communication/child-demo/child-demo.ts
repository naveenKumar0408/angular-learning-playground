import { Component, computed, input, output } from '@angular/core';
import { User } from '../../models';

@Component({
  selector: 'app-child-demo',
  imports: [],
  template: `
    <div [class.selected]="isSelected()">
      <h3>{{ user().name }}</h3>
      <p>{{ user().email }}</p>
      <span>{{ user().role }}</span> |
      <span>{{ userName() }}</span>
      <p>{{ displayName() }}</p>
      <button (click)="onSelect()">Select</button>
      <button (click)="onDelete()">Delete</button>
    </div>
  `,
  styles: ``,
})
export class ChildDemo {
  //input() recieves data from parent returns a signal
  readonly user = input.required<User>(); //Required - parent must provide a value else throws compile error
  readonly isSelected = input<boolean>(false); //optional with a default value
  readonly userAge = input(0, { transform: (v: string) => Number(v) });
  readonly email = input<string>('', { alias: 'fullName' });
  //computed - values derived from input signal
  readonly displayName = computed(() => {
    `${this.user().name} ${this.user().role}`;
  });

  readonly userName = computed(() => this.email().split('@')[0]);
  //output() -- sends events to parent -- no Event emitter needed
  readonly userSelected = output<User>();
  readonly userDeleted = output<number>();
  readonly dismissed = output();

  onSelect(): void {
    this.userSelected.emit(this.user());
  }
  onDelete(): void {
    this.userDeleted.emit(this.user().id);
  }
}
