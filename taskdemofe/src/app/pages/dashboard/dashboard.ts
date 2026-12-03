import { Component, signal, viewChild } from '@angular/core';
import { User, UserServices } from '../../api/services/user/user.services';
import { Userform } from '../../components/userform/userform';
import { Userlist } from '../../components/userlist/userlist';
import { Userstatistics } from '../../components/userstatistics/userstatistics';

@Component({
  selector: 'app-dashboard',
  imports: [Userstatistics, Userform, Userlist],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  constructor(private readonly userService: UserServices) { }

  readonly formOpen = signal(false);
  readonly deleteModelOpen = signal(false);
  readonly loading = signal(false);
  readonly deleteError = signal('');
  readonly selectedUser = signal<User | null>(null);
  readonly deleteUserId = signal<string | null>(null);
  private readonly userList = viewChild(Userlist);

  openCreateForm(): void {
    this.selectedUser.set(null);
    this.formOpen.set(true);
  }

  openEditForm(user: User): void {
    this.selectedUser.set(user);
    this.formOpen.set(true);
  }

  closeForm(): void {
    this.formOpen.set(false);
    this.selectedUser.set(null);
  }

  setUserIdForDelete(id: string): void {
    this.deleteError.set('');
    this.deleteUserId.set(id);
    this.deleteModelOpen.set(true);
  }

  closeDeleteModel(): void {
    if (this.loading()) return;
    this.deleteModelOpen.set(false);
    this.deleteUserId.set(null);
    this.deleteError.set('');
  }

  confirmDelete(): void {
    const id = this.deleteUserId();
    if (!id || this.loading()) return;

    this.deleteError.set('');
    this.loading.set(true);
    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.loading.set(false);
        this.deleteModelOpen.set(false);
        this.deleteUserId.set(null);
        this.userList()?.fetchAllUsers();
      },
      error: (err: { error?: { message?: string } }) => {
        this.loading.set(false);
        this.deleteError.set(err.error?.message ?? 'Failed to delete user. Please try again.');
      },
    });
  }

  onSaved(): void {
    this.closeForm();
    this.userList()?.fetchAllUsers();
  }
}
