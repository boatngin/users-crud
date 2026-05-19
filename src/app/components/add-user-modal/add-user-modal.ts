import {
  Component,
  EventEmitter,
  Output,
  Input,
  OnChanges,
  SimpleChanges,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-add-user-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-user-modal.html',
})
export class AddUserModalComponent implements OnChanges {
  private userService = inject(UserService);

  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  @Input() editData: any = null;

  formData = {
    fname: '',
    lname: '',
    email: '',
    phone: '',
    role: '',
    username: '',
    password: '',
    confirmPassword: '',
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editData'] && this.editData) {
      this.formData = {
        fname: this.editData.fname || '',
        lname: this.editData.lname || '',
        email: this.editData.email || '',
        phone: this.editData.phone || '',
        role: this.editData.roleId || '',
        username: this.editData.username || '',
        password: '',
        confirmPassword: '',
      };
    }
  }

  addUser() {
    if (this.formData.password !== this.formData.confirmPassword) {
      alert('Password not match');
      return;
    }

    const payload = {
      fname: this.formData.fname,
      lname: this.formData.lname,
      email: this.formData.email,
      phone: this.formData.phone,
      roleid: this.formData.role,
      username: this.formData.username,
      password: this.formData.password,
    };

    if (this.editData) {
      this.userService.updateUser(this.editData.id, payload).subscribe({
        next: () => {
          alert('Update success');

          this.saved.emit();
          this.close.emit();
        },

        error: (err) => {
          console.error(err);
          alert('Update failed');
        },
      });

      return;
    }

    this.userService.createUser(payload).subscribe({
      next: () => {
        alert('Add user success');

        this.saved.emit();
        this.close.emit();
      },

      error: (err) => {
        console.error(err);
        alert('Add user failed');
      },
    });
  }
}
