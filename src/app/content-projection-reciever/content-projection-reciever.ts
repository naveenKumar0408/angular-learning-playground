import { Component } from '@angular/core';

@Component({
  selector: 'app-content-projection-reciever',
  imports: [],
  template: `
    <div class="card">
      <ng-content></ng-content>
      <ng-content select="header"></ng-content>
      <p>
        The above tag is actually ng-content in the reciever component which will get replaced by
        the content sent from the sender component
      </p>
    </div>
  `,
  styles: [
    `
      .card {
        border: 1px solid #ccc;
        padding: 1rem;
      }
    `,
  ],
})
export class ContentProjectionReciever {}
