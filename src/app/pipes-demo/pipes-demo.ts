import {
  AsyncPipe,
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  JsonPipe,
  KeyValuePipe,
  LowerCasePipe,
  PercentPipe,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { Component, signal } from '@angular/core';
import { TruncatePipe } from '../truncate-pipe';
import { interval, map } from 'rxjs';

@Component({
  selector: 'app-pipes-demo',
  imports: [
    DatePipe,
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    CurrencyPipe,
    DecimalPipe,
    PercentPipe,
    JsonPipe,
    SlicePipe,
    AsyncPipe,
    KeyValuePipe,
  ],
  template: `
    <p>This component is used to demo built in and custom pipes!</p>
    <!-- <p>
      {{
        'this is basic built in pipe to convert the lowercase to upper case usingUppercase pipe'
          | uppercase
      }}
    </p>
    <p>{{ ' UPPERCASE TO LOWER CASE USING LOWERCASE PIPE' | lowercase }}</p>
    <p>{{ 'this is used to convert the statement using titlecase pipe' | titlecase }}</p>
    <p>This is original text from the component class {{ articleText }}</p>
    <p>This is transformed text using the Custom Truncate Pipe displaying upto 50 characters</p>
    <p>{{ articleText | truncate }}</p> -->

    <!-- Date Pipe -->
    <p>{{ today() | date }}</p>
    <p>{{ today() | date: 'short' }}</p>
    <p>{{ today() | date: 'yyyy-MM-dd' }}</p>

    <!-- Case Pipes -->
    <p>{{ name() | uppercase }}</p>
    <p>{{ name() | lowercase }}</p>
    <p>{{ name() | titlecase }}</p>

    <!-- CurrencyPipe -->
    <p>{{ price() | currency }} Default is $</p>
    <p>{{ price() | currency: 'INR' : 'symbol' : '1.0-0' }}</p>

    <!-- DecimalPipe -->
    <p>{{ value() | number: '1.2-2' }}</p>

    <!-- PercentPipe -->
    <p>{{ ratio() | percent: '1.2-2' }}</p>

    <!-- JsonPipe -->
    <pre>{{ user() | json }}</pre>

    <!-- SlicePipe -->
    <p>{{ items() | slice: 0 : 2 }}</p>

    <!-- Async Pipe -->
    <p>For every one second the count observable emits here</p>
    <!-- @if (count$ | async; as count) {
      <p>Tick : {{ count }}</p>
    } -->

    <!-- KeyValuePipe -->
    @for (entry of settings() | keyvalue; track entry.key) {
      <p>{{ entry.key }}: {{ entry.value }}</p>
    }
  `,
  styles: ``,
})
export class PipesDemo {
  articleText = `
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum vel minus eius. 
    Perferendis distinctio, eveniet sapiente eaque, ea aspernatur corrupti esse, 
    veniam earum optio delectus temporibus. Exercitationem rerum veniam harum consectetur 
    reiciendis ipsum. Illo esse cupiditate iure blanditiis fuga officia numquam, 
    sunt provident necessitatibus reiciendis corrupti illum, ab beatae repellendus perspiciatis!
     Aliquam ipsum fuga porro, iusto id nisi commodi itaque optio cupiditate sunt mollitia possimus,
      modi totam earum nulla placeat? Nemo earum perspiciatis, hic quia enim dolorem ad voluptatibus eum. 
      Dolor harum ad animi quisquam veniam in sapiente odit, nostrum earum aspernatur reprehenderit a,
       asperiores illum sequi voluptatem blanditiis, nobis laboriosam ullam autem odio architecto hic rem
        repellendus placeat! Reprehenderit aliquid quasi praesentium facilis similique, aliquam, ad esse quam,
         voluptatum consectetur animi cumque. Nam eveniet illo veniam eos enim aperiam, repudiandae earum qui 
         hic magnam! Quis eveniet quos soluta. Doloribus natus, alias numquam neque libero totam delectus
          temporibus eos cumque soluta voluptates hic porro adipisci exercitationem consectetur nulla 
          reprehenderit distinctio a! Beatae itaque asperiores voluptatibus minima unde dignissimos voluptas,
           non odio repellat consequuntur porro excepturi distinctio culpa eveniet autem, libero saepe? 
           Temporibus qui officia earum excepturi. Aspernatur molestias qui alias iste voluptatem, 
           harum autem magni quaerat commodi placeat tempore! Vitae.

  `;
  today = signal(new Date());
  name = signal('naveen kumar');
  price = signal(4999);
  value = signal(3.14159);
  ratio = signal(0.4567);
  user = signal({ id: 1, role: 'senior-dev' });
  items = signal(['Angular', 'React', 'Vue', 'Svelte']);
  settings = signal({ theme: 'dark', layout: 'grid' });

  // Observable for async pipe — emits every second
  //count$ = interval(1000).pipe(map((n) => n + 1));
}
