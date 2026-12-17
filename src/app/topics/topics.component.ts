import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-topics',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './topics.component.html',
  styleUrl: './topics.component.css',
})
export class TopicsComponent {
  username: string = '';

  constructor(private UserService: UserService) {}

  ngOnInit(): any {
    this.username = this.UserService.getUserName();
  }
}
