import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './demo.component.html',
  styleUrl: './demo.component.css',
})
export class DemoComponent implements OnInit {
  title = 'Title';
  isDisabled = false;
  searchTerm = 'Initial';
  constructor() {
    this.processData(); //Class methods are fully available like function declarations
    this.arrowTransform(); //Arrow class property, reference error in strict mode, undefined in JS
  }
  ngOnInit(): void {
    // setTimeout(() => {
    //   this.isDisabled = true;
    // }, 2000);
    console.log('this is search term in ngOnInit', this.searchTerm);
  }
  processData() {
    return [1, 2, 3].map((x) => x * 2);
  }
  arrowTransform = () => {
    console.log('Transfrorm');
  };
  onClick(event: Event) {
    console.log(event);
    // this.isDisabled = true;
    console.log('this is search term later', this.searchTerm);
  }
  onClick2() {
    this.searchTerm = 'updated newly';
    console.log('this is search term in click event 2', this.searchTerm);
  }
}
