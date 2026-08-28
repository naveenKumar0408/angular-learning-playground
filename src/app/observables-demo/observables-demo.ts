import { Component, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { ObservableDemoService } from '../observable-demo-service';

//The Observer object is just an object literal created and passed to the subscribe method call
//The observer object has the following structure
interface Observer<T> {
  next: (value: T) => void;
  error: (err: any) => void;
  complete: () => void;
}

@Component({
  selector: 'app-observables-demo',
  imports: [],
  template: ` <p>observables-demo works!</p> `,
  styles: ``,
})
export class ObservablesDemo {
  readonly userList: string[] = ['user1'];
  subscriptions: Subscription | undefined;
  readonly observableDemoService = inject(ObservableDemoService);
  ngOnInit() {
    this.userList.push('user2');
    console.log(this.userList);
    //this.userList = []; Cannot assign to userlist as its a readonly property
    //Subscription and unsubscription using a subscription class property
    this.subscriptions = this.observableDemoService.observable$.subscribe({
      next: (value) => console.log('Got value', value),
      error: (error) => console.error(error),
      complete: () => console.log('Observable Emission complted'),
    });
  }
  ngOnDestroy() {
    this.subscriptions?.unsubscribe();
  }
}
