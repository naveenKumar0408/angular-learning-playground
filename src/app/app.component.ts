import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DemoComponent } from './demo/demo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DemoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  //title = 'Angular-learning-playground';
  readonly title = 'Hello';
  readonly title1: string = 'Hello';
  private count = 0;
  constructor() {
    //this.title = 'Hi'; //Type '"Hi"' is not assignable to type '"Hello"'.
    this.title1 = 'Hi';
  }
  ngoninit() {
    this.increment();
  }
  change() {
    //this.title = 'Test'; //Cannot assign to 'title' because it is a read-only property.
    //this.title1 = 'New';
  }
  increment() {
    this.count++;
  }
}
