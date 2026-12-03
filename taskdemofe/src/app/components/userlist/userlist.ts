import { Component, inject, OnInit, output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Pagination } from '../pagination/pagination';
import { User, UserServices } from '../../api/services/user/user.services';

@Component({
  selector: 'app-userlist',
  imports: [Pagination, DatePipe],
  templateUrl: './userlist.html',
  styleUrl: './userlist.css',
})
export class Userlist implements OnInit {

  constructor(private readonly userService: UserServices) { }

  readonly editUser = output<User>();
  readonly addUser = output<void>();
  readonly setUserId = output<string>();
  readonly users = signal<User[]>([]);
  readonly loading = signal(false);

  ngOnInit(): void {
    this.fetchAllUsers();
  }

  fetchAllUsers(): void {
    this.loading.set(true);
    this.userService.getUsers().subscribe({
      next: (response) => {
        this.users.set(response.data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
