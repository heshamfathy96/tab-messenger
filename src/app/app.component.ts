import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SlicePipe, DatePipe, NgForOf, NgIf, NgClass } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [FormsModule, SlicePipe, DatePipe, NgForOf, NgIf, NgClass],
  standalone:true
})
export class AppComponent implements OnInit {
  me: any = { id: crypto.randomUUID(), name: this.randomName(), avatarSeed: Math.random().toString(36).slice(2,8) };
  users: any[] = [];
  messages: any[] = [];
  text: string = '';
  bc!: BroadcastChannel;

  ngOnInit() {
  this.users.push(this.me);

  this.bc = new BroadcastChannel('tab-chat');
  this.bc.onmessage = (ev) => this.handleMessage(ev.data);
  this.bc.postMessage({ type: 'user-hello', user: this.me });
  }

  handleMessage(data: any) {
    if (data.type === 'user-hello') {
      if (!this.users.find(u => u.id === data.user.id)) { 
        this.users.push(data.user);
        this.bc.postMessage({ type: 'user-hello', user: this.me }); 
      }
    }
    if (data.type === 'message') {
      this.messages.push(data.message);
    }
  }

  async send() {
    if (!this.text.trim()) return;
    const urls = this.text.match(/https?:\/\/[^\s]+/g) || [];
    let preview: any = null;
    if (urls.length > 0) preview = await this.fetchPreview(urls[0]!);

    const message = {
      id: crypto.randomUUID(),
      text: this.text,
      from: this.me,
      createdAt: new Date(),
      urls, preview
    };
    this.messages.push(message);
    const payload = { type: 'message', message };

    this.bc.postMessage(payload);
    localStorage.setItem('tab-chat-bcast', JSON.stringify(payload));
    localStorage.removeItem('tab-chat-bcast');
    this.text = '';
  }

  async fetchPreview(url: string) {
    try {
      const resp = await fetch(url);
      if (!resp.ok) return null;
      const text = await resp.text();
      const doc = new DOMParser().parseFromString(text, 'text/html');
      const title = doc.querySelector('meta[property="og:title"]')?.getAttribute('content')
        || doc.querySelector('title')?.innerText || url;
      const desc = doc.querySelector('meta[property="og:description"]')?.getAttribute('content') || '';
      const img = doc.querySelector('meta[property="og:image"]')?.getAttribute('content');
      return { title, description: desc, image: img };
      } catch {
        return null;
    }
  }

  randomName() {
    const names = ['Hesham','Abdallah','Ali','Mostafa','Mohammed'];
    return names[Math.floor(Math.random()*names.length)] + '-' + Math.floor(Math.random()*99);
  }

  avatarUrl(seed: string) {
    return `https://api.dicebear.com/6.x/identicon/svg?seed=${seed}`;
  }

  linkify(text: string) {
    return text.replace(/(https?:\/\/[^\s]+)/g, `<a href="$1" target="_blank">$1</a>`);
  }

  extractDomain(url: string) {
    try { return new URL(url).hostname; } catch { return url; }
  }
}
