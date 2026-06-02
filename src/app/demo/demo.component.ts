import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [],
  templateUrl: './demo.component.html',
  styleUrl: './demo.component.css',
})
export class DemoComponent implements OnInit {
  constructor() {
    this.processData(); //Class methods are fully available like function declarations
    this.arrowTransform(); //Arrow class property, reference error in strict mode, undefined in JS
  }
  ngOnInit(): void {}
  processData() {
    return [1, 2, 3].map((x) => x * 2);
  }
  arrowTransform = () => {
    console.log('Transfrorm');
  };
}
