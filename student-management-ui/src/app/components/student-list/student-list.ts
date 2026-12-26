import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/students';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {
  searchText = '';
  students: Student[] = [];
  allStudents: Student[] = [];
  selectedStudent: Student | null = null;

  constructor(
  private studentService: StudentService,
  private cdr: ChangeDetectorRef
) {
  this.loadStudents();
}

  loadStudents(): void {
  this.studentService.getAllStudents().subscribe({
    next: (data) => {
      console.log('Students received from backend:', data);

      this.allStudents = data;
      this.search();

      this.cdr.detectChanges();

      console.log('Students displayed:', this.students);
    },
    error: (error) => {
      console.error('Error loading students:', error);
      alert('Unable to load students. Please check the backend.');
    }
  });
}

  search(): void {
    const term = this.searchText.trim().toLowerCase();

    this.students = term
      ? this.allStudents.filter(student =>
          student.name.toLowerCase().includes(term) ||
          student.email.toLowerCase().includes(term) ||
          student.course.toLowerCase().includes(term)
        )
      : [...this.allStudents];
  }

  editStudent(student: Student): void {
    this.selectedStudent = { ...student };
  }

  saveEdit(): void {
    if (this.selectedStudent && this.selectedStudent.id !== undefined) {
      const id = this.selectedStudent.id;

      const updatedStudent = {
        name: this.selectedStudent.name,
        email: this.selectedStudent.email,
        course: this.selectedStudent.course,
        age: this.selectedStudent.age
      };

      this.studentService.updateStudent(id, updatedStudent).subscribe({
        next: () => {
          alert('Student updated successfully!');
          this.selectedStudent = null;
          this.loadStudents();
        },
        error: (error) => {
          console.error('Error updating student:', error);
          alert('Unable to update student.');
        }
      });
    }
  }

  cancelEdit(): void {
    this.selectedStudent = null;
  }

  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          alert('Student deleted successfully!');
          this.loadStudents();
        },
        error: (error) => {
          console.error('Error deleting student:', error);
          alert('Unable to delete student.');
        }
      });
    }
  }
}