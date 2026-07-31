import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-template-syntax',
  imports: [FormsModule],
  templateUrl: './template-syntax.html',
  styleUrl: './template-syntax.scss',
})
export class TemplateSyntax {
  title = 'Template Syntax';
  cartItems = ['book', 'pen', 'lamp'];
  avatarUrl = 'https://example.com/avatar.jpg';
  isSubmitting = false;
  isSubmittingSignalProperty = signal(false);
  isActive = true;
  isError = false;
  columnSpan = 2;
  user: { displayName: string } | null = { displayName: 'Test User' };
  username = '';

  onSave(): void {
    this.isSubmitting = true;
    setTimeout(() => {
      this.isSubmitting = false;
    }, 1500);
  }
  onSaveUsingSignal(): void {
    this.isSubmittingSignalProperty.set(true);
    setTimeout(() => {
      this.isSubmittingSignalProperty.set(false);
    }, 1500);
  }
  onButtonClick(event: MouseEvent): void {
    console.log('Clicked at :', event.clientX, event.clientY);
  }
  onEnterPressed(): void {
    console.log('Enter Pressed');
  }
}
