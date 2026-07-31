import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  ElementRef,
  Input,
  input,
  OnChanges,
  OnDestroy,
  OnInit,
  signal,
  SimpleChanges,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-life-cycle-demo',
  imports: [],
  template: `{{ title() }}`,
  styles: ``,
})
export class LifeCycleDemo
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  title = signal('');
  userIdSignal = input<number>(0);
  @Input() userId: number = 0;

  //constructor called when the class is created
  constructor() {
    //'Inject services via inject()'
    //Dont call HTTP Calls DOM Access Read signal inputs
    console.log('1 -Constructor Called when the class is created');
    console.log(
      `Signal and decorator input values in Constructor, Input decorator value - ${this.userId}, Input signal Value - ${this.userIdSignal()}`,
    );
  }

  //ngOnChanges called before ngOnInit fires and everytime when @Input input fires, not for signal inputs
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['userId'] && !changes['userId'].firstChange) {
      console.log('2 - ngOnChanges fires for @Input value changes');
      console.log('userId changed :', changes['userId'].currentValue);
    }
    console.log('2 - ngOnChanges fires for @Input value set');

    console.log(
      `Signal and decorator input values in ngOnChanges, Input decorator value - ${this.userId}, Input signal Value - ${this.userIdSignal()}`,
    );
  }

  //Runs once - right place for initialization
  ngOnInit(): void {
    console.log('3 - ngOnInit - Signal input values available here');
    console.log(`The Complete Lifecycle order
      Constructor -> ngOnChanges -> ngOnInit -> ngDoCheck -> ngAfterContentInit -> ngAfterContentChecked ->
      ngAfterViewInit -> ngAfterViewChecked -> ngOnDestroy`);
    console.log(
      `Signal and decorator input values in ngOnInit, Input decorator value - ${this.userId}, Input signal Value - ${this.userIdSignal()}`,
    );
  }

  ngDoCheck(): void {
    console.log('4 - ngDoCheck runs on every change detection cycle');
  }
  ngAfterContentInit(): void {
    console.log('5 - ngAfterContentInit fires once after ng-content is projected');
  }
  ngAfterContentChecked(): void {
    console.log('6 - ngAfterContentChecked fires after projected ng-content is checked');
  }
  ngAfterViewInit(): void {
    console.log(`7 - ngAfterViewInit fires once the DOM and child components are ready'
  o  viewChild is available here'
    Dont Update template bound state, ExpressionChangedAfterItHasBeenChecked error`);
  }
  ngAfterViewChecked(): void {
    console.log('8 - ngAfterViewChecked fires after the view is checked');
  }
  ngOnDestroy() {
    console.log('9 - Fires just before the component is destroyed');
  }
}
