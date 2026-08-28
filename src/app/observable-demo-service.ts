import { Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class ObservableDemoService {
  //The Observable class mental model
  //   class Observable<T> {
  //The Producer function passed to the class constructor which is stored as a class instance property
  //   constructor(private producer: (observer: Observer<T>) => (() => void) | void) {}

  // the subscribe method is a class method to which the Observer object is passed while calling
  //   subscribe(observer: Observer<T>): Subscription {
  //the producer function is responsible for emitting data, completing the observable and it returns the
  //teardown function which will get called on unsubscribe
  //     const teardown = this.producer(observer);
  //the subscribe method returns a new Subscription instance which will have the unsubscribe method
  //     return new Subscription(teardown);
  //   }
  // }

  observable$ = new Observable<number>((observer) => {
    console.log('Producer Running...');
    observer.next(1);
    observer.next(2);
    observer.complete();
  });

  //The Subscription Object which has the unsubscribe method which invokes the teardown function
  //   class Subscription {
  //   private closed = false;
  //   constructor(private teardown?: () => void) {}

  //   unsubscribe() {
  //     if (this.closed) return;
  //     this.closed = true;
  //     this.teardown?.();
  //   }
  // }
}
