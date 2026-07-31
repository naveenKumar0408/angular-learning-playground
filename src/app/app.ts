import { Component, signal } from '@angular/core';
import { TemplateSyntax } from './template-syntax/template-syntax';
import { ControlFlow } from './control-flow/control-flow';
import { LifeCycleDemo } from './life-cycle-demo/life-cycle-demo';

@Component({
  selector: 'app-root',
  imports: [TemplateSyntax, ControlFlow, LifeCycleDemo],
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
