import { Component, computed, effect, signal } from '@angular/core';
import { User } from '../models';

@Component({
  selector: 'app-signals-demo',
  imports: [],
  template: `
    <button (click)="setSignals()">Set Signal Values</button>
    <button (click)="updateSignals()">Update Signal Values</button>
  `,
  styles: ``,
})
export class SignalsDemo {
  //create a Writable signal
  count = signal<number>(0);
  userName = signal<String>('Alice');
  isLoading = signal<boolean>(false);
  user = signal<User | null>(null);
  userList = signal<User[] | null>([]);

  //computed - derived readonly signal
  doubleCount = computed(() => this.count() * 2);

  constructor() {
    effect(() => {
      console.log(
        'Reading the signals using () inside the effect',
        this.count(),
        this.userName(),
        this.isLoading(),
        this.user(),
        this.userList(),
        this.doubleCount(),
      );
    });
  }
  ngOnInit() {
    console.log(
      'Reading the signals using ()',
      this.count(),
      this.userName(),
      this.isLoading(),
      this.user(),
      this.userList(),
    );
    console.log(
      'Reading the signals without ()',
      this.count,
      this.userName,
      this.isLoading,
      this.user,
      this.userList,
    );
  }

  setSignals(): void {
    this.count.set(5);
    this.userName.set('New User Name');
    this.isLoading.set(true);
    this.user.set({ id: 1, name: 'Alice', email: 'Smith@test.com', role: 'Admin', age: 30 });
    this.userList.set([{ id: 1, name: 'Alice', email: 'Smith@test.com', role: 'Admin', age: 30 }]);
  }
  updateSignals(): void {
    //updating signals by calling update on the signals
    this.count.update((current) => current + 1);
    //Immutable object update using spread to create a new reference
    this.user.update((current) => (current ? { ...current, name: 'New User Name' } : current));
  }
}
