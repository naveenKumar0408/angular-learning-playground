import { Component, signal, computed, effect } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-signals-lab',
  standalone: true,
  template: `
    <h3>Signals Lab — watch console while clicking</h3>

    <section>
      <h4>1. BehaviorSubject vs Signal</h4>
      <button (click)="bumpCartRx()">Bump cart (BehaviorSubject)</button>
      <button (click)="bumpCartSignal()">Bump cart (Signal)</button>
    </section>

    <section>
      <h4>2. Immutable update — null guard</h4>
      <button (click)="updateUserBroken()">Update user (BROKEN — stays null)</button>
      <button (click)="seedUser()">Seed user first</button>
      <button (click)="updateUserFixed()">Update user (fixed)</button>
    </section>

    <section>
      <h4>3. Lazy computed — only recomputes on READ</h4>
      <button (click)="raisePrice()">Raise price (no log yet from this alone)</button>
      <button (click)="showTotal()">Read total (forces recompute)</button>
    </section>

    <section>
      <h4>4. Reactive context — same method, tracked or not</h4>
      <button (click)="callGetPriceRawDirect()">Call getPriceRaw() directly — NOT tracked</button>
    </section>

    <section>
      <h4>5. Effect — async, batched flush</h4>
      <button (click)="bumpBoth()">Bump price + qty together (effect runs ONCE, after)</button>
    </section>
  `,
})
export class SignalsLabComponent {
  // ── 1. BehaviorSubject vs Signal ─────────────────────────────
  cartCount$ = new BehaviorSubject<number>(0);
  cartCountSignal = signal(0);

  constructor() {
    this.cartCount$.subscribe((v) => console.log('[RxJS] cart via subscribe:', v));

    // effect() is a reactive context — auto-tracks cartCountSignal
    effect(() => console.log('[Signal] cart via effect:', this.cartCountSignal()));

    // effect for section 3/5 demo — total
    effect(() => console.log('[Effect] total is now:', this.total()));
  }

  bumpCartRx(): void {
    this.cartCount$.next(this.cartCount$.value + 1); // .value = sync read, no subscribe needed
  }

  bumpCartSignal(): void {
    this.cartCountSignal.update((c) => c + 1); // triggers effect on next microtask flush
  }

  // ── 2. Immutable update — null guard bug ─────────────────────
  user = signal<User | null>(null);

  updateUserBroken(): void {
    // current is null → ternary false branch → returns null → same reference → no change → effect never fires
    this.user.update((current) => (current ? { ...current, name: 'New Name' } : current));
    console.log('[Broken] user is still:', this.user()); // still null
  }

  seedUser(): void {
    this.user.set({ id: 1, name: 'Alice', email: 'a@x.com', role: 'admin' });
  }

  updateUserFixed(): void {
    // now current is truthy → spread creates NEW object reference → change detected
    this.user.update((current) => (current ? { ...current, name: 'New Name' } : current));
    console.log('[Fixed] user is now:', this.user());
  }

  // ── 3. Lazy computed ──────────────────────────────────────────
  price = signal(100);
  qty = signal(2);

  total = computed(() => {
    console.log('%c[Computed] recomputing total!', 'color: orange'); // watch WHEN this fires
    return this.price() * this.qty();
  });

  raisePrice(): void {
    console.log('sync: about to set price');
    this.price.set(this.price() + 10); // marks total + effect dirty, does NOT recompute yet
    console.log('sync: done setting price — recompute log appears AFTER, via effect flush');
  }

  showTotal(): void {
    console.log('[Read] total() =', this.total()); // forces recompute if still stale
  }

  // ── 4. Reactive context — spotlight on/off ───────────────────
  getPriceRaw(): number {
    return this.price(); // reading here — tracked ONLY if called from inside computed/effect/template
  }

  callGetPriceRawDirect(): void {
    const val = this.getPriceRaw(); // called from a plain method — spotlight OFF — NOT tracked
    console.log('[Untracked] getPriceRaw() called directly:', val);
  }

  // ── 5. Effect — async, batched ────────────────────────────────
  bumpBoth(): void {
    console.log('sync: about to set price');
    this.price.set(this.price() + 100); // marks effect dirty, schedules flush
    console.log('sync: about to set qty');
    this.qty.set(this.qty() + 1); // marks dirty again — already scheduled, no duplicate
    console.log('sync: done — effect body runs ONCE, after this block, in microtask flush');
  }
}
