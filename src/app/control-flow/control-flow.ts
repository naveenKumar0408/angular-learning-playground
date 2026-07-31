import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-control-flow',
  imports: [],
  template: `
    @if (isLoading()) {
      <div class="spinner">Loading ...</div>
    } @else if (error()) {
      <div class="error-banner">
        Error : {{ error() }}
        <button (click)="retry()">Retry</button>
      </div>
    } @else {
      <h2>Users ({{ users().length }})</h2>
      <ul>
        @for (user of users(); track user.id) {
          <li [class.inactive]="!user.isActive" [class.first-item]="$first">
            <span>{{ $index + 1 }} / {{ $count }}</span>
            <strong> {{ user.name }} </strong>
            @switch (user.role) {
              @case ('admin') {
                <span class="badge">Admin</span>
              }
              @case ('editor') {
                <span class="badge">Editor</span>
              }
              @default {
                <span class="badge">Viewer</span>
              }
            }
          </li>
        } @empty {
          <li class="no-results">No Users Found</li>
        }
      </ul>
    }
  `,
  styles: ``,
})
export class ControlFlow {
  isLoading = signal(false);
  error = signal<string | null>(null);
  users = signal<{ id: number; name: string; role: string; isActive: boolean }[]>([
    { id: 1, name: 'Alice', role: 'Admin', isActive: true },
    { id: 2, name: 'Jane', role: 'Editor', isActive: true },
    { id: 3, name: 'Doe', role: 'Viewer', isActive: true },
    { id: 4, name: 'Joe', role: 'Viewer', isActive: true },
    { id: 5, name: 'Ruth', role: 'Editor', isActive: true },
  ]);
  retry(): void {
    this.isLoading.set(true);
    this.error.set(null);
  }
}
