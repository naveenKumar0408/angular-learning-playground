import { Component, signal } from '@angular/core';
import { TemplateSyntax } from './template-syntax/template-syntax';
import { ControlFlow } from './control-flow/control-flow';
import { LifeCycleDemo } from './life-cycle-demo/life-cycle-demo';
import { ParentDemo } from './component-communication/parent-demo/parent-demo';
import { SignalsDemo } from './signals-demo/signals-demo';
import { SignalsLabComponent } from './signals-lab/signals-lab';

@Component({
  selector: 'app-root',
  // imports: [TemplateSyntax, ControlFlow, LifeCycleDemo, ParentDemo,SignalsDemo],
  imports: [SignalsDemo, SignalsLabComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // protected readonly title = signal('angular-learning-playground');
  someProp = 'test';
  userIdDecoratorInput = 1;
  userIdSignalInput = signal<number>(2);

  updateInputValue() {
    this.userIdDecoratorInput += 1;
    this.userIdSignalInput.set(this.userIdDecoratorInput);
  }
}
