import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddUserModalComponent } from '../../components/add-user-modal/add-user-modal';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, AddUserModalComponent],
  templateUrl: './users.html',
})
export class UsersComponent implements OnInit {
  private userService = inject(UserService);
  private cdr = inject(ChangeDetectorRef);

  showModal = false;

  users: any[] = [];

  selectedUser: any = null;

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (res: any) => {
        console.log('API RESPONSE:', res);

        this.users = Array.isArray(res) ? res : res.data;

        this.cdr.detectChanges();
      },

      error: (err) => {
        console.error('Load users failed', err);
      },
    });
  }

  openModal() {
    this.selectedUser = null;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.selectedUser = null;
  }

  editUser(user: any) {
    this.selectedUser = user;
    this.showModal = true;
  }

  deleteUser(id: number) {
    if (!confirm('Delete user ?')) return;

    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.loadUsers();
      },

      error: (err) => {
        console.error(err);
      },
    });
  }
}
