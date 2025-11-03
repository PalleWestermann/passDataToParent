import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserComponent } from "./user/user.component";

@Component({
  selector: 'app-root',
  imports: [UserComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  users: string[] | undefined;  // Defaults to undefined

  handleUsers(users:string[]) {
    console.log(users);
    this.users = users;
  }
}
