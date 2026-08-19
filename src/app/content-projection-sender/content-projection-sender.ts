import { Component, signal } from '@angular/core';
import { ContentProjectionReciever } from '../content-projection-reciever/content-projection-reciever';

@Component({
  selector: 'app-content-projection-sender',
  imports: [ContentProjectionReciever],
  template: `
    <app-content-projection-reciever>
      <!-- <header>
        This is Header content will be placed in the ng-content slot with the header select in the
        reciever component
      </header>
      <p>These will be placed in the slot with no select in the reciever</p>
      <h2>This is the Header content from the sender</h2>
      <p>
        This is a Paragraph content from the sender placed within the opening and closing tags of
        the reciever components selectors
      </p>
      <p>
        This part is to demo that the properties, signals and methods used in the sender component
        refers it from the sender and not the reciever
      </p> -->
      <h2>this is a sender class property {{ userName }}</h2>
      <h2>this is a sender class signal property {{ userNameSignal() }}</h2>
      <button type="button" (click)="onParentClick()">
        This Button click calls the Parent component method
      </button>
    </app-content-projection-reciever>
  `,
  styles: ``,
})
export class ContentProjectionSender {
  userName = 'Sender User Name';
  userNameSignal = signal('Sender user name signal');
  onParentClick() {
    console.log(`Button clicked from the projected child component but calls the method 
      inside the parent component`);
  }
}
