import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentService } from '../../services/students';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  @Output() studentAdded = new EventEmitter<void>();

  student = {
    id: 0,
    name: '',
    email: '',
    course: '',
    age: 0,
    phone: ''
  };

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {}

  addStudent(): void {

    const studentData = {
      name: this.student.name,
      email: this.student.email,
      course: this.student.course,
      age: this.student.age
    };

    this.studentService.addStudent(studentData).subscribe({
      next: () => {
        this.studentAdded.emit();
        this.resetForm();
        alert('Student added successfully!');
        this.router.navigate(['/students']);
      },
      error: (error) => {
        console.error('Error adding student:', error);
        alert('Unable to add student. Please try again.');
      }
    });
  }

  resetForm(): void {
    this.student = {
      id: 0,
      name: '',
      email: '',
      course: '',
      age: 0,
      phone: ''
    };
  }
}