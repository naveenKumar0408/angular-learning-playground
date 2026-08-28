import { Component, signal } from '@angular/core';
import { TemplateSyntax } from './template-syntax/template-syntax';
import { ControlFlow } from './control-flow/control-flow';
import { LifeCycleDemo } from './life-cycle-demo/life-cycle-demo';
import { ParentDemo } from './component-communication/parent-demo/parent-demo';
import { SignalsDemo } from './signals-demo/signals-demo';
import { SignalsLabComponent } from './signals-lab/signals-lab';
import { ContentProjectionSender } from './content-projection-sender/content-projection-sender';
import { PipesDemo } from './pipes-demo/pipes-demo';
import { ObservablesDemo } from './observables-demo/observables-demo';

@Component({
  selector: 'app-root',
  // imports: [TemplateSyntax, ControlFlow, LifeCycleDemo, ParentDemo,SignalsDemo,SignalsLabComponent,ContentProjectionSender,
  // PipesDemo],
  imports: [ObservablesDemo],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // protected readonly title = signal('angular-learning-playground');
  // someProp = 'test';
  // userIdDecoratorInput = 1;
  // userIdSignalInput = signal<number>(2);
  // updateInputValue() {
  //   this.userIdDecoratorInput += 1;
  //   this.userIdSignalInput.set(this.userIdDecoratorInput);
  // }
  // onCardClick(): void {
  //   console.log('Card Clicked');
  // }
  // onButtonClick(): void {
  //   console.log(`without Event.stopPropogation On Button Clicked and Card Clicked events
  //     will be fired on clicking the button`);
  // }
  // onButtonClick2(event: Event): void {
  //   event.stopPropagation();
  //   console.log(`with Event.stopPropogation Card elements event will not be fired on clicking the
  //     2nd button`);
  // }
}
